import { describe, it, expect, vi } from "vitest";
import { AxiosError, AxiosHeaders, type AxiosResponse } from "axios";
import { EMPTY, validate, describeError, type Fields } from "@/app/contact/enquiry";

const good: Fields = { ...EMPTY, name: "Ann", email: "ann@example.com", message: "Need ten needle valves" };

/** Builds an axios error as if the server answered with this status and body. */
function apiError(status: number, data: unknown) {
  const response = { status, data, statusText: "", headers: {}, config: { headers: new AxiosHeaders() } } as AxiosResponse;
  return new AxiosError("fail", "ERR", undefined, undefined, response);
}

describe("validate", () => {
  it("passes a filled-in form", () => {
    expect(validate(good)).toEqual({});
  });

  it("asks for name, email and message when empty", () => {
    const e = validate(EMPTY);
    expect(Object.keys(e).sort()).toEqual(["email", "message", "name"]);
  });

  it("treats spaces-only as empty", () => {
    expect(validate({ ...good, name: "   " }).name).toBe("Please enter your name");
  });

  it("rejects a badly written email", () => {
    expect(validate({ ...good, email: "ann@example" }).email).toBe("Please enter a valid email address");
  });

  it("wants at least 10 characters in the message", () => {
    expect(validate({ ...good, message: "too short" }).message).toMatch(/at least 10/);
    expect(validate({ ...good, message: "just right" }).message).toBeUndefined();
  });

  it("leaves company, country and part number optional", () => {
    const e = validate(good);
    expect(e.company).toBeUndefined();
    expect(e.country).toBeUndefined();
    expect(e.productOrPartNumber).toBeUndefined();
  });
});

describe("describeError", () => {
  it("gives a general message for a non-network error", () => {
    expect(describeError(new Error("x"), vi.fn())).toBe("Something went wrong.");
  });

  it("says the server could not be reached when there is no response", () => {
    expect(describeError(new AxiosError("offline"), vi.fn())).toBe("We couldn't reach the server.");
  });

  it("maps 400 field errors (PascalCase) onto the form fields", () => {
    const setErrors = vi.fn();
    const msg = describeError(apiError(400, { errors: { Email: ["Bad email"], Message: ["Too long", "x"], Unknown: ["?"] } }), setErrors);
    expect(msg).toBe("Please check the highlighted fields.");
    expect(setErrors).toHaveBeenCalledWith({ email: "Bad email", message: "Too long" });
  });

  it("explains the rate limit on 429", () => {
    expect(describeError(apiError(429, {}), vi.fn())).toMatch(/wait a few minutes/);
  });

  it("shows the server's own message when it sends one", () => {
    expect(describeError(apiError(503, { message: "Email is down" }), vi.fn())).toBe("Email is down");
  });

  it("falls back to the status code", () => {
    expect(describeError(apiError(500, undefined), vi.fn())).toBe("The server responded with 500.");
  });
});
