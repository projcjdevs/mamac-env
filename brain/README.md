# brain/

`schema.json` is the layout of a person's mamac brain in Notion: three pages (Identity, Global rules, Blueprint) and
four databases (Projects, Tasks, Sessions, Lessons). See `docs/05-notion-brain.md` for what each holds and who may
write it.

Status: design only. `mamac setup` creates it in v0.2 through Notion's MCP server (OAuth, no API key). Until then,
everything lives in the project repo (`.agent-state/`, `docs/`, `tasks/`).

Rules for whoever builds v0.2:

- create, never overwrite: if a brain already exists, find it and store its IDs;
- store IDs only (in `mamac/mamac.lock` and the user's config folder), never tokens;
- only the Lead agent writes to Notion; Identity and Global rules change only on the user's approval.
