import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { isLang } from "@/components/i18n";
import news from "@/content/news.json";

export const metadata: Metadata = { title: "KOA News", description: "Updates from the Karen Organization of America." };

type NewsItem = { id: string; date: string; dateLabel?: string; title: string; summary: string; sourceUrl: string; sourceLabel: string; registrationUrl?: string; milestones?: string[]; flyers?: { src: string; label: string }[] };

export default async function NewsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return null;
  const items = (news as NewsItem[]).filter((item) => item.id && item.date && item.title && item.sourceUrl).sort((a, b) => b.date.localeCompare(a.date));

  return <><PageHero compact eyebrow="News" title="Updates from KOA." description="Announcements and stories with a source you can open and check." />
    <Section title="Latest updates">{items.length ? <div className="news-list">{items.map((item) => <article id={item.id} key={item.id} style={{ scrollMarginTop: "6rem" }}>
      <time dateTime={item.date}>{item.dateLabel ? `${item.dateLabel}: ` : ""}{item.date}</time><h3>{item.title}</h3><p>{item.summary}</p>
      {item.milestones && <ul className="program-milestones">{item.milestones.map((milestone) => <li key={milestone}>{milestone}</li>)}</ul>}
      {item.registrationUrl && <p><a className="button" href={item.registrationUrl} target="_blank" rel="noreferrer">Program details & registration</a> <Link className="text-link" href={`/${lang}/events`}>View Upcoming</Link></p>}
      {item.flyers && <div className="news-flyers">{item.flyers.map((flyer) => <figure key={flyer.src}><a href={flyer.src} target="_blank" rel="noreferrer"><img src={flyer.src} alt={flyer.label} loading="lazy" /></a><figcaption><a className="text-link" href={flyer.src} download>{flyer.label} — download original</a></figcaption></figure>)}</div>}
      <a className="text-link" href={item.sourceUrl} target="_blank" rel="noreferrer">{item.sourceLabel}</a>
    </article>)}</div> : <p>No verified KOA news is published here yet. <Link className="text-link" href={`/${lang}/contact`}>Send KOA an update</Link>.</p>}</Section>
  </>;
}

// Source contract: content/news.json contains only dated, attributable KOA updates; empty data renders an honest state.
