# Changelog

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
