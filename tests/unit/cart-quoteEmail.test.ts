import { describe, it, expect } from "vitest";
import { quoteEmailHref } from "@/app/cart/components/quoteEmail";
import type { CartItem } from "@/store/useCartStore";

const item = (sku: string, price: number, quantity: number): CartItem => ({
  productId: sku, sku, name: `Valve ${sku}`, thumbnailImage: "", price, quantity,
});

/** Splits the mailto link back into address, subject and body. */
function parse(href: string) {
  const url = new URL(href);
  return { to: url.pathname, subject: url.searchParams.get("subject"), body: url.searchParams.get("body") ?? "" };
}

describe("quoteEmailHref", () => {
  it("emails the sales inbox", () => {
    expect(parse(quoteEmailHref([item("A1", 10, 1)], 10, 1)).to).toBe("sales@hiflux.uk.com");
  });

  it("uses singular and plural in the subject", () => {
    expect(parse(quoteEmailHref([item("A1", 10, 1)], 10, 1)).subject).toBe("Quote request (1 item)");
    expect(parse(quoteEmailHref([item("A1", 10, 3)], 30, 3)).subject).toBe("Quote request (3 items)");
  });

  it("lists each line with its line total and the overall total", () => {
    const { body } = parse(quoteEmailHref([item("A1", 12.5, 2), item("B2", 3, 1)], 28, 3));
    expect(body).toContain("2 x Valve A1 (A1) - £25.00");
    expect(body).toContain("1 x Valve B2 (B2) - £3.00");
    expect(body).toContain("Total: £28.00");
    expect(body).toMatch(/Name:\nCompany:\nDelivery location:$/);
  });
});
