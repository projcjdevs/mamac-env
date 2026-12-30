---
name: mamac-notion
description: "Connect the project to the user's Notion: bring their profile and project list in, and keep this project's row in their Projects database current. Use when the user asks to load, track or sync with Notion."
argument-hint: "[empty, or a link to your Projects database]"
---
Every fact has one home. Notion is the home of who the user is and the list of **all** their projects, so those come in.
The repository is the home of this project, so its status goes out.

_First draft. It is rewritten in milestone 6 to match `docs/NOTION.md`._

## 1. Connect

Use the coding tool's own Notion connection. If no Notion tools are available, explain how to sign in and stop:

- Claude Code: approve the `notion` server if asked, run `/mcp`, choose notion, sign in.
- OpenCode: run `/mcps`, choose notion, sign in.

Never ask for an API key or password, and never write a token into a file.

## 2. Find or create the Projects database

1. `mamac/config.json` has `notion.database`: use it.
2. The user gave a link: open it and check that it is a database of projects.
3. Otherwise search Notion for a database called "Projects" and show what you find, with its location. Ask which one to
   use, or whether to create one and under which page. Never pick or create one without asking.

A new database has: Name (title), Status (select: idea, planned, active, paused, done), Summary, Stack, Repo, Next,
Updated (date). In an existing database, use the properties that match and leave the others alone. Ask before you add a
property.

## 3. Write the row

Take the values from `docs/PROJECT.md`, `docs/PLAN.md` and `docs/STATUS.md`: Summary is one or two sentences, Next is the
first open task. If the row exists (`notion.page` in the config, or the same name), update it, and ask first if someone
changed those values in Notion since the last update.

Show the values before writing the first time. Don't send anything from `mamac/IDENTITY.md` or `docs/context/`.

## 4. Bring their context in

Fill the two private files that the other skills read. Show a short summary before replacing what is there.

- `mamac/IDENTITY.md` from the user's profile page, in the format of the `mamac-identity` skill. Ask which page it is the
  first time.
- `mamac/EXPERIENCE.md` from the Projects database: one line per project with name, status, what it is, stack and repo link.
  Newest first. No code and no details; those are opened from the repository when needed.

Check that both files are in `.gitignore`.

## 5. Finish

Save the IDs in `mamac/config.json` under `notion` (`database`, `page`, `profile`). Reply with the link to the row and what
was brought in.
