# Handoff

_From the planning session (claude.ai, 2026-12-21) to the first Claude Code session in this folder._

The design is final and approved by Charles: docs/09 D-001 to D-043. No open questions (docs/11). Build straight
through docs/08; no go/no-go gates (D-035).

## Next: stage 1 (docs/08)

1. `npm link`.
2. GitHub repo (Charles creates it, private) + CI workflow: tests on windows-latest, macos-latest, ubuntu-latest ×
   Node 22, 24.
3. Confirm the stage-1 facts in docs/11 in a playground (`node cli/index.mjs init ..\mamac-playground`), in both tools:
   - Claude Code: write `tasks/T-001-demo.md` with Write scope `src/api/**`, run
     `node scripts/worktree.mjs create T-001`, ask a subagent to edit `.claude/worktrees/T-001/src/ui/x.ts`: the hook
     must block it; an edit under `src/api/` must pass without a permission prompt.
   - OpenCode: the same edit must be denied by `.opencode/plugins/mamac-scope.js`; subagents must not see Notion tools.
   - Record results in docs/10; use the fallback in docs/11 if one fails.
4. `models.yaml`: confirm `claude-code@opencode-go` traits against Charles's alias mapping; fill `opencode:` from
   `opencode models`.
5. doctor: test-runner exclude check for `.claude/**` (rule budget and provider are done).
6. Charles publishes `0.1.0-alpha.0` with `npm publish --tag next --access public`; then the trusted publisher and
   `.github/workflows/release.yml` (docs/13).

## Watch out

- Windows hook shell: confirm `$CLAUDE_PROJECT_DIR` expands; else switch the generated hook to the exec form (`args`).
- Don't hand-edit generated files in a playground; change `kit/` or `src/` and rebuild.
