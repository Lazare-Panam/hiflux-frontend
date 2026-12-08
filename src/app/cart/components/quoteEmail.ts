/**
 * Quote-driven checkout: there is no payment backend, so "Request a Quote"
 * opens a prefilled email to sales@ listing the cart. Frontend-only, mirrors
 * the contact-form mailto handoff.
 */
import type { CartItem } from "@/store/useCartStore";

export function quoteEmailHref(items: CartItem[], totalPrice: number, totalItems: number): string {
  const enquiryBody =
    "I'd like a quote for the following items:\n\n" +
    items
      .map(
        (i) =>
          `${i.quantity} x ${i.name} (${i.sku}) - £${(i.price * i.quantity).toFixed(2)}`,
      )
      .join("\n") +
    `\n\nTotal: £${totalPrice.toFixed(2)}\n\nName:\nCompany:\nDelivery location:`;
  return `mailto:sales@hiflux.uk.com?subject=${encodeURIComponent(
    `Quote request (${totalItems} item${totalItems === 1 ? "" : "s"})`,
  )}&body=${encodeURIComponent(enquiryBody)}`;
}
