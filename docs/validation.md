# Verification

Checked on 2026-12-22 with DeepSeek Harness `0.3.0-rc.4`, Node.js `24.22.3` and macOS.

## Automated

```text
$ ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --test
ℹ tests 17
ℹ pass 17
ℹ fail 0
```

Coverage includes:

- **Host/data**: topic creation, recommendation mix persistence, three-channel discovery, deduplication, rate-limit cooldown, note recall, research questions and map links, paper relationships, topic scoping.
- **UI bridge**: the `/paper-trail` command returns the workbench payloads; discovery applies the chosen mix.
- **Client interactions**: in-page topic switch and create, discovery result rendering and status feedback, opening a recommended paper, saving a note, adding a paper relationship.

## Manual acceptance in the running DSH window

- The workbench appears in the sidebar for the selected chat session.
- Reopening PaperTrail restores the latest discovery result for the saved topic.
- The page scrolls both up and down within its own container.
- Recommendation History sits inside the Discover page; “view all” opens the saved snapshot.
- `我的文献` loads the topic library automatically and no longer contains the old disconnected “论文与阅读记录” record form.
- A recommended paper opens the reading page; the intro, note area and relationship controls render.
- Opening a paper from My Library and back works.
- The reading-page relationship editor and relationship-tree rendering were verified with a fixture and unit tests; the public store is empty until the user adds links.

## Known limits

- No PDF full-text reading, semantic embeddings, or automatic relation suggestion.
- Hugging Face trending is a community signal, not a measure of academic impact.
- Data and notes are local. Discovery only sends query terms to arXiv / Hugging Face.
