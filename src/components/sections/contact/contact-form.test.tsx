import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { setConsent } from "@/lib/consent";
import { submitContact } from "@/lib/contact-api";

vi.mock("@/lib/contact-api", () => ({ submitContact: vi.fn() }));

const visitor = { name: "Ada Lovelace", email: "ada@example.com", message: "Please build me an analytical engine." };
const events = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));

async function sendForm(values = visitor) {
  render(<ContactForm email={null} owner="Dhaval" />);
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: values.name } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: values.email } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: values.message } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
}

beforeEach(() => {
  localStorage.clear();
  window.dataLayer = [];
  vi.mocked(submitContact).mockReset().mockResolvedValue({ success: true, message: "Message sent." });
});
afterEach(cleanup);

it("sends one event without personal data after a successful submission", async () => {
  setConsent(true);
  await sendForm();
  await screen.findByText("Message sent.");
  expect(submitContact).toHaveBeenCalledWith(visitor);
  expect(events()).toEqual([["event", "contact_form_submit"]]);
});

it("sends nothing when the server refuses the message", async () => {
  vi.mocked(submitContact).mockResolvedValue({ success: false, message: "Try again later." });
  setConsent(true);
  await sendForm();
  await screen.findByText("Try again later.");
  expect(events()).toEqual([]);
});

it("sends nothing when the form is invalid", async () => {
  setConsent(true);
  await sendForm({ ...visitor, email: "nope" });
  await screen.findByRole("alert");
  expect(submitContact).not.toHaveBeenCalled();
  expect(events()).toEqual([]);
});

it.each(["rejected", "unanswered"])("still delivers the message, untracked, when consent is %s", async (choice) => {
  if (choice === "rejected") setConsent(false);
  await sendForm();
  await screen.findByText("Message sent.");
  expect(events()).toEqual([]);
});

it("works when the tag never loaded, e.g. because of an ad blocker", async () => {
  delete window.dataLayer;
  setConsent(true);
  await sendForm();
  await screen.findByText("Message sent.");
});
