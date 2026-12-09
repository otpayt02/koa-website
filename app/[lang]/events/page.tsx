import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { isLang } from "@/components/i18n";
import events from "@/content/events.json";

export const metadata: Metadata = { title: "KOA Events", description: "Dates and gatherings from the Karen Organization of America." };
export const dynamic = "force-dynamic";

type EventItem = { id: string; title: string; startsAt: string; endsAt?: string; allDay?: boolean; timeZone?: string; city?: string; state?: string; location?: string; scope: "nationwide" | "city"; sourceUrl: string; description?: string };

function displayDate(value: string, allDay = false, timeZone = "America/New_York") {
  const options: Intl.DateTimeFormatOptions = allDay
    ? { dateStyle: "long", timeZone: "UTC" }
    : { year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZone, timeZoneName: "short" };
  return new Date(value).toLocaleDateString("en-US", options);
}

export default async function EventsPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string }> }) {
  const { lang } = await params;
  const { city } = await searchParams;
  if (!isLang(lang)) return null;
  const all = (events as EventItem[]).filter((event) => event.id && event.title && event.startsAt && event.sourceUrl);
  const today = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "America/New_York" }).format(new Date());
  const cities = [...new Set(all.filter((event) => event.scope === "city" && event.city).map((event) => [event.city, event.state].filter(Boolean).join(", ")))].sort();
  const selectedCity = cities.includes(city ?? "") ? city : undefined;
  const shown = all.filter((event) => {
    const sameCalendar = selectedCity ? event.scope === "city" && [event.city, event.state].filter(Boolean).join(", ") === selectedCity : event.scope === "nationwide";
    return sameCalendar && (event.endsAt ?? event.startsAt).slice(0, 10) >= today;
  }).sort((first, second) => first.startsAt.localeCompare(second.startsAt));

  return <>
    <PageHero eyebrow="Events" title="Gather where you are." description="Find KOA-wide dates and community gatherings." image="/koa/facebook/kyo-day-soccer-facebook.jpg" imageAlt="Soccer at KOA's KYO Day celebration in Des Moines" />
    <section className="koa-interior-content" aria-labelledby="events-title" lang="en">
      <div className="koa-interior-heading"><div><p className="eyebrow">KOA calendar</p><h2 id="events-title">{selectedCity ? `${selectedCity} events` : "Upcoming dates"}</h2></div><Link className="koa-interior-link" href={`/${lang}/contact`}>Share an event with KOA</Link></div>
      {cities.length > 0 && <nav className="koa-calendar-filters" aria-label="Event calendar">
        <Link aria-current={!selectedCity ? "page" : undefined} href={`/${lang}/events`}>Nationwide</Link>
        {cities.map((label) => <Link aria-current={selectedCity === label ? "page" : undefined} href={`/${lang}/events?city=${encodeURIComponent(label)}`} key={label}>{label}</Link>)}
      </nav>}
      {shown.length ? <div className="koa-events-list">{shown.map((event) => <article id={event.id} key={event.id} className="koa-event">
        <div className="koa-event__date"><time dateTime={event.startsAt}>{displayDate(event.startsAt, event.allDay, event.timeZone)}</time>{event.endsAt && <> – <time dateTime={event.endsAt}>{displayDate(event.endsAt, event.allDay, event.timeZone)}</time></>}</div>
        <div><h3>{event.title}</h3>{event.location && <p className="koa-event__place">{event.location}</p>}{event.description && <p>{event.description}</p>}<a className="koa-interior-link" href={event.sourceUrl} target="_blank" rel="noreferrer">Program details and registration</a></div>
      </article>)}</div> : <p className="koa-empty">No upcoming events are listed for this calendar yet. <Link href={`/${lang}/contact`}>Send KOA an event</Link>.</p>}
      <p className="koa-calendar-note">Community calendars can be added as local groups participate. <Link href={`/${lang}/contact`}>Request one for your city</Link>.</p>
    </section>
  </>;
}
