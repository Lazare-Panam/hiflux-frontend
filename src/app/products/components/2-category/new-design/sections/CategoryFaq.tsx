"use client";

import { FaqSection } from "@/app/Common/FaqSection";
import { CATEGORY_FAQS } from "../../../../data/categoryFaqs";

/**
 * The category's FAQ in the site-wide FAQ design; nothing if it has none.
 * The questions are in data/categoryFaqs.tsx. A client file because the
 * FAQ items carry icon components.
 */
export default function CategoryFaq({ category }: { category: string }) {
  const faq = CATEGORY_FAQS[category];
  return faq ? <FaqSection title={faq.title} items={faq.items} bg="#fff" /> : null;
}
