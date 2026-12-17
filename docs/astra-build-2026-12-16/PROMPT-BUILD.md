# FOR: GPT-6.3 Astra — BUILD the Karen Organization of America website (Next.js → Vercel)

Everything you need is INLINED in this single prompt and in the files in this
working directory (assets/ holds the hero photo and the flag-loop video).
You have NO live access to the owner's Google Drive or GitHub — do not rely
on opening any link or repo; work from what is inlined here and in this
directory. A grill phase (GPT-6.1 Terra, one round, five-expert
mixture-of-experts answers) is complete; its full record is inlined in
PART 3 and its decisions are binding.

## Deliverable

Build the complete Next.js app in this working directory (site/ subfolder),
then deploy it to Vercel: team "otpayt02's projects", a NEW project
(suggested name koa-website), Deployment Protection OFF for this project
only. Return the deployment URL. If Vercel deployment is impossible from
your environment, build the complete app, leave it in site/, and report
plainly that the deploy step is outstanding — never claim a deploy that
did not happen. DO NOT touch koamerica.org's DNS, do not connect the
domain, do not take the old live site down. Cloudflare becomes the front
security layer only at a later, owner-approved cutover — not now.

## PART 1 — THE BRIEF AND DESIGN LAW

# FOR: Codex Cloud / GPT-6.3 Astra — build the Karen Organization of America public website

Astra — this prompt is fully self-contained. Everything you need is in this
prompt, in the included file `copy/verified-copy.md`, or in the included
`assets/` folder. Build a complete, working, multi-page public website for the
**Karen Organization of America (KOA)** and publish it on the same
chatgpt.site hosting setup as your other builds (CtrlAhead OS / Ledgerly),
then return the site URL and an honest access report.

## 0. Hard limits — read first

- **Do NOT touch the domain koamerica.org.** No DNS changes, no domain
  connection, no deploy over the existing live site. This build lives only on
  its own chatgpt.site host, for the owner's review.
- **Facts:** state ONLY facts from `copy/verified-copy.md`. Anything else you
  need, render as a clearly labelled `<Unconfirmed>` placeholder. Never invent
  dates, people, programs, statistics, or history.
- **S'gaw Karen:** never compose or translate Karen text. Use ONLY the five
  verbatim navigation strings given in `verified-copy.md`. Every other Karen
  field stays empty and labelled `<S'gaw Karen translation needed>`.
- **People imagery:** use only real photos (the bundled assets, or the GitHub
  repo in §5 if you can reach it). Never generate fake photographs of real
  people or events.
- No credentials of any kind are in this bundle, and none are needed.

## 1. The site

A real multi-page site (NOT a one-pager) with persistent header + footer on
every page:

- **Home** — cinematic scroll film (see §3) + the three chapters + dated proof
  cards (Advocacy Day 2017, Washington trip July 2026).
- **About** — org purpose (verified copy), History (2nd Congress, Des Moines,
  May 2023), People (the two coordinator introductions, framed with dates).
- **Programs** — Civic voice / Living language (community dictionary
  contribution) / Community — from the verified chapters; program specifics
  beyond the copy file are `<Unconfirmed>` placeholders.
- **Advocacy** — the dated advocacy stories from the copy file, including the
  Statement of Solidarity (18 Nov 2026) as a card with a link placeholder.
- **Stories / Community** — KYO Day (Des Moines, dated) and community life.
- **Upcoming** — National Youth Conference, Louisville KY, May 29 2027,
  theme "Beyond Resistance", planned 30–40 attendees.
- **Contact** — email op@koamerica.org, Facebook facebook.com/koamerica,
  a contact form shaped to a named action (front-end states are fine; note in
  your report that the backend is stubbed).

## 2. Assets included in this bundle

- `assets/capitol-advocacy-day-2017-enhanced.webp` (1600×889) and
  `assets/capitol-advocacy-day-2017-enhanced-full.jpg` — THE hero photo:
  Karen Advocacy Day, Washington, D.C., November 2017. Full-bleed homepage
  arrival. Caption exactly: "Karen Advocacy Day, Washington, D.C., November 2017."
- `assets/capitol-flag-loop-20s-web.mp4` + `assets/capitol-flag-loop-poster.jpg`
  — a 20-second silent loop of the giant Karen flag held in front of the U.S.
  Capitol. Use as the Advocacy page's lead motion (or the Home film's Voice
  chapter poster/motion), muted, looped, plays only when on screen.

## 3. Design law (the owner's standing rules — all mandatory)

- **Institutional "Ivy League" presentation:** serif display type, precise
  alignment and hierarchy, generous whitespace, clean rules, disciplined
  navy / ivory / gold palette. Expensive and cinematic, never a startup
  template.
- **SHARP CORNERS ONLY:** border-radius 0 on everything — glass panels,
  buttons, cards. **No pills anywhere.**
- **Scroll stamps, not reveal-on-scroll:** full-screen motion components
  TRIGGER at scroll milestones and play on their own timeline; scrolling back
  past a stamp REVERSES the animation. Only continuous layers scrub with
  scroll (parallax, overlays, progress thread). Plain text fade/slide-in
  reveals are BANNED as the scroll effect.
- **Parallax photo zoom:** each photo zooms slowly from scale 1.0 toward
  ~1.06 as its section crosses the viewport (hero max 1.06 — the source is
  not high-resolution), reversing on scroll up. Faces and flags stay
  uncropped at mobile widths (choose focal points deliberately).
- **Dither glyph canvas:** exactly one fixed canvas behind all pages — an
  ASCII dither aurora in real letterforms; glyph activity rises with cursor
  velocity.
- **Intro lockup:** organization seal top-left if you can obtain it (§5),
  otherwise a typographic wordmark; organization name top-center with the
  most cinematic text treatment on the page; main seal/wordmark center stage
  with the slogan locked under it: **MANY PLACES · ONE COMMUNITY**.
- **Footer:** full-viewport stage, seal (or wordmark) centered, flanked by
  letters formed from mini-glyphs that scatter in with spring settle on
  scroll down and pop out on scroll up.
- **Butter motion:** melt buttons (full-perimeter travelling gradient on
  hover), restrained magnetic pull, glare sweeps; easing
  cubic-bezier(0.22, 1, 0.36, 1); staggers 60–120 ms; transform/opacity only;
  no bounce, no elastic.
- **Glass** (liquid-glass panels over the dither field and real photography)
  is a house material — with sharp corners.
- **Readable type:** comfortable sizes everywhere; anything that feels like
  fine print is a bug.
- **No AI slop:** no generic filler, padded marketing blurbs, identical card
  grids, or emoji icons. One clear promise, real proof, one primary action
  per screen. 5–10 intention-driven block layouts, mobile-first, no
  cookie-cutter repetition.
- **Reduced motion / no-JS:** the complete final state, all content readable,
  nothing hidden.
- Content comes from one data layer, not hard-coded per component.

## 4. Homepage film choreography

- Stamp 0 · Arrival: hero photo full-bleed, parallax 1.0 → 1.06, seal
  assembly + headline "One people. One home." over the crowd; flags uncropped.
- Chapter · Voice (~0.35): the flag-loop video / poster — youth and community
  voices at the Capitol.
- Chapter · Language (~0.65): the Living language chapter; bilingual promise
  shown with the five verbatim Karen nav strings ONLY.
- Chapter · Belonging (~0.92): Community chapter, warmest grade on the page.
- Below the film: dated proof cards, then the page sections.

## 5. Optional extra assets — GitHub repo

The org's website repo is `otpayt02/koa-website` (public/koa/ in that repo
holds the seal `assets/koa-seal-white-lettering-v2.png`, `assets/koa-logo.png`,
team portraits, the Washington advocacy and community photos, and a landing
video). IF your environment can genuinely reach that repo, use the seal and
the real photos (each photo once, in its main role). If you cannot reach it,
say so plainly in your report and build with the bundled assets + labelled
image placeholders — do not stall and do not substitute generated imagery.

## 6. Deliverable + report

- Publish on chatgpt.site hosting like your other builds; return the URL.
- Report honestly: (a) the URL; (b) whether an ANONYMOUS visitor can open it
  (if the audience/public change needs the owner's interactive approval, say
  exactly that — do not call the site public if it returns 401); (c) which
  assets you used (bundled vs repo vs placeholder); (d) every `<Unconfirmed>`
  placeholder you shipped; (e) what is stubbed (contact form backend).

## PART 2 — VERIFIED COPY (the only facts you may state)

# KOA — Verified Copy (the ONLY facts you may state)

Everything below is sourced from the Karen Organization of America's own public
Facebook profile/posts (reviewed 2026-10-02) and its existing website codebase.
Anything not in this file is NOT verified — use a clearly labelled
`<Unconfirmed>` placeholder instead of inventing it.

## Identity

- Name: **Karen Organization of America** (KOA)
- A nonprofit organization. Its Facebook profile says it was established in
  **August 2018** "to advocate, promote, and advance the wellbeing of Karen
  people in the United States."
- Slogan (locked, from the existing site): **MANY PLACES · ONE COMMUNITY**
- Homepage headline (existing site copy): **"America's home for the Karen community."**
- Homepage intro line (existing site copy): "Providing, combining, and inviting a national Karen voice."
- Homepage film headline (chosen by the org): **"One people. One home."**
- Purpose line (existing site copy): "Strengthen unity. Protect rights. Build belonging."
- Contact: email **op@koamerica.org** · Facebook: **facebook.com/koamerica**
- Postal address: `<Unconfirmed — do not publish a street address>`

## Homepage chapters (existing site copy, verbatim)

1. **Civic voice** — "Knowledge becomes a voice in the room." / "Community experience belongs in the places where decisions are made."
2. **Living language** — "Every word is a way home." / "Share a definition, a recording, or a memory that helps Karen language travel forward."
3. **Community** — "Culture, care, and courage—connected." / "KOA's programs move between public voice, community belonging, and practical support."

## Advocacy (verified, dated — present as dated stories, not evergreen claims)

- **Karen Advocacy Day, Washington, D.C., November 2017** — the community in
  traditional woven dress on the Capitol lawn, Karen flags and U.S. flags
  raised, facing the U.S. Capitol. (This is the bundled hero photo; caption it
  exactly: "Karen Advocacy Day, Washington, D.C., November 2017.")
- **Washington education and advocacy trip (July 2026)** — more than 35 youth
  and community leaders visited Washington, D.C., met members of Congress, and
  discussed humanitarian, security, human-rights, and democracy issues
  connected to Burma.
- **National Youth Advocacy Program (NYAP)** — in a July 20, 2026 reel, KOA
  presented Saw Ta Nay Tha from California discussing empowering young
  leaders to advocate for their communities. (Program scope/enrollment:
  `<Unconfirmed>`)
- **Statement of Solidarity (dated 18 November 2026)** — a KOA statement of
  solidarity with the Rohingya ahead of the International Court of Justice
  judgment in *The Gambia v. Myanmar*. (Full text: `<Unconfirmed in this bundle — link placeholder>`)

## History (verified, dated)

- **2nd Congress and general election, Des Moines, Iowa (May 2023)** — newly
  elected committees, department heads, and advisers posed beneath the KOA 2nd
  Congress banner (photo posted June 2, 2023). This is a history item; it does
  NOT show the current board.

## People (introduced by KOA on its page — frame as introductions, with dates)

- **Hser Ka Mwee Paw** — introduced 11 September 2026 as **Advocacy
  Coordinator**. She studies Human Development at Cornell University, with an
  Inequality Studies minor and a Health Equity concentration; her interests
  include research and community advocacy.
- **Ku Hser Hser Gay** — introduced in 2026 as **Co-Advocacy Coordinator**.
  She studies Political Science and Child Development at Vanderbilt
  University; her interests include governance, public health, and Karen
  community advocacy.
- Current full leadership roster: `<Unconfirmed>`

## Community (verified, dated)

- **KYO Day celebration, Des Moines, Iowa** — celebration highlights including
  soccer (photo posted June 1, 2023). Do NOT present this as a recurring
  sports program.

## Upcoming

- **National Youth Conference — Louisville, Kentucky, May 29, 2027**, theme
  **"Beyond Resistance"**, planned attendance 30–40. (Details beyond this:
  `<Unconfirmed>`)

## S'gaw Karen language — STRICT

- NEVER compose, translate, or "correct" S'gaw Karen text.
- The ONLY S'gaw Karen strings you may use are these navigation labels, taken
  verbatim from the existing codebase:
  About = တၢ်စံၣ်စိၤ · Programs = တၢ်မၤစၢၤ · Stories = ပှၤတဝၢ · Impact = တၢ်ဒိၣ်ထီၣ် · Contact = တၢ်ဆဲးကျိး
- Every other S'gaw Karen field stays EMPTY and labelled
  `<S'gaw Karen translation needed>`. Unreviewed Karen, if any is supplied
  later, renders in italics.

## PART 3 — GRILL RECORD (binding decisions)

# KOA Build — Grill Record (project-specific to this build)

Grill model: GPT-6.1 Terra (the model Oliver named "6.1 Tera"; the Codex
catalog slug is `gpt-6.1-terra` — `gpt-6.1-tera` was rejected as unsupported).
Answers: mixture-of-experts — FIVE expert passes (Design & Motion / Copy,
Facts & S'gaw Karen / Tech, Hosting & Forms / Accessibility & QA / SEO &
Discoverability), synthesized into one answer set. Per Oliver's 01:36 ET
correction, the grill is ONE round only; the Round 2 section below is
superseded and was not used to direct the build.
Architecture update folded in before Round 1 answers were finalized
(Oliver, 2026-12-16 01:33 ET): Next.js app on Vercel; Cloudflare in front as
the security layer; NO DNS cutover of koamerica.org in this build.

---

## ROUND 1 — Tera's questions (all at once) + MoE answers

### Scope and content

**Q1. The five approved Karen labels include Impact, but the requested pages do not. Should Impact link to an existing page or section, or be omitted from navigation?**
**A1 (MoE, 4 of 5 passes; design pass dissented):** Omit Impact from the primary navigation in this build — no Impact page or section exists in the verified copy, and navigation must never point at an empty, substitute, or dead destination (a11y: a dead nav link fails keyboard/screen-reader users; SEO: a label with no unique URL creates crawl ambiguity). Keep the approved label in the data/i18n layer, ready to enable when a real Impact page or section is built.

**Q2. The Living language copy invites dictionary contributions. What should that action do?**
**A2 (MoE, unanimous):** An explicitly labelled, disabled placeholder with no destination. Do not route it to the contact form — no verified contribution workflow exists, and contributions sent into an unwired form would be presented as received when they would in fact be lost.

**Q3. What named action should the contact form serve, and which fields? Should a submission state it cannot yet be sent?**
**A3 (MoE):** Build it as a Next.js Route Handler, `POST /api/contact` (backed later by a Server Action named `submitContactMessage`), titled "Contact KOA", collecting only name, email, subject, and message, plus a hidden honeypot field; every field gets a visible label, correct autocomplete, and inline errors via aria-describedby. The backend is NOT wired in this build: a persistent notice ABOVE the submit control (not colour-only, not revealed only after submitting) states the form cannot yet be sent; on submit, preserve the entered text and display plainly: "This form is not yet connected — your message has not been sent. Please email op@koamerica.org instead." Never show a fake success state. Verified contact routes shown on the page: op@koamerica.org and facebook.com/koamerica.

**Q4. The solidarity statement has no verified destination — disabled placeholder or a URL?**
**A4 (MoE, unanimous):** A disabled, clearly labelled link placeholder — no href (never `href="#"`), rendered as non-focusable text with aria-disabled="true", labelled "Statement of Solidarity — full text link not yet available." The card carries only the verified dated summary (18 November 2026; solidarity with the Rohingya ahead of the ICJ judgment in *The Gambia v. Myanmar*) and stays indexable on that verified title and date. No URL exists in the bundle; none may be invented.

### Design and assets

**Q5. Full-bleed vs uncropped faces/flags on mobile — which wins?**
**A5 (MoE, unanimous):** The whole image wins. Faces and flags are never cropped on mobile; if full-bleed cover-cropping would cut them, show the whole image (contain / focal-point art direction per breakpoint) and fill remaining space with the site's ivory/dither field.

**Q6. Footer "spring settle" vs the no-bounce rule?**
**A6 (MoE, unanimous):** A smooth, non-bouncing settle. "Spring settle" describes glyphs coming to rest, not physics overshoot; use cubic-bezier(0.22, 1, 0.36, 1) (or a critically damped spring with zero overshoot). The pop-out on scroll up stays quick and clean.

**Q7. May Astra use the repo's landing video and photos when their subjects/captions can't be verified from the supplied copy?**
**A7 (MoE, unanimous):** Only when subject, date, and caption can be verified against `copy/verified-copy.md`; otherwise omit and use a labelled placeholder — never a guessed caption. Exception: the organization seal/logo are identity assets and may be used as such.

### Hosting and review

**Q8. If anonymous access requires interactive approval — publish restricted or pause?**
**A8 (MoE, under the updated Vercel architecture):** There is no chatgpt.site audience step in this architecture. Deploy the Next.js app to Vercel with Deployment Protection OFF for this deployment, and the deployment URL must return 200 to an anonymous visitor before anyone calls it public. Report the Vercel URL honestly. Do NOT cut koamerica.org's DNS over and do NOT take the old live site down; Cloudflare becomes the front security layer only at the owner's later, separate cutover decision.

---

## ROUND 2 — SUPERSEDED (Oliver's 01:36 ET correction: ONE grill round only)

A second round was run before the correction arrived. It is recorded here
for transparency but did NOT direct the build; the Round 1 answers above are
the grill output. (Its answers were consistent with Round 1 and with the
owner-set architecture in any case.)

## ROUND 2 (superseded) — Tera's follow-up questions + MoE answers

### Hosting and contact

**Q1. Which Vercel account or team should Astra use, and should it create a new project if none exists?**
**A1 (MoE, connector-grounded):** Use Oliver's existing Vercel team, **"otpayt02's projects"**. Create a NEW Vercel project for this build (suggested name: `koa-website`); never reuse another project's deployment. If Astra's environment has no Vercel access, it must still build the Next.js app and push it to the GitHub repo it can reach (`otpayt02/koa-website`, verified reachable via the GitHub connector on 2026-12-16), then report plainly that the Vercel import/deploy step is outstanding — never claim a deploy that didn't happen.

**Q2. May Astra disable Deployment Protection if enabled at the project level?**
**A2 (MoE):** For THIS new project only: create it with Deployment Protection off, so the deployment URL is anonymously reachable for review. Do not change protection settings on any existing project or at team level. If protection cannot be scoped to this one new project, stop and report that anonymous access requires an owner change.

**Q3. Should the stubbed /api/contact accept submissions and return the "not connected" response without storing or forwarding data?**
**A3 (MoE):** Yes. `POST /api/contact` validates the fields (plus honeypot), stores NOTHING, forwards NOTHING, and returns the not-connected response, which the UI renders as: "This form is not yet connected — your message has not been sent. Please email op@koamerica.org instead." The visitor's typed text stays in the form so they can copy it into an email.

**Q4. Karen translation placeholders throughout the site, or only where a bilingual field is explicitly designed?**
**A4 (MoE):** Only where a bilingual field is explicitly designed — the navigation (using the five verbatim strings) and the designated bilingual slots in the design (e.g. the org name lockup line). Everywhere else the site is English-only with no placeholder clutter. Designated-but-unfilled Karen slots carry the `<S'gaw Karen translation needed>` label.

---

## MoE provenance — READ (Oliver's 01:35 ET instructions)

- Oliver required the MoE answers to be **five expert passes through his
  Perplexity Pro**, grounded in his Drive + GitHub via Muse's connectors.
- **Perplexity Pro could NOT be run from this machine by this agent:** there
  is no Perplexity connector, no Perplexity API key on file, and the
  text-fetch of perplexity.ai returns only the public marketing page (no
  signed-in Pro session; subagents cannot drive the live browser). This is
  stated plainly, per Oliver's instruction — the answers above were produced
  by a local expert panel (Design & Motion / Copy, Facts & Language / Tech,
  Hosting & Forms) and were NOT passed off as Perplexity.
- Grounding WAS done through Muse's connectors as instructed: the GitHub
  connector verified `otpayt02/koa-website` reachable (public/koa listing,
  ref 1a80aff), and the Drive connector located the KOA folders in Oliver's
  Drive ("KOA", "koa-assets", "KOA Brain Approved Sources").
- Codex Cloud visibility: the grill sessions above ran as local Codex CLI
  sessions on Muse's VM and are therefore NOT visible in Oliver's own
  Codex. Full transcripts are being saved to Drive + GitHub with the build
  report (see REPORT.md). The Astra build itself is being attempted as a
  Codex Cloud task first; the outcome is recorded in REPORT.md.

## PART 4 — REPORT (required)

Return: (a) Vercel deployment URL or a plain statement that deploy is
outstanding; (b) whether an anonymous request returns 200; (c) pages built;
(d) every <Unconfirmed> placeholder shipped; (e) assets used; (f) anything
blocked. Never call this "live on koamerica.org" — it is a Vercel review
deployment only.
