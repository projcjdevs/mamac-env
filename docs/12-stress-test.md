# 12. Stress test (2026-12-21)

The whole idea, pushed on from every side before building further. Three kinds of results: holes already fixed in
code, changes proposed for Charles to approve, and risks to watch.

## Verdict

**Build it, all of it, straight through.** The design held up as an integration: no single piece is new, but nothing
else sets up once, keeps one blueprint for both tools, routes models by traits, enforces scope and remembers you and
your projects in Notion. The final review (below, and docs/09 D-025 to D-043) closed every open question. Charles
chose no go/no-go gates (D-035): the acceptance run in stage 5 produces fixes, not a decision to cut scope.

## A. Holes found and fixed today (tests: 15 passing)

| # | Hole | Fix |
|---|---|---|
| A1 | **Parallel dispatch broke the scope guard.** Subagents launched from the main session edit files in task worktrees (`../<repo>.worktrees/T-012/`). The hook judged those paths against the main session's folder: blocked as "outside this project", so parallel work could not edit at all. | `check-scope.mjs` now finds the worktree that owns the edited file and judges it against that worktree's own active task and contract. `worktree.mjs create` copies the contract in. Test added. |
| A2 | **The shell walks around the hook.** The edit hook only sees edit tools; `npm run` scripts, `node` scripts or redirects can write any file. | New `worktree.mjs check <id>`, run automatically by `merge`: every file the branch changed must be inside the Write scope, or the merge stops (exit 4) with the list. Catches every change however it was made. Test added. Decision D-024. |
| A3 | `.agent-state/ACTIVE_TASK` could be committed in a worktree and merged into main, which would then put the Lead under a task's scope. | Ignored in the kit's `.gitignore`. |
| A4 | Permissions: `cat` allowed in OpenCode slipped past the read deny on `.env`; `git checkout` was allowed and can silently discard uncommitted work. | `cat` removed (Claude Code allows read-only commands anyway); `git checkout` and `git switch` moved to ask. |
| A5 | (2026-12-20) OpenCode moved to V2 config: `permissions` rule arrays, `shell`, `mcp.servers`. | Adapters rewritten against the docs; see `docs/10`. |
| A6 | (final review) **Worktrees outside the repo would prompt on every edit.** Claude Code asks permission for edits outside the project folder, so parallel agents in `../<repo>.worktrees/` would stall on prompts. | Worktrees moved to `.claude/worktrees/<id>/` (where Claude Code puts its own), gitignored, removed after merge. D-028. Tests updated. |
| A7 | (final review) **Wrong models on OpenCode Go.** With Claude Code on an OpenCode Go key, `opus`/`sonnet`/`haiku` are Go models, so the Anthropic traits were wrong for Charles's own setup. | Provider profiles: `claude-code@opencode-go` catalog, provider detected from `ANTHROPIC_BASE_URL`. D-029. Tests added. |
| A8 | (final review) **Notion-only-for-the-Lead was a prompt, not a rule, in OpenCode.** | OpenCode subagents get a `*notion*` deny rule. D-040. |
| A9 | (final review) **QA wasn't a real clean room**: a subagent inside the project can read the source. | QA runs as a separate headless session started in the pack folder (`qa-run.mjs`). D-041. |

## B. Proposals: all decided (2026-12-21)

| # | Proposal | Outcome |
|---|---|---|
| P-1 | The CLI never talks to Notion; skills use the tools' own Notion connection | Accepted, D-025 |
| P-2 | Dogfood gate with a kill criterion | Replaced by D-035: no gates; acceptance run in stage 5 produces fixes |
| P-3 | Budget defaults: lite, two in parallel | Accepted, D-031 |
| P-4 | Develop on native Windows; CI on three systems | Accepted, D-032 |
| P-5 | Claim the npm name early | Accepted with trusted publishing, D-033 |
| P-6 | Rule budget for AGENTS.md | Accepted, D-034 |

## C. Risks to watch

| # | Risk | Watch / mitigation |
|---|---|---|
| R1 | **The platforms absorb features.** Claude Code and OpenCode keep adding agents, plugins, memory, worktree isolation for subagents. | Stay thin: generate their native formats, never replace them. Each release, check whether a native feature should replace one of ours (as D-039 did for worktrees). |
| R2 | **Format drift.** Two adapters to maintain; OpenCode changed format within days of our first notes. | `docs/10` re-checked every stage; adapter tests pin the formats; small adapters are quick to fix (D-026). |
| R3 | **Scope versus time.** One student, five stages. | Each stage ends tested and published to `next`; the plan (docs/08) estimates eight to ten weeks part-time. |
| R4 | **QA by an LLM that doesn't run the app** is weak. | v0.3: QA gets a way to run the build (scripts, a browser tool for web apps); the ship checklist demands evidence. |
| R5 | **Notion is chatty.** MCP results are long; reading the brain every session costs tokens; rate limits. | Lead only; pull global rules only when their Version changes; keep a short project summary in `.agent-state`. |
| R6 | **Windows details.** Does `$CLAUDE_PROJECT_DIR` expand in the shell Claude Code uses for hooks; long paths in worktrees; disk for `node_modules` per worktree. | First live checks (roadmap); pnpm's shared store if disk hurts. |
| R7 | **Command rules can't contain code.** `npm run *` and `node scripts/*` run whatever an agent wrote. | Real guards: the merge scope check (A2), no production secrets on the laptop, optionally Claude Code's sandbox. |
| R8 | **"Model-agnostic" depends on catalogs.** If `models.yaml` is wrong, routing is wrong. | `mamac build --explain`, `/mamac-models`, and the doctor warning for unresolved agents. |

## What was checked and held up

- **Set up once** works mechanically: global skill folders exist in both tools (`docs/10`).
- **Trait routing** works and is tested; unresolved agents fall back to the session model instead of failing.
- **Flat team** is the right call: nested agent teams aren't possible in Claude Code, and flat behaves the same in both.
- **Nothing to host.** No server, no database, no running cost: the CLI is local and Notion is the user's own.
- **The edge versus existing tools** (`docs/07`) holds as an integration, not as any single feature.
