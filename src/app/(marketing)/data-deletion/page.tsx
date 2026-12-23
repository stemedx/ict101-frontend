import { LegalClient } from "@/components/legal-client";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants/brand";

export const metadata: Metadata = {
  title: `Delete Your Data – ${BRAND.name}`,
  description: "How to ask ICT101 to delete your account and personal information.",
  alternates: { canonical: `${BRAND.website}/data-deletion` },
};

export default function DataDeletionPage() {
  return <LegalClient page="datadeletion" />;
}
