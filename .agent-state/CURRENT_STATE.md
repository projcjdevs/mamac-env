# Current state

_Updated 2026-12-20 by the planning session (Claude, claude.ai)._

**Milestone:** v0.1, the kit and the generator.

## Works now (14 tests passing)

- `node cli/index.mjs init <dir>`: stamps the kit, writes `mamac/mamac.lock`, builds, `git init`.
- `node cli/index.mjs build <dir> [--explain]`: 12 master agents → 11 Claude Code subagents (the Lead is the main
  session) + 12 OpenCode agents; `.claude/settings.json` (permissions + scope hook), `.mcp.json`, `opencode.jsonc`
  (V2 `permissions`, `mcp.servers.notion`), 7 OpenCode command wrappers, the OpenCode scope plugin.
- `node cli/index.mjs doctor <dir>`: machine, lock, generated files fresh, unresolved models.
- `node cli/index.mjs setup`: copies the global `/mamac` skill to `~/.claude/skills/mamac` and an OpenCode command to
  `~/.config/opencode/commands/`. No Notion yet.
- Kit scripts: `check-scope.mjs` (tested), `verify.mjs`, `worktree.mjs`, `qa-pack.mjs` (written, not yet run on a real
  project).

## Not yet true

- Nothing has run inside a live Claude Code or OpenCode session yet. Generated formats match the docs as of
  2026-12-20, but the OpenCode plugin's shape is partly undocumented (see docs/10, roadmap v0.1).
- `models.yaml` has no OpenCode models: OpenCode agents use the session model.
- `connect`, `sync`, `upgrade` are stubs. Notion brain is design only (`brain/schema.json`).
- Not published to npm.
