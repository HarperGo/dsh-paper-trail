# PaperTrail architecture

PaperTrail is a DeepSeek Harness bundle with two product surfaces that share one local store:

Recommendation is the main loop. The reading page, saved notes, recommendation history and research map exist to make the "what should I read next?" loop continue instead of ending at a list of links.

```text
arXiv ─────────┐
               ├─ PaperTrail Host service ── SQLite (~/.paper-trail/paper-trail.sqlite3)
HF Daily ──────┘         │      │
                         │      └─ 8 native Agent tools
                         │
                         └─ local command bridge
                                  │
                          DSH sidebar workbench
                    Discover / Library / Research Map
```

## Surfaces

- **Agent tools**: `paper_topic`, `paper_discover`, `paper_feedback`, `paper_note`, `paper_recall`, `paper_library`, `paper_question`, and `paper_map`.
- **Workbench**: one React sidebar panel that renders the same operations directly in DSH. It talks to the local Host through the `/paper-trail` harness command and a JSON request protocol. The bridge stays local.
- **Data**: SQLite stores metadata, topic memberships, notes, research questions, discovery snapshots, and paper relationships. The model does not get raw database access.

## Discovery

Each run fans out into up to three groups:

1. **Topic-related** — arXiv keyword queries derived from the topic and up to three open research questions.
2. **Community trending** — recent Hugging Face Daily Papers. This is labelled as community activity, not field-wide impact.
3. **Exploration** — recent Daily Papers ranked by low lexical overlap with the topic.

The search terms are expanded by the active chat model. The result is deduplicated. Each source reports errors independently; an arXiv HTTP 429 is returned as a source-level error and does not trigger an immediate retry.

The three groups, quotas and the reasons attached to them are the main product controls:

- `topic` uses the topic description / optional query and up to three open research questions, then searches arXiv.
- `trending` takes recent Hugging Face Daily Papers ordered by community upvotes.
- `explore` takes recent Daily Papers with lower lexical overlap against the topic query and reading history, then prefers community upvotes as a tie breaker.
- Presets are `focused` (8:1:1), `balanced` (6:3:1) and `explore` (4:3:3), plus custom integer weights. Quotas are split by weight.

## Persistence and recovery

- Every `paper_discover` call records a `discovery_runs` snapshot: query, mix, weights, timestamp, grouped papers.
- When the page opens for a stored topic it fetches `history.latest` and restores the last result. Starting a fresh discovery does not clear the old result until the new one arrives.
- Recommendation History loads summaries from `discovery_runs`; “view all” opens the saved snapshot.
- The first release also reconstructs older runs from legacy `events` rows and marks them “restored from local history”.

## Reading and relationships

- A recommended or saved paper opens in the in-page reading view. The one-line introduction is the first sentence of the paper abstract (up to 220 characters); the full abstract remains available under a disclosure.
- Saving a note calls `paper_note`, which connects the paper to the topic as `read`. The note is shown in both the reading view and the library-backed map.
- `paper_relations` stores `(topic_id, from_paper_id, to_paper_id, relation, created_at)` with six relationship labels. Links are created manually in the reading view and are always directional: earlier paper → later paper.
- Both endpoints must already be attached to the same topic. Self-links and cross-topic links are rejected.
- The research map keeps the question-centered evidence list and adds a relationship tree. A cycle to an ancestor is shown as a “loop link” instead of recursing forever.

## Current limits

- No PDF full-text reader and no semantic embeddings yet.
- Relationships are not inferred automatically. This is deliberate: a graph that looks authoritative but is based on guesswork is worse than no graph.
- Research questions are user-maintained; the map does not generate or verify academic claims.
- arXiv and Hugging Face metadata can change or be incomplete.
