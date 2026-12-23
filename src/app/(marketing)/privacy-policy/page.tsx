import { LegalClient } from "@/components/legal-client";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants/brand";

export const metadata: Metadata = {
  title: `Privacy Policy – ${BRAND.name}`,
  description: "How ICT101 collects, uses and protects your information, and the choices you have.",
  alternates: { canonical: `${BRAND.website}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return <LegalClient page="privacypolicy" />;
}
