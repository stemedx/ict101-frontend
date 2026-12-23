import { LegalClient } from "@/components/legal-client";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants/brand";

export const metadata: Metadata = {
  title: `Terms of Service – ${BRAND.name}`,
  description: "The terms for using ICT101, buying lessons and paying for access.",
  alternates: { canonical: `${BRAND.website}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return <LegalClient page="termsofservice" />;
}
