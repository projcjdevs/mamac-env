---
name: mamac-end
description: "End a mamac session cleanly: update handoff and state, push the session summary, task statuses and proposed lessons to Notion."
---
1. Update `.agent-state/CURRENT_STATE.md` (what exists, what works, what is in progress) in under 30 lines.
2. Rewrite `.agent-state/HANDOFF.md` for the next session, in either tool: where we stopped, the next three actions,
   open questions, anything risky in progress.
3. If Notion is connected: add one Sessions row (date, project, tool, models used, summary, next, tasks done/left),
   update task statuses in the Tasks database, and add each new entry of `.agent-state/LESSONS-proposed.md` to Lessons
   with status `proposed`. Never edit Global rules or Identity directly.
4. Commit the state files with a message like `chore(state): end of session <date>`.
5. Tell the user in three lines what was done and what is next.
