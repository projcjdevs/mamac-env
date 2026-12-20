# Handoff

_From the planning session (claude.ai) to the first Claude Code session in this folder._

## Read first

`AGENTS.md`, then `docs/08-roadmap.md` (v0.1), `docs/10-facts-checked.md`, `docs/03-architecture.md`.

## Next, in order

1. **Live checks** (roadmap v0.1, unticked item 1). Make a playground with `node cli/index.mjs init
   ../mamac-playground`, then in Claude Code: create `tasks/T-001-demo.md` with a Write scope of `src/api/**`, write
   `T-001` to `.agent-state/ACTIVE_TASK`, ask for an edit to `src/ui/x.ts` and confirm the hook blocks it. Same in
   OpenCode if installed. Record results in docs/10; fix the adapters if anything fails.
2. Fill the `opencode:` catalog in `kit/mamac/models.yaml` from `opencode models` (Charles's OpenCode Go plan) with
   traits for each model. Check `mamac build --explain`.
3. rulesync spike (D-020): one afternoon, write the result into docs/09 as a decision.
4. Use mamac on one small real project in lite mode.

## Watch out

- Windows: paths in generated hook commands use `$CLAUDE_PROJECT_DIR`; confirm it expands in the shell Claude Code
  uses on Windows (Git Bash vs PowerShell). If not, switch to the hook's exec form (`args`).
- Don't hand-edit generated files in a playground; change `kit/` or `src/` and rebuild.
