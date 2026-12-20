---
name: mamac-plan
description: "Write or revise the overall project plan with the Architect, get one approval, then create the first milestone's task contracts."
---
1. If the request is vague, ask at most five short questions (users, must-haves, constraints, deadline, stack
   preferences). Read Identity and the Projects row from Notion if available: don't ask what you already know.
2. With the Architect, write `docs/PRODUCT_SPEC.md`, `docs/SYSTEM_ARCHITECTURE.md` and the plan from
   `mamac/templates/plan.md` (save it as `docs/PLAN.md`). Milestones are outcomes a user can see.
3. Show the plan in under 25 lines and ask for approval. This is the main gate.
4. On approval: write the current milestone's contracts in `tasks/` from `mamac/templates/contract.md` with
   non-overlapping Write scopes, set them to `approved`, and regenerate `tasks/BOARD.md`.
5. Record key decisions in `docs/DECISIONS.md`. Then return to the Lead loop.
