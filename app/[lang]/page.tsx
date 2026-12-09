import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeritageGlyphMark } from "@/components/cinematic/HeritageGlyphMark";
import { SealAssembly } from "@/components/cinematic/SealAssembly";
import { KOAHomePillars } from "@/components/KOAHomePillars";
import { isLang } from "@/components/i18n";
import events from "@/content/events.json";
import news from "@/content/news.json";
import karenMessages from "@/messages/ksw.json";
import "./home.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Home",
  description: "Standing with the Karen community in America and along the border.",
};

const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const easternDay = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "America/New_York" });

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const today = easternDay.format(new Date());
  const upcoming = events
    .filter((event) => (event.endsAt ?? event.startsAt).slice(0, 10) >= today)
    .sort((first, second) => first.startsAt.localeCompare(second.startsAt))
    .slice(0, 3);
  const [featured, ...otherNews] = [...news].sort((first, second) => second.date.localeCompare(first.date));

  return (
    <div className="koa-home" lang="en">
      <section className="koa-home__hero" aria-labelledby="koa-home-title">
        <img className="koa-home__hero-photo" src="/koa/facebook/capitol-advocacy-day-2017-enhanced.webp" alt="" fetchPriority="high" />
        <div className="koa-home__hero-inner">
          <div className="koa-home__identity">
            <div className="koa-home__mark" aria-hidden="true">
              <HeritageGlyphMark />
              <div className="koa-home__seal"><SealAssembly rotation={0} /></div>
            </div>
            <h1 id="koa-home-title">Karen Organization of America</h1>
            <p className="koa-home__karen-name" lang="ksw">{karenMessages.siteName}</p>
          </div>
          <div className="koa-home__hero-bottom">
            <p className="koa-home__tagline">Standing with the Karen community<br />in America and along the border.</p>
            <nav aria-label="On this page" className="koa-home__jump-links">
              <a href="#koa-pillars">Our work</a>
              <a href="#koa-dates">Upcoming dates</a>
              <a href="#koa-featured-news">Featured news</a>
            </nav>
          </div>
        </div>
      </section>

      <div className="koa-home__chapter koa-home__intro">
        <p>Preserving Karen language across generations, keeping our cultural identity strong, and giving voice to people in Kawthoolei and Burma through advocacy in Washington.</p>
        <div className="koa-home__actions">
          <Link className="koa-home__button" href={`/${lang}/donate`}>Support our work</Link>
          <Link className="koa-home__button koa-home__button--outline" href={`/${lang}/services`}>Get involved</Link>
        </div>
      </div>

      <KOAHomePillars lang={lang} />

      <div className="koa-home__chapter koa-home__dispatch">
        <section id="koa-dates" aria-labelledby="koa-dates-title">
          <h2 id="koa-dates-title">Upcoming dates</h2>
          {upcoming.length ? (
            <ul className="koa-home__dates-list">
              {upcoming.map((event) => (
                <li key={event.id}>
                  <div className="koa-home__date">
                    <time dateTime={event.startsAt}>{dateLabel.format(new Date(event.startsAt))}</time>
                    {event.endsAt && <> – <time dateTime={event.endsAt}>{dateLabel.format(new Date(event.endsAt))}</time></>}
                  </div>
                  <h3><Link className="koa-home__text-link" href={`/${lang}/events#${event.id}`}>{event.title}</Link></h3>
                  {event.location && <p>{event.location}</p>}
                </li>
              ))}
            </ul>
          ) : <p>No upcoming dates are listed. Check the calendar for announcements.</p>}
          <Link className="koa-home__button koa-home__button--outline" href={`/${lang}/events`}>View the events calendar</Link>
        </section>
        <section id="koa-featured-news" aria-labelledby="koa-news-title">
          <h2 id="koa-news-title">Featured news</h2>
          {featured ? (
            <article className="koa-home__feature">
              <time className="koa-home__date" dateTime={featured.date}>{dateLabel.format(new Date(featured.date))}</time>
              <h3><Link className="koa-home__text-link" href={`/${lang}/news#${featured.id}`}>{featured.title}</Link></h3>
              <p>{featured.summary}</p>
              {featured.registrationUrl && <a className="koa-home__text-link koa-home__register" href={featured.registrationUrl}>View program details and register</a>}
            </article>
          ) : <p>Check KOA News for the next announcement.</p>}
          {otherNews.slice(0, 1).map((story) => (
            <p className="koa-home__more-news" key={story.id}><Link className="koa-home__text-link" href={`/${lang}/news#${story.id}`}>{story.title}</Link></p>
          ))}
          <Link className="koa-home__button koa-home__button--outline" href={`/${lang}/news`}>See all KOA news</Link>
        </section>
      </div>
    </div>
  );
}
