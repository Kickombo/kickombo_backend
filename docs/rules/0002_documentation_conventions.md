# Documentation Conventions

## Where documents go

| Folder | What goes there |
|---|---|
| `docs/rules/` | Rules the team must follow (engineering, process, conventions) |
| `docs/execution_plan/` | Plans for work to be done: scope, tasks, order, status |
| `docs/frontend_guide/` | Guides for frontend developers consuming the backend (API usage, flows, data shapes) |
| `docs/discovery/` | Things learnt along the way: research findings, decisions and why, pitfalls hit and how they were solved |

The product documents at the top of `docs/` (`PRD.md`, `roadmap.md`, `mvp-implementation-guide.md`, `api-architecture.md`, `api-decision.md`) predate this structure and keep their names.

## File naming

Every new file uses:

```
[NNNN]_[name_of_the_file_in_relation_to_its_content].md
```

- `NNNN` is a four-digit, zero-padded sequence number, **counted per folder**: the next file in a folder takes the highest number there plus one (`0001`, `0002`, ...). Numbers are never reused, even if a file is deleted.
- The name is lower-case `snake_case` and describes the content, e.g. `0003_feed_pagination_strategy.md`.

## Writing a document

- Start with a `#` title and, for plans and discoveries, the date (`YYYY-MM-DD`) it was written.
- A discovery says what was found, where it came from (links), and what was decided because of it.
- A plan lists its tasks with a status, and is updated as work happens rather than replaced.
- When a document is superseded, say so at its top and link the newer one; don't delete it.
