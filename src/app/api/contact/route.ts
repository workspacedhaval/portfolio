import { after } from "next/server";
import { ValidationError } from "yup";
import { contactSchema, type ContactFieldErrors, type ContactResponse, type ContactValues } from "@/lib/contact";
import UserContact, { ensureContactIndexes } from "@/lib/models/user-contact";
import { sendContactNotification } from "@/lib/server/contact-email";
import { connectToDatabase } from "@/lib/server/mongodb";
import { rateLimit } from "@/lib/server/rate-limit";

/** Far above the largest valid submission, even with every character escaped. */
const MAX_BODY_BYTES = 8 * 1024;
const REQUESTS_PER_VISITOR = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

const reply = (status: number, body: ContactResponse, headers?: HeadersInit) => Response.json(body, { status, headers });
const refuse = (status: number, message: string, errors?: ContactFieldErrors) =>
  reply(status, { success: false, message, ...(errors ? { errors } : {}) });

/** Logs what failed without messages, which can contain addresses or connection details. */
function logFailure(step: string, error: unknown) {
  const { name, code } = (error ?? {}) as { name?: unknown; code?: unknown };
  console.error(`[contact] ${step} failed`, { name, code });
}

/** Set by the hosting proxy. Without one, every visitor shares a single allowance. */
const visitorKey = (request: Request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";

/** Reads the body but gives up (null) as soon as it passes the limit. */
async function readLimited(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

function toFieldErrors(error: ValidationError): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const { path, message } of error.inner) {
    if (path === "name" || path === "email" || path === "message") errors[path] ??= message;
  }
  return errors;
}

const isDuplicateKey = (error: unknown) =>
  typeof error === "object" && error !== null && "code" in error && error.code === 11000;

export async function POST(request: Request): Promise<Response> {
  const wait = rateLimit(visitorKey(request), REQUESTS_PER_VISITOR, RATE_WINDOW_MS);
  if (wait > 0) {
    return reply(
      429,
      { success: false, message: "Too many messages in a short time. Please try again in a few minutes." },
      { "Retry-After": String(wait) }
    );
  }

  // Requiring JSON also stops other sites' plain HTML forms from posting here.
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return refuse(415, "Please send the form as JSON.");

  // 1. Read, clean and validate
  let contact: ContactValues;
  try {
    const body = await readLimited(request);
    if (body === null) return refuse(413, "That message is too large.");
    contact = await contactSchema.validate(JSON.parse(body), { abortEarly: false, stripUnknown: true });
  } catch (error) {
    return error instanceof ValidationError
      ? refuse(400, "Please check the highlighted fields.", toFieldErrors(error))
      : refuse(400, "The request could not be read.");
  }

  // 2. Save
  let submittedAt: Date;
  try {
    await connectToDatabase();
    // A failed index build must not cost a message, so it is only logged.
    await ensureContactIndexes().catch((error: unknown) => logFailure("index build", error));
    const saved = await UserContact.create({ name: contact.name, email: contact.email, message: contact.message });
    submittedAt = saved.createdAt;
  } catch (error) {
    if (isDuplicateKey(error)) {
      const message = "A message from this email address has already been received.";
      return refuse(409, message, { email: message });
    }
    logFailure("save", error);
    return refuse(503, "Your message couldn't be saved right now. Please try again in a few minutes.");
  }

  // 3. Notify once the response is on its way. The message is already safe, so a failure is only logged.
  after(async () => {
    try {
      await sendContactNotification(contact, submittedAt);
    } catch (error) {
      logFailure("notification email", error);
    }
  });

  return reply(201, { success: true, message: "Thanks, your message has been received. I'll get back to you soon." });
}
