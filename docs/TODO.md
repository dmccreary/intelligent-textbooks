---

## Update 2026-12-04

Fixed in `docs/slides/trends-in-ai/index.md`: `fifteen-agent-desktop.png`, `ollama.png` and `openclaw-logo-on-white.png` were copied from `tracking-ai-course`, and the graph link now points at `sims/learning-graph/graph-viewer.html`.

title: Zensical Migration TODO
---

# Zensical Migration TODO

Notes left by the MkDocs → Zensical migration (2026-12-01). Excluded from
the build via `exclude_docs: **/TODO.md`, so this is a working note for the
author, not a site page. Nothing below was fabricated to "fix" a warning —
these are genuine pre-existing gaps, documented rather than guessed at.

## Live regression under Zensical: `plugins/copy_slide_sources.py` — fixed 2026-12-02

`hooks:` does not run at all under Zensical. Of this repo's two hooks, only
`plugins/social_override.py` was a social-preview override (replaced by
`overrides/main.html`, which works on both builders, and removed).

`plugins/copy_slide_sources.py` was a **different kind of hook** — it
copied every `docs/slides/**/*.md` file verbatim into `site/slides/**/*.md`
after the build, so `docs/slides/slide-viewer.html` could `fetch()` the
raw, unrendered markdown client-side (parsed into slides with marked.js
in the browser). There was no Zensical equivalent, so every deck that uses
`slide-viewer.html?input=...` (`100th-textbook`, `ibooks-in-35-minutes`,
`overview`, `tracking-ai`, `trends-in-ai`) 404'd when it tried to fetch
its own source markdown in production. The single-page `index.md` views
of the same decks were unaffected — only the interactive
`slide-viewer.html` paths were broken.

**Fix:** each deck's own `index.md` doubles as both its rendered page and
the slide viewer's raw-fetch source (unlike `ai-for-ee-research`, which
had a dedicated, separate `slides.md`), so a plain rename wasn't an
option — renaming `index.md` would have broken the normal page too.
Instead, committed a `slides.txt` mirror of each deck's `index.md`
(identical content, just a non-`.md` extension) and pointed all 5
`?input=` links at the mirror instead. Both builders already copy any
non-`.md` file under `docs/` verbatim — no hook needed. The viewer's own
`parseFrontmatter()` already strips the leading YAML block, same as
before. **If a deck's slide content changes, re-copy its `index.md` over
its `slides.txt` before publishing** — the two are not auto-synced
without the old hook; this is the one real tradeoff of the fix.
Verified locally (both builders) and live in production.

## Genuine pre-existing content gaps (not fabricated)

- `docs/sims/microsim-uniqueness/index.md` links twice to
  `../../why/uniqueness.md` — no `why/` directory or `uniqueness.md` exists
  anywhere in the repo. The article this MicroSim says it's "based on" was
  apparently never written.
- `docs/concepts/from-sage-to-guide.md` links to `concept-dependency-graphs.md`,
  `knowledge-graphs.md`, and `../concepts/systems-thinking.md` — none of
  these concept pages exist. Likely concepts planned but never authored.
- `docs/slides/trends-in-ai/index.md` references 5 images
  (`fifteen-agent-desktop.png`, `ollama.png`, `openclaw-logo-on-white.png`,
  `case-studies-large.png`, `world-model.png`) and one page
  (`sims/learning-graph/view-graph.html`) that don't exist anywhere in the
  repo — this slide deck's screenshots/assets were never captured or
  exported.
- `docs/sims/microsim-uniqueness/microsim-uniqueness.png` — real `image:`
  frontmatter, no file on disk. Screenshot never generated.

## Orphaned pages left as-is (author's call, not added to nav)

These exist on disk, are reachable (mostly already linked from elsewhere,
e.g. `docs/slides/index.md`), but were judged too unpolished / too
admin-facing to add to the left-nav sidebar as reader-facing pages. Added to
`nav:` instead: `concepts/skill-dependency-diagram.md`,
`skills/metadata-integration-example.md`,
`sims/flashcards/spaced-repitition.md`, 4 more slide decks, and
`prompts/course-description-analyser.md` (see the migration commit).

- `blogs/agent-portability.md` — a 3-line stub, just a bare URL.
- `learning-graph/applied-ai-talk.md` — an event-announcement scratch note.
- `learning-graph/book-metrics.md` — an auto-generated admin report (explicitly
  excludes itself from "student-facing" content in its own text).
- `learning-graph/intelligent-textbook-influencers.md` — a real but
  research/admin-facing list, not clearly reader content.
- `prompts/book-compleation-status-icon.md`, `prompts/pedagogical-agents-infographic.md`,
  `prompts/productivity-gains.md`, `prompts/timeline-of-intelligent-books.md`,
  `prompts/update-new-schema.md` — raw working prompts (no title/structure),
  unlike the curated prompt pages already in the `Prompts` nav section.
- `sims/flashcards/sample-prompts.md` — a short supporting prompt for the
  Flashcards MicroSim, already in nav.
- `slides/attribute-test.md` — a 2-line dev test page, already linked from
  `slides/index.md`.
- `slides/100th-textbook/transcript-of-talk.md` — a long (1516-line) talk
  transcript, not linked from its own deck's `index.md`.
- `stories/hadi/background.md` — the author's own generation prompt for the
  Hadi graphic novel, not reader-facing.
- `learning-graph/chapter-metrics.md` — excluded from the build via
  `exclude_docs` (same pattern as `moving-rainbow`'s `chapter-metrics.md` in
  the earlier rollout): a stale auto-generated report that just says "No
  chapters found" for a book that isn't chapter-structured.

## Note on `case-studies/index.md`

The build warning `Doc file 'case-studies/index.md' contains a link
'./img/ibook-skills.jpg', but the target ... is not found` is **not** a
migration bug — `docs/case-studies/img/ibook-skills.jpg` (and 7 sibling
images) were pre-existing *uncommitted* work on disk when this migration
started. They were stashed (`git stash push -u`) before migrating and popped
back at the end, so the file exists again in the working tree; it just
wasn't part of any migration commit.
