import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, image, imageAlt = "", children, compact = false }: { eyebrow: string; title: string; description: string; image?: string; imageAlt?: string; children?: ReactNode; compact?: boolean }) {
  const archivalImages: Record<string, { src: string; alt: string }> = {
    "About KOA": { src: "/koa/facebook/second-congress-des-moines-facebook.jpg", alt: "KOA members at the second congress in Des Moines" },
    "Programs & services": { src: "/koa/facebook/california-karen-youth-conference-2023-facebook.jpg", alt: "Participants at a Karen youth conference" },
    "Community": { src: "/koa/facebook/kyo-day-soccer-facebook.jpg", alt: "Soccer at KOA's KYO Day celebration" },
    "Community contributions": { src: "/koa/facebook/washington-advocacy-group-facebook.jpg", alt: "Karen advocates together in Washington, D.C." },
    "News": { src: "/koa/facebook/washington-advocacy-group-facebook.jpg", alt: "Karen advocates together in Washington, D.C." },
    "Support KOA": { src: "/koa/facebook/second-congress-des-moines-facebook.jpg", alt: "KOA members at the second congress in Des Moines" },
  };
  const archival = archivalImages[eyebrow.split(" · ")[0]];
  const photo = archival?.src ?? image;
  const alt = archival?.alt ?? imageAlt;
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""}`}>
      {photo ? <div className="page-hero__media"><img src={photo} alt={alt} /></div> : null}
      <div className="page-hero__shade" />
      <div className="page-hero__content container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
        {children ? <div className="button-row">{children}</div> : null}
      </div>
    </section>
  );
}
