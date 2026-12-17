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
