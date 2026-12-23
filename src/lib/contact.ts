import { object, string, type InferType } from "yup";

/*
 * Contact form rules, shared by the form and `POST /api/contact`, so both
 * sides always validate and clean the input in the same way.
 */

export const CONTACT_FIELD_LIMITS = {
  name: 50,
  email: 254,
  message: 500,
} as const;

/** Control characters, plus the invisible ones that reverse text direction to disguise it. */
const UNSAFE_CHARACTERS = /[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g;

const singleLine = (value: unknown) =>
  typeof value === "string" ? value.replace(UNSAFE_CHARACTERS, " ").replace(/\s+/g, " ").trim() : value;

/** Keeps line breaks and tabs, drops other control characters. */
const multiLine = (value: unknown) =>
  typeof value === "string"
    ? value
        .replace(/\r\n?/g, "\n")
        .replace(UNSAFE_CHARACTERS, (character) => (character === "\n" || character === "\t" ? character : ""))
        .trim()
    : value;

const INVALID_EMAIL = "Please enter a valid email address.";

export const contactSchema = object({
  name: string()
    .transform(singleLine)
    .required("Please enter your name.")
    .max(CONTACT_FIELD_LIMITS.name, `Name must be ${CONTACT_FIELD_LIMITS.name} characters or less.`),
  email: string()
    .trim()
    .lowercase()
    .required("Please enter your email.")
    .max(CONTACT_FIELD_LIMITS.email, `Email must be ${CONTACT_FIELD_LIMITS.email} characters or less.`)
    .email(INVALID_EMAIL)
    // `email()` accepts addresses without a dot in the domain, such as "me@localhost".
    .matches(/@[^@\s]+\.[^@\s.]{2,}$/, { message: INVALID_EMAIL, excludeEmptyString: true }),
  message: string()
    .transform(multiLine)
    .required("Please enter your message.")
    .max(CONTACT_FIELD_LIMITS.message, `Message must be ${CONTACT_FIELD_LIMITS.message} characters or less.`),
});

export type ContactValues = InferType<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<keyof ContactValues, string>>;

/** JSON body of every `POST /api/contact` response. */
export type ContactResponse =
  | { success: true; message: string }
  | { success: false; message: string; errors?: ContactFieldErrors };
