---
name: paper-trail
description: Use PaperTrail tools to discover research papers, save low-effort reading notes, organize a personal literature library, and recall papers from vague memories.
---

# PaperTrail workflow

## Discover

1. If the user has not named a current topic, call `paper_topic` with `action=list` and ask the model to use the most recently discussed matching topic. If none matches, create one from the user's research description.
2. Use `paper_discover` with `mode=topic`, `trending`, or `explore`. For a broad request, call `all` once. It allocates the requested total across the saved topic mix.
   If arXiv returns HTTP 429 or 503, stop arXiv searches for this request. Do not retry with revised queries or wait-and-retry loops. Use any returned partial results and available non-arXiv sources, and tell the user that arXiv is temporarily unavailable.
3. Explain why each result appeared using its source metadata and topic description. Keep trending wording specific to Hugging Face community activity. Do not invent citation counts, venues, or paper claims.
4. Save only user-selected papers with `paper_feedback`. Keep skipped decisions scoped to the active topic.
5. Treat open questions in the topic map as optional search leads. When the user asks to capture a question, save a `paper_note` with `kind=question` and add it to the topic map. Use `paper_question` to edit its status and attach supporting papers.

## Save a reading note

1. Use the selected paper ID from a discovery result or personal library.
2. Preserve the user's original wording in `body`. Do not replace it with a polished model interpretation.
3. Store an exact excerpt only when it is present in supplied paper text. Store page or section only when known.
4. Use `kind=question` for unresolved research questions. Never claim a paper supports a note unless the evidence was supplied or retrieved.

## Recall

1. Call `paper_recall` before searching the web when the user describes a paper they have already read.
2. Return the best matches with the matched note, topic, year, and source link. Say when the match is uncertain.
3. If the personal library has no match, offer an external search with `paper_discover` after identifying a useful query.

## Connect notes

Use `paper_library` to inspect a topic's saved papers. Propose relationships and an outline from the recorded notes, clearly separating direct user notes from model inferences. Every proposed connection should name the papers or notes that support it. Leave gaps explicit when the local library does not contain evidence.
