# 01 — One Brain, Two Mirrors (KOA Brain)

**The law (Oliver, Dec 4, 2026 — extended from the Lead Horse brain):** the GitHub repo and the Google Drive folder are the brain. They are both one brain — the same brain — two identical, synced, mirrored brains that contain all the information the brain needs.

## The two mirrors

| Mirror | Location |
|---|---|
| GitHub | `otpayt02/koa-website` |
| Google Drive | Folder **"KOA"**, id `1yFDbVkYDw-R-uwG8TqYYRhkd7cE253e_` |

The local working set (`/home/hatch/workspace/koa-brain`) is where edits are made before they are mirrored. The Brain Space (KOA Control Center (`koa-control-center`)) is a surface of the brain, not a third copy of record.

## Rules

1. **Every brain file exists in both mirrors.** A brain doc that lives in only one mirror is a defect, not a state.
2. **Whichever side gains a file, the other receives it.** Flow is both ways; neither side is "the upload side".
3. **Conflicts resolve newest-wins** — and the conflict is logged in the brain's Logs section (what conflicted, which copy won, when).
4. **Nothing is silently deleted.** A file missing from one side is treated as not-yet-mirrored, not as a deletion order. Deletions are decisions, and decisions go through the Inbox first.
5. **Scope:** all brain content — docs, logs data, registers. The automated mirror check reconciles markdown docs first; other files are checked by name.
6. **The mirror is verified, not assumed.** The mirror script (`/home/hatch/workspace/koa-brain/brain-mirror/brain-mirror.py`) compares both sides and reports one-sided files by name. A run reporting zero one-sided files is the only state allowed to be called "in sync."

## Surfaces note

KOA has three Spaces — `koa-control-center` (sidebar; the brain's home surface), `koa-operating-center` (the 5-person executive-team operating center), and `koa-brain-vector-layer`. The repo `otpayt02/koa-brain-app` also exists and is inventoried as a brain surface; the mirror law above names `koa-website` as the repo mirror per the website rebuild, with `koa-brain-app` tracked in the Life OS registry. The Karen Language Center is a sub-brain inside this brain (see its own mirror section).
