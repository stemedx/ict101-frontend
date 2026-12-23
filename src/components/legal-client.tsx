"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { BRAND } from "@/lib/constants/brand";
import { getTranslations } from "@/locales";

interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  ordered?: boolean;
  closing?: string;
  link?: { href: string; label: string };
}

interface LegalPageContent {
  title: string;
  intro: string;
  sections: LegalSection[];
}

interface LegalContent {
  updated: string;
  contact: {
    title: string;
    description: string;
    whatsappLabel: string;
    emailLabel: string;
  };
}

const linkClass =
  "text-purple-400 hover:text-purple-300 underline underline-offset-4 transition-colors";

export function LegalClient({ page }: { page: "privacypolicy" | "termsofservice" | "datadeletion" }) {
  const { language } = useLanguage();
  const content = getTranslations(page, language) as LegalPageContent;
  const { updated, contact } = getTranslations("legal", language) as LegalContent;
  const contactEmail: string = BRAND.privacyEmail;

  return (
    <article lang={language} className="max-w-3xl mx-auto px-4 pt-4 pb-10 text-gray-300 leading-relaxed">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white pb-4">{content.title}</h1>
      <p className="text-sm text-gray-400 pb-6">{updated}</p>
      <p className="text-lg">{content.intro}</p>

      {content.sections.map((section) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section key={section.id} id={section.id} className="pt-10 space-y-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-white">{section.title}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items && (
              <List className={`${section.ordered ? "list-decimal" : "list-disc"} pl-6 space-y-2`}>
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </List>
            )}
            {section.closing && <p>{section.closing}</p>}
            {section.link && (
              <p>
                <Link href={section.link.href} className={linkClass}>{section.link.label}</Link>
              </p>
            )}
          </section>
        );
      })}

      <section id="contact" className="pt-10 space-y-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-white">{contact.title}</h2>
        <p>{contact.description} {BRAND.legalName}.</p>
        <p>
          <a href={BRAND.social.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {contact.whatsappLabel}
          </a>
        </p>
        {contactEmail && (
          <p>
            {contact.emailLabel}: <a href={`mailto:${contactEmail}`} className={linkClass}>{contactEmail}</a>
          </p>
        )}
      </section>
    </article>
  );
}
