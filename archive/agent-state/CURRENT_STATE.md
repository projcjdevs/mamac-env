# Current state

_Updated 2026-12-21 by the planning session (Claude, claude.ai)._

**Design:** final (docs/09, D-001 to D-043). **Build:** before stage 1 of 5 (docs/08).

## Works now (17 tests passing)

- `mamac init <dir>`: stamps the kit, writes `mamac/mamac.lock`, builds, `git init`.
- `mamac build <dir> [--explain]`: 12 master agents → 11 Claude Code subagents (the Lead is the main session) + 12
  OpenCode agents; `.claude/settings.json` (permissions + scope hook), `.mcp.json`, `opencode.jsonc` (V2 `permissions`,
  `mcp.servers.notion`), 7 OpenCode command wrappers, the OpenCode scope plugin. Detects the provider behind Claude
  Code and picks the matching model catalog (`claude-code@opencode-go`).
- `mamac doctor <dir>`: machine, provider, lock, generated files fresh, unresolved models, rule budget.
- `mamac setup`: global `/mamac` skill for both tools (Notion registration comes in stage 2).
- Kit scripts: `check-scope.mjs` (judges edits per worktree), `worktree.mjs` (create in `.claude/worktrees/`, check,
  merge with scope check, auto-remove), `verify.mjs`, `qa-pack.mjs`. Tested: scope guard and merge check.

## Not yet true

- Nothing has run inside a live Claude Code or OpenCode session (stage 1 confirms; docs/11 lists the facts).
- `qa-run.mjs`, `sync`, `models`, `upgrade`, `pause`, Notion registration in `setup`: not written yet (stages 2 to 4).
- The `opencode:` catalog is empty: OpenCode agents use the session model until stage 1 fills it.
- Not published to npm; no GitHub repo yet.
