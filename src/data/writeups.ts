export const WRITEUPS = [
  {
    slug: "hotel-booking",
    category: "Business logic",
    title: "A hotel booking marked paid for IDR 1",
    summary:
      "I followed a payment from checkout to the provider’s receipt and back to the hotel’s booking history.",
  },
  {
    slug: "corporate-access",
    category: "Access control",
    title: "Exposed Git files and a new admin account",
    summary:
      "I checked which files the portal exposed and whether a restricted account change took effect.",
  },
  {
    slug: "university-xss",
    category: "Cross-site scripting",
    title: "Reflected XSS in a university portal",
    summary:
      "A plain-text message became a clickable link. A browser dialog showed what the page could run.",
  },
] as const;

export type WriteupSlug = (typeof WRITEUPS)[number]["slug"];

export function getWriteup(slug: string) {
  return WRITEUPS.find((entry) => entry.slug === slug);
}
