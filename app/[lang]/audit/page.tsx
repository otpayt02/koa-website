import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { isLang } from "@/components/i18n";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Website audit",
  description: "Read what the Karen Organization of America reviewed and changed on its website and where community feedback can help.",
  alternates: { canonical: "/en/audit" },
};

export default async function WebsiteAuditPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <div lang="en">
      <PageHero
        eyebrow="December 2026"
        title="Website audit"
        description="We reviewed how visitors find programs, follow KOA announcements, and get in touch. Here’s what changed and where your feedback can help."
        compact
      />
      <Section title="What changed">
        <div className="feature-grid feature-grid--2">
          <Card><h3>Navigation</h3><p>The menu leads to pages you can use today. Press Escape to close the menu and return to its button.</p></Card>
          <Card><h3>News and events</h3><p>Announcements include their original source. Confirmed dates and registration links appear in the events calendar.</p></Card>
          <Card><h3>Contact</h3><p>The contact form asks why you’re writing. You can also reach KOA by email or Messenger.</p></Card>
          <Card><h3>Giving</h3><p>The giving page explains the current options and directs questions to KOA.</p></Card>
        </div>
      </Section>
      <Section tone="cream" title="Where feedback helps">
        <ul className="check-list">
          <li>Flag English text that appears while browsing in S’gaw Karen, Burmese, or Thai.</li>
          <li>Tell us where a program needs clearer eligibility or application instructions.</li>
          <li>Report a broken link or a page that’s difficult to use on your device.</li>
        </ul>
        <div className="section-action">
          <Button href={`/${lang}/contact`}>Send website feedback</Button>
          <Button href={`/${lang}/changelog`} variant="quiet">Read the changelog</Button>
        </div>
      </Section>
    </div>
  );
}
