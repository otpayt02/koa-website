"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lang, Messages } from "./i18n";
import { LanguageToggle } from "./LanguageToggle";

export function Header({ lang, messages }: { lang: Lang; messages: Messages }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const links = [
    ["", messages.home],
    ["/mission", "Our Mission"],
    ["/about", messages.about],
    ["/services", messages.services],
    ["/advocacy", "Advocacy"],
    ["/donate", "Donate"],
    ["/contact", messages.contact],
    ["/events", "Events"],
    ["/news", "News"],
    ["/dictionary", messages.dictionary],
    ["/translation", messages.translation],
    ["/ai", "S’gaw Mango"],
    ["/music", "Music"],
    ["/collaborate", messages.collaborate],
  ];

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > window.innerHeight * 0.18);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className={`site-header${compact ? " is-compact" : ""}`} data-breathing-header>
      <Link className="brand" href={`/${lang}`} aria-label={`${messages.siteName} — ${messages.home}`} onClick={() => setOpen(false)}>
        <img src="/koa/assets/koa-logo.png" alt="" width="52" height="52" />
        <span><strong>KOA</strong><small>{messages.siteName}</small></span>
      </Link>
      <div className="header-actions">
        <LanguageToggle lang={lang} messages={messages} />
        <button
          ref={menuButton}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-lines" aria-hidden="true" />
          <span>{open ? messages.close : messages.menu}</span>
        </button>
      </div>
      <nav id="site-navigation" className="site-nav" aria-label="Primary navigation" data-open={open}>
        <div className="nav-lead">
          <p className="eyebrow">{messages.explore} KOA</p>
          <p>{messages.tagline}</p>
        </div>
        <div className="nav-grid">
          {links.map(([path, label]) => {
            const href = `/${lang}${path}`;
            return (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
