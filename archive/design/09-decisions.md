# 9. Decisions

Append only. To change a decision, add a new one that supersedes it.

| ID | Decision | Why |
|---|---|---|
| D-001 | mamac is a Node.js CLI on npm plus a kit of plain files plus a Notion template | Users already have Node for these tools; OpenCode plugins must be JS/TS anyway; one runtime |
| D-002 | Plain JavaScript ES modules, no build step, for v0.x | The author is new to npm; fewer moving parts; TypeScript can come later |
| D-003 | Configs for every supported tool are always generated; no "which tool" question | The point is interchangeability: Claude Code tonight, OpenCode tomorrow |
| D-004 | All agents always installed; team modes lite / standard / full chosen per task (like an effort level) | Unused agents cost only a one-line description; the right team size depends on the task, not the project |
| D-005 | Agents declare traits (`needs`); a resolver picks models per tool from `models.yaml` | Aliases like `opus` are still hardcoding; switching provider must not touch agent files |
| D-006 | One Notion brain per person, not per project; projects are rows | The brain is long-term memory and the blueprint master |
| D-007 | Notion holds the blueprint's master copy after first setup; npm ships defaults only | Set up once; every project pulls the current blueprint |
| D-008 | Anything code-coupled lives in the repo; cross-project and human-facing knowledge in Notion; one home per fact | Avoids two copies of rules that disagree |
| D-009 | Only the Lead has Notion tools | One writer, fewer tokens, no conflicts in Notion |
| D-010 | Notion connection by OAuth to Notion's MCP server; no API key; only IDs stored in projects | Zero-friction, nothing secret in repos |
| D-011 | Notion is optional; without it everything stays in the repo | Others can use mamac without Notion |
| D-012 | Planning is one overall plan the user approves; contracts are internal agent paperwork | The user asked for autonomy, not per-task planning |
| D-013 | Dispatch is automatic: worktree per task, Lead launches agents; gates only at plan, ask-list actions, blocked tasks, milestone reports | Seamless, but guarded |
| D-014 | Flat team: the Lead dispatches every worker directly | Agent teams cannot nest; flat behaves the same in every tool |
| D-015 | QA is a clean room built by `qa-pack` in a separate folder | Real isolation that works in every tool |
| D-016 | Write scope enforced by a hook/plugin calling `scripts/check-scope.mjs` with the active contract | Ownership without needing agent identity |
| D-017 | One contract file per task, status in its header; BOARD.md generated | Parallel worktrees never edit the same file |
| D-018 | Every file ships with defaults; changes are made by asking (`/mamac-rules`, `/mamac-agent`, `/mamac-models`) | The user should not have to hand-edit files |
| D-019 | Identity is always provided by the user (interview, approved); project descriptions too, unless existing sessions/repos can be indexed | Accurate identity; no busywork for existing work |
| D-020 | Spike rulesync as the generator behind `mamac build` before growing our own adapters | Don't rebuild a mature MIT tool; keep mamac's value in the resolver, Notion and the pipeline |
| D-021 | Lessons are proposals until approved; approved lessons are promoted into versioned global rules | Self-improvement without drift |
| D-022 | Scripts in Node (`.mjs`), not separate `.sh` and `.ps1` | One implementation for Windows, WSL, macOS, Linux |
| D-023 | charter-space (cross-owner agent collaboration) is a separate project | Different problem; keep mamac focused |
| D-024 | Write scope is enforced twice: the edit hook (fast feedback, judged per worktree) and a branch scope check before every merge (`worktree.mjs check`) | The hook only sees edit tools; the branch diff catches changes made through the shell or scripts (stress test A1, A2) |

## Final design review (2026-12-21): every open question closed

Charles asked for the whole design to be settled before building, with no "try a phase, then decide" gates. These
decisions close every open question (docs/11) and proposal (docs/12 B). They take effect when Charles approves the
final brief.

| ID | Decision | Why |
|---|---|---|
| D-025 | **The CLI never talks to Notion.** All Notion reads and writes happen inside a session through the Notion MCP connection that Claude Code or OpenCode already has, driven by skills. `mamac setup` only registers Notion's MCP server (`https://mcp.notion.com/mcp`) in both tools at user level; each tool runs its own OAuth sign-in. Brain IDs go to the user config folder (`~/.config/mamac/brain.json`, `%APPDATA%\mamac\brain.json` on Windows); a project's `mamac.lock` holds only its Projects row ID. Supersedes D-010's mechanism (same "sign in with Notion, no API key" experience). Closes Q-05. | Removes the hardest piece (an OAuth client with dynamic registration inside a CLI) and all token storage. Both tools already do Notion OAuth well. |
| D-026 | **mamac keeps its own adapters; rulesync is not used.** Supersedes D-020, closes Q-02. | The adapters already exist, are small and tested. rulesync can't route a model per agent by traits, and mamac must be able to fix format drift the day it happens without waiting on another project. Revisit only if a third harness is added. |
| D-027 | **mamac's own brain, not Notion's Lore.** Closes Q-03. | Lore has no OpenCode hooks and no blueprint or agent-team concept; the Notion MCP server already gives the Lead everything it needs. Database names stay close to Lore's so a later bridge is easy. |
| D-028 | **Task worktrees live inside the repo at `.claude/worktrees/<task-id>/`**, gitignored, removed automatically after a successful merge. Replaces `../<repo>.worktrees/`. | Claude Code asks permission for edits outside the project folder; inside it, both tools treat the worktree as part of the project, so parallel agents edit without prompts. It is also where Claude Code puts its own worktrees. ripgrep skips hidden folders, so searches don't see duplicates. A project's test runner must exclude `.claude/**` (doctor checks vitest and jest configs). |
| D-029 | **Provider profiles.** A catalog in `models.yaml` can be specific to the provider behind a tool (`claude-code@opencode-go`). `mamac build` detects the provider behind Claude Code from `ANTHROPIC_BASE_URL` (environment or `~/.claude/settings.json`), with no question asked; `MAMAC_CLAUDE_PROVIDER` overrides. | When Claude Code runs on an OpenCode Go key, `opus`/`sonnet`/`haiku` point at Go models (GLM, Kimi, Hy), so the traits behind each alias change. Charles's own setup is exactly this. |
| D-030 | **`/mamac-models refresh`**: lists the models a tool can use (`opencode models`, the alias mapping in Claude Code's settings), drafts traits for new ones, shows them, writes `models.yaml` on approval, rebuilds. | Catalogs go stale as providers add models; the user should never hand-edit YAML (D-018). |
| D-031 | **Budget defaults** (P-3): lite mode by default; two tasks in parallel at most (four only in full mode); full mode only on request; the plan shows the team mode and expected size before the one approval. | Multi-agent runs burn several times a chat's tokens, and OpenCode Go meters usage in 5-hour windows. A 16 GB laptop also feels many worktrees. |
| D-032 | **Develop on native Windows** (P-4); CI runs the tests on Windows, macOS and Linux with Node 22 and 24. | Claude Code runs natively on Windows; the repo lives in Documents; WSL on a Windows drive is slow. |
| D-033 | **Distribution** (P-5): npm package `mamac` (name free on 2026-12-21). The first alpha is published once by Charles from his laptop with 2FA (`npm publish --tag next`), which is what lets npm attach a trusted publisher. After that every release is published by GitHub Actions with npm trusted publishing (OIDC: no npm token stored anywhere), triggered by a version tag. Alphas go to `next`; `latest` starts at 1.0.0. GitHub repo private until 1.0, then public. | Claims the name now; no long-lived secrets; provenance on every release. |
| D-034 | **Rule budget** (P-6): a project's AGENTS.md stays under about 150 lines; doctor warns past it; promoting a lesson means merging or pruning an older rule. | The learning loop would otherwise grow the always-loaded file every week. |
| D-035 | **No go/no-go gates.** The design is final; it is built straight through in five stages (docs/08). The last stage includes an acceptance run (one real feature on a real project, end to end); what it finds becomes fixes, not a decision to cut scope. Replaces P-2. | Charles's call: settle the design first, then build it. |
| D-036 | **Autonomy lives inside an open session.** After the one plan approval, the Lead runs the whole milestone in the session. Unattended headless runs (a script looping `claude -p` overnight) are not in v1. Closes Q-07. | Nobody watches permissions or the usage window in an unattended run; a session can always resume from the handoff. |
| D-037 | **v1 supports Claude Code and OpenCode only.** The adapter interface stays open for Codex, Gemini CLI or Cursor later. Closes Q-08. | Two tools done well beats five done thinly. |
| D-038 | **The generated team is stamped into each project and committed.** Closes Q-09. | Repos stay self-contained; teammates and CI get the same setup. |
| D-039 | **mamac's `worktree.mjs`, not Claude Code's `isolation: worktree`.** Closes Q-10. | Native isolation branches from the default branch, can't carry the contract or `ACTIVE_TASK`, can't run the merge scope check, and OpenCode has no equivalent. |
| D-040 | **Notion stays with the Lead in both tools.** Claude Code subagents get an explicit tool list without Notion; OpenCode subagents get a `*notion*` deny rule (actions accept wildcards, so it matches the Notion MCP tools whatever their exact names). | Enforced, not just asked for in a prompt. |
| D-041 | **QA runs in a real clean room.** `scripts/qa-run.mjs <id>` builds the QA pack outside the repo and starts the current tool headless in that folder (`claude -p` or `opencode run`) with the QA agent's prompt; the report is copied back to `tasks/results/`. | A subagent inside the project can read the source; a separate session started in the pack folder can't see it without asking. |
| D-042 | **The global `/mamac` skill calls `mamac` if it is on PATH, else `npx -y mamac@<version it was installed with>`.** Closes Q-04. | Works on machines without a global install; pinned so a project never jumps versions silently. |
| D-043 | **v1.0 scope is everything in docs/06**: `setup`, `init`, `build`, `doctor`, `models`, `sync`, `upgrade`, `pause`; the seven skills; the Notion brain; the full pipeline with gates; reports. No hosted service: nothing runs on a server, nothing costs money to run. | One finished product, not a demo. |
