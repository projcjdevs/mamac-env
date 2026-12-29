# 11. Open questions

**None.** Every design question was closed in the final review on 2026-12-21 (docs/09, D-025 to D-043).

| ID | Question | Closed by |
|---|---|---|
| Q-01 | Is the npm name `mamac` free? | Yes (2026-12-21); claimed with the first alpha, D-033 |
| Q-02 | rulesync as the generator? | No, own adapters, D-026 |
| Q-03 | Lore as the memory layer? | No, own brain, D-027 |
| Q-04 | How does the global skill call the CLI? | D-042 |
| Q-05 | Where does the OAuth token live? | Nowhere in mamac: the tools hold it, D-025 |
| Q-06 | Scripts vs prompts? | Anything deterministic is a script, D-022 |
| Q-07 | Unattended runs? | Not in v1, D-036 |
| Q-08 | More harnesses? | After v1, D-037 |
| Q-09 | Team per project or global? | Per project, committed, D-038 |
| Q-10 | Native worktree isolation? | No, mamac's own, D-039 |

## Facts to confirm while building (they don't change the design)

These are details the docs couldn't settle. Each has a fallback that keeps the same design; the build stage that
touches it records the result in docs/10.

| Fact | Stage | Fallback if it fails |
|---|---|---|
| OpenCode loads a dependency-free default-export plugin object from `.opencode/plugins/` and its `evaluate` hook can deny an edit | 1 | Use `Plugin.define` from `@opencode/plugin` (one dev dependency in the project's `.opencode/`) |
| `$CLAUDE_PROJECT_DIR` expands in the shell Claude Code uses for hooks on Windows | 1 | The hook's exec form (`args`) instead of a shell string |
| OpenCode's `*notion*` action deny matches the Notion MCP tools | 1 | Name the exact actions once seen in a session |
| `claude mcp add --scope user --transport http notion …` and OpenCode's global `mcp.servers` work for setup | 2 | Print the one command for the user to run |
| `claude -p` and `opencode run` started in the QA folder behave as a clean room | 3 | QA as a subagent with the pack path and read-only tools |
