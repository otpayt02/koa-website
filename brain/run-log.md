# KOA Brain — Run Log (seeded Dec 4, 2026 from real records)

Historical runs, requests, and operations. Seeded only from records in the KOA goal files, meeting notes, and memory. Anything without a recorded date is labeled "date not recorded". Self-logging is active from Dec 4, 2026: every backend action the brain runs logs itself here.

| # | When | Run / request | Result |
|---|---|---|---|
| 1 | 2026-10-25 | KOA Executive Team Meeting (Zoom, Sundays 9:00 AM ET series) — action items recorded: meeting cadence first & mid Sunday 9 AM EST; KNU National Day post + flyers (owners: Kui Hser Hser Gay & Hser Paw) | Recorded in meeting notes (verbatim + clean read) |
| 2 | 2026-10-28 | Career/operating-center goal created: shared operating center for the 5-person executive team | Goal `goal_214841a62460` |
| 3 | 2026-10-29 | @koamerica.org email routing created: oliver@koamerica.org and op@koamerica.org, both forwarding to Oliver's Gmail; op@ is the business email. Meta business portfolio 'Karen Organization of America' created; Page add FAILED (Meta does not recognize Oliver's account as admin of facebook.com/koamerica, Page ID 959076454277310) | Recorded |
| 4 | 2026-11-01 | KOA Executive Team Meeting — action items recorded: brainstorm subtopics (everyone); venue (Eh Nay Thaw) | Recorded in meeting notes |
| 5 | 2026-11-06 | Website/backend decision (voice call): real backend on both KOA site and Karen Music Director site, deployed from GitHub via Cloudflare (Pages + Workers, free tier) | Decision recorded |
| 6 | 2026-11-09 | EIN received by Oliver via Messenger from Eh Nay Thaw (9:59 AM) — the number itself is not stored in the brain | Recorded (value withheld by design) |
| 7 | 2026-11-12 | TechSoup signup COMPLETED under op@koamerica.org; org 'Karen Organization of America, Louisville, KY' already listed, status Qualification Pending, TechSoup Core membership | Pending TechSoup's own review |
| 8 | 2026-11-13 | KOA website locks: existing good background kept; Contact and Upcoming are first-class pages; multi-page with persistent nav; backend handoff doc written | Recorded |
| 9 | 2026-11-25 | Website go-live diagnosis: koamerica.org still serves the ChatGPT Sites version; workers.dev host returns 404 — no deploy verified successful | Open (see per-project log) |
| 10 | 2026-12-03 | Signal draft + setup steps saved for giving KOA team members their own @koamerica.org addresses (Cloudflare Email Routing to private inboxes) | Draft in brain, unsent |
| 11 | date not recorded | Daily ops brief scheduled run (`koa-daily-ops-brief`) delivers a morning KOA operations brief | Recurring |

## Backend requests log

- Cloudflare holds exactly one domain for KOA: koamerica.org (Active, Free plan, expires Sep 1, 2027). Pre-existing rule et@koamerica.org → Eh Nay Thaw's Gmail (Active); catch-all Drop/Disabled.
- Dec 3, 2026: Cloudflare email-routing token saga unresolved — a replacement token with NO client IP filter was created by Oliver; not confirmed submitted through the secure form or accepted. (No token values are stored in the brain.)
