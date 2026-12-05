# 02 — The Inbox Protocol (KOA Brain — the brain's review queue)

**The law (Oliver, Dec 4, 2026 — extended from the Lead Horse brain):** the brain has an Inbox. Everything that arrives — from the interface, from Oliver, from another agent, or from something automatically pipelining in through an integration — lands in the Inbox first. The Inbox is the review queue: nothing becomes brain until it has been processed out of the Inbox.

## Where the Inbox lives

| Surface | Location |
|---|---|
| Repo | `inbox/` folder in `otpayt02/koa-website` |
| Google Drive | "Inbox" subfolder inside the "KOA" folder |
| Brain UI | The Inbox section of the KOA Control Center (`koa-control-center`) Space |

## Processing an item

Processing is a decision, recorded on the item before it leaves the Inbox. For every item, the processor decides and writes down:

1. **Name** — what the item is called in the brain.
2. **Action** — what is done with the information (file it, apply it, merge it, reject it, hold it).
3. **Storage** — where it is stored in the brain.
4. **Implications** — what it means for the rest of the brain; what else it touches.
5. **Connections** — what it connects to (records, docs, systems, prior decisions).
6. **Purpose** — what it is intended to be, and the purpose it serves in relation to the whole brain.
7. **Change** — how it changes the brain and its function, once applied.

## Leaving the Inbox

Once processed, the item is filed at its decided storage location, the brain UI frontend is updated accordingly (and any related backend), and the processing is written into the brain's Logs section. An item that cannot be processed yet stays in the Inbox with the blocker written on it. The Inbox is never emptied by deleting.

## Item #1 (filed Dec 4, 2026)

**EIN packet — unsent; TechSoup qualification pending.** The IRS-packet draft to Eh Nay Thaw (KOA's executive director) has been ready since Nov 12, 2026 and is still unsent — Oliver declined to send it again on Dec 3, 2026. Still needed for the full EIN packet: KOA's legal name and registered address exactly as the IRS has them, ideally the determination letter. TechSoup signup completed Nov 12, 2026 under op@koamerica.org; the org ('Karen Organization of America, Louisville, KY') shows **Qualification Pending**. This item gates most nonprofit funding and platform validation, so it sits in the Inbox as the brain's first open decision — only Oliver can send the draft.
