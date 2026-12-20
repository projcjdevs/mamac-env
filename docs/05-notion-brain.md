# 5. The Notion brain (mamac-brain)

One page per person, not one per project. It is the master copy of the blueprint and the long-term memory.

## Structure (see `brain/schema.json`)

| Part | Type | Holds |
|---|---|---|
| Identity | page | who you are, how you work, experience, interests, links; drafted by the onboarding interview, approved by you |
| Global rules | page | non-negotiables and defaults for every project, with a `Version` number |
| Blueprint | page with sub-pages | agents (one page each, traits in a property table), skills, templates; the master copy after setup |
| Projects | database | name, status, repo path, stack, roadmap link, last session summary |
| Tasks | database | mirror of task status across projects (relation to Projects), claimed by, attempts |
| Sessions | database | date, project, harness, models, summary, next, tasks done/left |
| Lessons | database | lesson, source project, status (proposed / approved / rejected / promoted) |

## Identity and project indexing

- **Identity is always provided by you**, once, through `/mamac-onboard` (a short interview). mamac drafts the page;
  you approve it. It can be updated later by asking (`/mamac-onboard update`).
- **Project descriptions are provided by you, unless you already have working sessions.** If you do, mamac indexes
  them: it reads the repos you point it at (README, AGENTS.md / CLAUDE.md, docs, recent commits) and any session notes,
  drafts a Projects row per project, and you approve each. Nothing is scraped from accounts; only folders and files you
  name.
- Identity never goes into project repos. Only a short "working style" summary reaches the global rules file.

## Access rules

- Only the Lead agent has Notion tools (subagents' tool lists exclude them): one writer, fewer tokens, no conflicts.
- The Lead writes proposals for Identity and Global rules; only the user's approval commits them.
- Pulls are version-checked: global rules are re-read only when `Version` changed.

## Connecting (no API key)

The CLI connects to Notion's own MCP server (`https://mcp.notion.com/mcp`) with OAuth (PKCE, dynamic client
registration), the same way Claude Code and OpenCode do. It stores only page and database IDs in `mamac.lock`; the
sign-in token stays in the user's config folder, never in a project. Both tools get the Notion MCP server in their
config and each asks the user to sign in once.

Alternatives for users who prefer them: duplicate a public mamac-brain template and run `mamac connect` to find it; or
skip Notion entirely (everything then stays in the repo; `mamac connect` adds it later).

## Related prior art

Notion's own **Lore** (MIT, `@notionhq/lore`) is agent memory backed by a Notion vault (Projects, Topics, Memories,
Entities, Facts) with wake-up and autosave hooks for Claude Code and Codex. It covers memory, not blueprints or agent
teams, and does not list OpenCode. mamac should evaluate reusing it as the memory layer (open question Q-03).
