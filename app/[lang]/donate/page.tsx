import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { isLang } from "@/components/i18n";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Support KOA",
  description: "Contact the Karen Organization of America about ways to support its work.",
};

export default async function DonatePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <>
      <PageHero eyebrow="Support KOA" title="Help sustain KOA’s work." description="Find out how you can support Karen language, cultural preservation, youth leadership, and advocacy." compact />
      <Section title="Ways to give" intro="Online giving is currently unavailable. Contact KOA to ask about giving, in-kind support, or volunteering.">
        <Button href={`/${lang}/contact`}>Contact KOA</Button>
      </Section>
    </>
  );
}
