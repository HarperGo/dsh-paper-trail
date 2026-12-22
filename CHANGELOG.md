# Changelog

## 0.2.0 — 2026-12-22

Reviewed by a friend after 0.1.0: sharper recommendation motive, seed-paper neighbours, a relationship network, and a cloudy roadmap.

### Added

- **Seed → two nearest works**: `paper_discover` mode `seed` accepts 1–3 papers (arXiv link, ID or full title). It finds the two closest neighbours per seed with explainable lexical terms, shared authors and a clear "clue, not verdict" caveat. Multi-seed runs also compare the seeds with each other, including shared-author hints.
- **Paper relationship network**: the research map now shows a force-directed SVG network of the topic library. Nodes are colored by reading status; edges distinguish user-confirmed relations, shared research questions and a bounded lexical-neighbour clue. Clicking a node opens the reading page. The textual relationship tree remains under a disclosure.
- **Cloud and platform notes**: a written architecture for portable export/import, user-chosen cloud folders, provider sync adapters, and macOS/Windows/Linux compatibility boundaries (implementation of provider sync is intentionally deferred).
- **Friend-review iteration log**: the extra product review and the changes that followed are recorded in the iteration log.

### Changed

- Homepage and README now lead with the recommendation problem: "what should I read next?"
- The website story is now ordered as: why → six rounds of feedback (five classmates + one friend review) → the highlights led by "可调" → demo → features. The network has its own wide screenshot.
- The demo recording and screenshots were refreshed for the new recommendation wording and network view.
- `paper_map` and the workbench map response include a `network` payload.
- Added `d3-force` for deterministic graph layout.

### Verification

- 21 automated tests: seed matching/evidence, network construction, seed-mode recommendation run, plus the previous UI and data tests.
- Browser checks on macOS: seed recommendation view, shared-author evidence, network rendering and node → reader navigation.

## 0.1.0 — 2026-12-22

First shareable version of PaperTrail for DeepSeek Harness.

### Workbench

- In-page topic creation and switching, discovery results, library, recall, research map, question framework, and Markdown export.
- Three-channel discovery with focused, balanced, exploration, and custom mixes.
- Recommendation History nested within the Discover page, with full saved results available on demand.
- Reading page with a one-line abstract excerpt, saved notes, status controls, and paper-to-paper relationship editing.
- Research map relationship tree built from user-created links to earlier papers.

### Data

- Local SQLite store with topic-scoped reading status and notes.
- Discovery run snapshots, automatic latest-result restore, and legacy event backfill.
- Topic-scoped `paper_relations` with directed relationship types.
- Local-only notes; network requests are limited to arXiv and Hugging Face Daily Papers discovery.

### Verification

- 17 automated tests, including UI command bridge, client interaction, discovery and relation scoping.
- Manual acceptance on DeepSeek Harness 0.3.0-rc.4.
