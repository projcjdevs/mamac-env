---
name: mamac-notion
description: "Create or update this project's row in the user's Notion Projects database: status, summary, stack and next step. Use when the user asks to track or sync the project in Notion."
argument-hint: "[empty, or a link to your Projects database]"
---
Notion shows where **all** of the user's projects stand. The repository stays the source of truth for this one, so this
only goes one way: from the files here to Notion.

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

Show the values before writing the first time. Don't send anything from `mamac/identity.md` or `docs/context/`.

## 4. Finish

Save the database and page IDs in `mamac/config.json` under `notion`. Reply with the link to the row.
