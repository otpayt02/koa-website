# KOA website audit

Reviewed December 9, 2026 against GitHub `main` at `792e232` and the previous Sites source at `23c7293`. The review used the KOA website content draft, the KOA Website Audit & Production Build Plan, and the KOA source and branch audit.

The public summary is at [koamerica.org/en/audit](https://koamerica.org/en/audit).

| Area | Finding | Change |
| --- | --- | --- |
| Navigation | The menu linked to feature routes absent from the application. | Link to existing pages, mark the active route, and support Escape with focus restored to the menu button. |
| News and events | The hosted version had sourced news and calendar entries. GitHub displayed past or provisional events as upcoming. | Bring the source-backed pages and existing youth-program material into the canonical app. Redirect the older Upcoming URL to Events. |
| Contact | The GitHub form sent a `topic` field while the API required `subject`. | Match the endpoint, keep the existing public email and Messenger, and show the minimum message length in the form validation. |
| Giving | The route presented amount buttons without a payment path. | Explain the current giving status and link to KOA contact. |
| Programs | An illustrative hero was presented as a documentary photograph. | Use the existing Washington advocacy photograph with accurate alt text and clarify where visitors can ask about locally available services. |
| Search | Site metadata pointed at the platform hostname and reused a Home canonical URL on inner pages. | Use the public domain for metadata, crawler instructions, and sitemap links. List canonical event, news, and audit routes. |
| Homepage motion | The glyph factory discarded timing values supplied by the animation. | Store formation and retarget timing on each particle. |

Remaining editorial work includes review of Thai, Burmese, and S’gaw Karen page copy, per-program eligibility and access details, and documentation of photo provenance and publication approval. The public audit is in English. The older audits remain historical references.
