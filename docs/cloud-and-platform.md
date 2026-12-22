# Cloud and platform notes

The current version is local-first. This document records how it could move to a user's own cloud without turning the local database into a sync conflict.

## What ships today

- Data is a single SQLite file at `~/.paper-trail/paper-trail.sqlite3`.
- `PAPER_TRAIL_HOME` points it at another directory. Use an absolute path; `~` is not expanded by the environment variable.
- The code uses Node's `os`, `path` and bundled `node:sqlite` modules plus a web UI. There are no macOS-only paths in the plugin code.
- The workbench runs inside DeepSeek Harness. The current compatibility statement is DSH `0.3.0-rc.4`; macOS is the tested environment in this repository.

### Platform status

| Platform | Status | What remains |
|---|---|---|
| macOS | Tested with DSH 0.3.0-rc.4 | — |
| Windows | Not tested yet | Run install, local SQLite path, browser build, and tests on a Windows DSH install |
| Linux | Not tested yet | Same as Windows, plus the DSH bundle path |

`npm test` uses ordinary Node test tooling. `ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --test` is only a macOS convenience for reusing DSH's Node 24 runtime.

## Not just "put SQLite in Dropbox"

SQLite WAL mode plus a folder-sync service is **not** a safe multi-device sync design. Two machines can edit the same WAL files, a sync client can copy them at different moments, and conflicts become database corruption rather than a visible question.

It is acceptable as a single-machine backup if the user pauses sync while the app runs, but it should not be the recommended multi-device answer.

## Options, in order of safety

### 1. Portable export / import (near-term)

Export a schema-versioned JSON snapshot (papers, topic links, notes, questions, discovery runs, paper relations, tags) and import it into another workspace. The file can live in iCloud Drive, OneDrive, Dropbox, or a USB drive without the cloud client understanding SQLite.

- No credentials are required.
- The merge unit is stable IDs + timestamps.
- Import can default to “create a copy” and later offer explicit merge.
- A user can keep an audit of what was uploaded.

### 2. User-chosen synced folder (only with safeguards)

`PAPER_TRAIL_HOME` can point at a synced folder. This is useful for a single user on one device. The UI should warn that this is not concurrency-safe; only enable multi-device use after the cloud adapter below exists.

### 3. A sync adapter (later)

Keep local SQLite as the source of truth and add a provider-agnostic `SyncAdapter`:

- stable record IDs and per-record `updated_at` / revision;
- a local change log, upload queue, and pull cursor;
- exports as JSON records, not raw SQLite pages;
- explicit merge rules, with conflicts shown to the user rather than silently overwritten;
- provider adapters for OneDrive / Microsoft Graph, Dropbox, Google Drive, WebDAV, and a user-chosen folder; iCloud can start through the local folder route;
- opt-in sign-in and scope disclosure; the app never receives the user's password;
- optional client-side encryption before upload.

Even in this mode a local database stays usable offline. A remote database is a copy, not the single point of failure.

## Practical requirements before claiming cloud support

1. Versioned schema migrations and a tested backup/restore path.
2. A complete export/import round-trip, not only the current single-topic Markdown export.
3. Windows installation and test evidence on a real DSH release.
4. Clear data-location UI: where data is, what is local, what is uploaded, and how to delete a sync copy.
5. Separate “back up” from “sync” in the interface so users know which guarantee they are getting.

None of the provider integrations ship in PaperTrail 0.2.0. This is a designed boundary, not an accidental omission.
