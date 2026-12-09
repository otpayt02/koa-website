"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Lang } from "./i18n";

const pillars = [
  {
    label: "Education and support",
    title: "Support that meets people where they are.",
    body: "Helping Karen families navigate life in a new country, from early arrival needs to longer-term community connection.",
    href: "services",
    image: "/koa/facebook/california-karen-youth-conference-2023-facebook.jpg",
    alt: "Participants at the California Karen Youth Conference",
  },
  {
    label: "Civic life and culture",
    title: "Keeping language and culture alive.",
    body: "Karen New Year celebrations, literacy resources, and civic programs help younger generations stay connected and take part.",
    href: "community",
    image: "/koa/assets/fb-outdoor-gathering.jpg",
    alt: "Karen community members gathered outdoors",
  },
  {
    label: "Policy advocacy",
    title: "Carrying Karen voices into U.S. policy.",
    body: "KOA brings community priorities to conversations with Congress and federal agencies about Myanmar and the Karen people.",
    href: "advocacy",
    image: "/koa/facebook/washington-advocacy-group-facebook.jpg",
    alt: "KOA advocacy trip participants in Washington, D.C.",
  },
] as const;

export function KOAHomePillars({ lang }: { lang: Lang }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);

  return (
    <section className="koa-home__chapter koa-home__pillars" id="koa-pillars" aria-labelledby="koa-pillars-title" lang="en">
      <h2 id="koa-pillars-title">Three ways we carry the story forward.</h2>
      <div ref={tabs} className="koa-home__tabs" role="tablist" aria-label="Three areas of KOA's work" onKeyDown={(event) => {
        const offsets = { ArrowLeft: -1, ArrowRight: 1 };
        const offset = offsets[event.key as keyof typeof offsets];
        if (offset === undefined && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : event.key === "End" ? pillars.length - 1 : (selected + offset + pillars.length) % pillars.length;
        setSelected(next);
        tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
      }}>
        {pillars.map((pillar, index) => (
          <button key={pillar.href} type="button" role="tab" id={`koa-pillar-tab-${index}`} aria-controls={`koa-pillar-panel-${index}`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)}>
            {pillar.label}
          </button>
        ))}
      </div>
      {pillars.map((pillar, index) => (
        <article key={pillar.href} className="koa-home__pillar-panel" role="tabpanel" hidden={selected !== index} id={`koa-pillar-panel-${index}`} aria-labelledby={`koa-pillar-tab-${index}`} tabIndex={0}>
          <div className="koa-home__pillar-copy">
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
            <Link className="koa-home__text-link" href={`/${lang}/${pillar.href}`}>Explore {pillar.label.toLowerCase()}</Link>
          </div>
          {index === selected && <img src={pillar.image} alt={pillar.alt} loading="lazy" decoding="async" />}
        </article>
      ))}
    </section>
  );
}
