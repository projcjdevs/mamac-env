# Archive: the earlier, heavier design

**Not the current design.** Don't build from it or load it into context unless you are working on v3.

Until 23 December 2026, mamac was going to be an autonomous multi-agent pipeline with a global setup and a Notion brain.
v1 was cut down to the environment (`docs/SPEC.md`). This folder keeps the earlier work because v3 will need much of it.

| Folder | What it holds | Useful for |
|---|---|---|
| `design/` | The 13 design docs, the 43 old decisions, the stress test | v3 thinking, especially `12-stress-test.md` |
| `kit/` | 12 agents, the lead's pipeline skills, contract templates, and the scope guard, worktree, verify and QA scripts | v3 |
| `src-commands/`, `test/` | The old `init`, `build`, `doctor`, `setup` commands and their tests | Reference for the v1 commands |
| `brain/` | The large Notion layout | v2, much reduced |
| `agent-state/`, `KICKOFF-old.md` | Old handoff and kickoff prompt | History only. **Don't run the old prompt.** |

The code here doesn't run from this folder; its imports point at the old layout.
