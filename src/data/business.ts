/**
 * Phnom Penh business facts — replace placeholders before launch schema review.
 */
export const business = {
  tradingName: "Arian Khademolghorani",
  legalName: "Arian Khademolghorani",
  abn: "",
  jobTitle: "Full-stack developer",
  email: "arian@cheddybytes.com",
  phone: undefined as string | undefined, // e.g. +855 xx xxx xxx
  googleBusinessProfileUrl: undefined as string | undefined,
  address: {
    locality: "Phnom Penh",
    region: "Phnom Penh",
    country: "KH",
  },
  serviceArea: {
    headline: "Phnom Penh, Cambodia",
    suburbs: ["Daun Penh", "Chamkar Mon", "Toul Kork", "Sen Sok", "Chbar Ampov"],
  },
} as const;