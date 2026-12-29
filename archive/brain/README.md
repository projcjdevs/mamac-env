# brain/

`schema.json` is the layout of a person's mamac brain in Notion: three pages (Identity, Global rules, Blueprint) and
four databases (Projects, Tasks, Sessions, Lessons). See `docs/05-notion-brain.md` for what each holds and who may
write it.

Status: design only. `/mamac-onboard` creates it in stage 2, inside a session, through the tool's own Notion connection
(D-025: the CLI never talks to Notion). Until then,
everything lives in the project repo (`.agent-state/`, `docs/`, `tasks/`).

Rules for whoever builds stage 2:

- create, never overwrite: if a brain already exists, find it and store its IDs;
- store IDs only (brain IDs in the user config folder, the project's row ID in `mamac/mamac.lock`), never tokens;
- only the Lead agent writes to Notion; Identity and Global rules change only on the user's approval.
