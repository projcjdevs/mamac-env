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
