# Verification

Checked on 2026-12-22 with DeepSeek Harness `0.3.0-rc.4`, Node.js `24.22.3` and macOS.

## Automated

```text
$ ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --test
ℹ tests 21
ℹ pass 21
ℹ fail 0
```

Coverage includes:

- **Host/data**: topic creation, recommendation mix persistence, three-channel discovery, deduplication, rate-limit cooldown, note recall, research questions and map links, paper relationships, topic scoping; seed similarity evidence / shared authors; seed-mode runs; deduplicated paper network construction with explicit, question and lexical edges.
- **UI bridge**: the `/paper-trail` command returns the workbench payloads; discovery applies the chosen mix; map responses include `network`.
- **Client interactions**: in-page topic switch and create, discovery result rendering and status feedback, opening a recommended paper, saving a note, adding a paper relationship; seed recommendation view with shared-author evidence.

## Manual acceptance in the running DSH window

- The workbench appears in the sidebar for the selected chat session.
- Reopening PaperTrail restores the latest discovery result for the saved topic.
- The page scrolls both up and down within its own container.
- Recommendation History sits inside the Discover page; “view all” opens the saved snapshot.
- `我的文献` loads the topic library automatically and no longer contains the old disconnected “论文与阅读记录” record form.
- A recommended paper opens the reading page; the intro, note area and relationship controls render.
- Opening a paper from My Library and back works.
- The reading-page relationship editor and the textual relationship tree were verified earlier on the running window; the newer network graph, seed-recommendation view and node → reader interaction were verified in the browser against the same client bundle with fixture data.

## Known limits

- No PDF full-text reading or semantic embeddings. Seed similarity is lexical overlap plus shared-author evidence; it is explicitly labelled a clue, not an academic judgement.
- The network's "文本相近线索" edges are a bounded local lexical-neighbour view, not a citation graph. The map today has one user-created relation and no question links in the main local library.
- Hugging Face trending is a community signal, not a measure of academic impact.
- Data and notes are local. Discovery only sends query terms to arXiv / Hugging Face.
