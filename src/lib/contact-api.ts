import axios from "axios";
import type { ContactResponse, ContactValues } from "@/lib/contact";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "/api",
  timeout: 20_000,
});

const failure = (message: string): ContactResponse => ({ success: false, message });

const isContactResponse = (data: unknown): data is ContactResponse =>
  typeof data === "object" &&
  data !== null &&
  "success" in data &&
  typeof data.success === "boolean" &&
  "message" in data &&
  typeof data.message === "string";

/** Sends the form. Never throws: every failure comes back as a message that can be shown to the visitor. */
export async function submitContact(values: ContactValues): Promise<ContactResponse> {
  try {
    const { data } = await api.post<unknown>("/contact", values);
    return isContactResponse(data) ? data : failure("Something went wrong. Please try again.");
  } catch (error) {
    if (!axios.isAxiosError(error)) return failure("Something went wrong. Please try again.");
    // The API explains validation, duplicate, rate limit and server errors itself.
    if (error.response) {
      const data: unknown = error.response.data;
      return isContactResponse(data) && !data.success
        ? data
        : failure("The server had a problem. Please try again in a few minutes.");
    }
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return failure("The server took too long to answer. Please try again.");
    }
    return failure("Couldn't reach the server. Check your internet connection and try again.");
  }
}
