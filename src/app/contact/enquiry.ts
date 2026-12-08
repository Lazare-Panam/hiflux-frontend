/**
 * The rules behind the enquiry form, with no layout: which fields exist,
 * their length limits, the checks before sending, and turning an API error
 * into a friendly message.
 */
import axios from "axios";

// Backend endpoint for enquiries, relative to the API base URL in
// src/api/axiosClient.ts. Change this if your controller uses a different route.
export const CONTACT_ENDPOINT = "/api/contact";

/** Our sales inbox, shown on the panel and in error messages. */
export const EMAIL = "sales@hiflux.uk.com";

/** What the visitor types in. */
export type Fields = {
  name: string;
  email: string;
  company: string;
  country: string;
  productOrPartNumber: string;
  message: string;
};

export const EMPTY: Fields = { name: "", email: "", company: "", country: "", productOrPartNumber: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors the [StringLength] rules on Hiflux.API's ContactEnquiry model.
export const MAX: Record<keyof Fields, number> = {
  name: 100,
  email: 254,
  company: 150,
  country: 100,
  productOrPartNumber: 150,
  message: 5000,
};
const MESSAGE_MIN = 10;

/** Checks the form before sending; returns a message per field that is wrong. */
export function validate(f: Fields): Partial<Record<keyof Fields, string>> {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) errors.name = "Please enter your name";
  if (!f.email.trim()) errors.email = "Please enter your email";
  else if (!EMAIL_RE.test(f.email.trim())) errors.email = "Please enter a valid email address";
  if (!f.message.trim()) errors.message = "Please tell us what you need";
  else if (f.message.trim().length < MESSAGE_MIN)
    errors.message = `Please add a little more detail (at least ${MESSAGE_MIN} characters)`;
  return errors;
}

// Hiflux.API responses: 400 = validation (ProblemDetails with PascalCase field
// keys), 429 = rate limit (5 per IP per 10 minutes), 503 = email not sent
// (body carries a customer-facing message).
export function describeError(
  err: unknown,
  setErrors: (e: Partial<Record<keyof Fields, string>>) => void,
): string {
  if (!axios.isAxiosError(err)) return "Something went wrong.";
  const res = err.response;
  if (!res) return "We couldn't reach the server.";
  const data = res.data as { message?: string; errors?: Record<string, string[]> } | undefined;

  if (res.status === 400 && data?.errors) {
    const mapped: Partial<Record<keyof Fields, string>> = {};
    for (const [key, msgs] of Object.entries(data.errors)) {
      const field = (key.charAt(0).toLowerCase() + key.slice(1)) as keyof Fields;
      if (field in MAX) mapped[field] = msgs[0];
    }
    setErrors(mapped);
    return "Please check the highlighted fields.";
  }
  if (res.status === 429) return "You've sent several enquiries in a short time. Please wait a few minutes and try again.";
  if (data?.message) return data.message;
  return `The server responded with ${res.status}.`;
}
