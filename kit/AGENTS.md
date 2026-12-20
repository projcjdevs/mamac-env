# Project rules

This project uses **mamac**. Claude Code reads this file through CLAUDE.md; OpenCode reads it directly.

<!-- mamac:project:start (edit by asking: /mamac-rules ...) -->
## This project
- Name: <project>
- What it is: see docs/PRODUCT_SPEC.md
- Stack: see docs/SYSTEM_ARCHITECTURE.md
<!-- mamac:project:end -->

<!-- mamac:global:start (synced from your Notion Global rules; version 0) -->
## Non-negotiables
1. Work only inside the active task's Write scope; edits outside it are blocked.
2. Never read or print secrets (.env, keys, tokens). Never commit them.
3. Every acceptance criterion gets an automated test. Run the verify command before saying something works.
4. Ask before: installing dependencies, running migrations, changing CI, pushing to protected branches.
5. Never force-push, never rewrite history, never delete data you did not create in this task.
6. When stuck after two real attempts, stop and write what you tried in the task result.
7. Write lessons (what went wrong, what rule would have prevented it) to .agent-state/LESSONS-proposed.md.
<!-- mamac:global:end -->

## How work flows here
- The Lead runs sessions (`/mamac`), plans with the Architect, and dispatches agents with task contracts in `tasks/`.
- State lives in `.agent-state/` (HANDOFF.md first). Docs live in `docs/` (Lead and Architect write them).
- Scripts: `node scripts/verify.mjs`, `scripts/worktree.mjs`, `scripts/qa-pack.mjs`, `scripts/check-scope.mjs`.
- Agent definitions are generated from `mamac/agents/`. Change them by asking (`/mamac-agent`), not by hand.
