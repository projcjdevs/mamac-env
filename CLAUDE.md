@AGENTS.md

## Claude Code notes

- This repo is built with Claude Code and OpenCode alike: the rules above are the shared rules. Put anything
  harness-neutral in AGENTS.md, not here.
- Use subagents for broad searches across `docs/` and `kit/` so the main conversation stays small.
- For parallel work, use worktrees (`claude --worktree <name>`), one task each.
