"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Reports the page's query string on load and whenever it changes.
 * Kept apart (and wrapped in <Suspense>) so only this tiny piece waits for the
 * browser; the rest of the page can still be built on the server.
 */
export default function UrlSelection({ onChange }: { onChange: (qs: string) => void }) {
  const qs = useSearchParams().toString();
  useEffect(() => onChange(qs), [qs, onChange]);
  return null;
}
