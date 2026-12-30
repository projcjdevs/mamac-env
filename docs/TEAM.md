# The agent team

Part of the spec. Agents are optional, and the starter team is the normal choice in setup.

| Agent | Job | Changes files? |
|---|---|---|
| Researcher | Finds what exists and what the evidence says, with sources | No |
| Critic | Argues against an idea or plan, and says what would make it stronger | No |
| Planner | Turns a goal into milestones and tasks | `docs/PLAN.md` and other docs |
| Builder | Does one task | Yes |
| Reviewer | Reads a change and lists problems | Told not to |
| Tester | Writes and runs tests | Tests |

The reviewer can run commands, because it has to see what changed. So "doesn't edit" is an instruction for it, not a hard block. Safety
rules still apply to its commands.

## How they work

The main chat is the **lead**. Each agent is a separate AI with its own memory.

1. The lead gives an agent a job and the files to read.
2. The agent works alone. It can't see the chat, and agents don't talk to each other. So what it needs is saved to a file first.
3. It hands back a short report, and the lead decides what's next.

What this gives you besides speed: fresh eyes, a main chat that isn't filled with every page an agent read, and a model that fits each
job.

## Working at the same time

Reading together is always safe. Writing together goes wrong when two agents change the same file, or when one runs the tests while
another is halfway. So the question is not how many agents, but **whether their tasks touch the same files.**

1. **Agents that only look** can all work at once, and report back.
2. **Agents that write** can work at once when their tasks touch different files. Otherwise they take turns.
3. **Shared documents have one writer.** Only the lead updates `docs/IDEA.md` and `docs/STATUS.md`. Only the planner or the lead changes
   `docs/PLAN.md`.
4. **The full tests run after everyone finishes**, never halfway.
5. **Small tasks stay with one AI.** Handing them over takes longer than doing them.

The planner writes which files each task touches. The lead uses that to say what it will run together. Files many tasks need, such as
`package.json`, count as shared, so those tasks take turns.

```text
1. Test the idea   researcher + critic              together
2. Plan            planner                          alone
3. Build           builder: recipe page
                   builder: shopping list           together
4. Check           reviewer + tester                together
5. Fix             builder                          alone
6. Save            the lead updates STATUS
```

**Know the limits:**

- More agents at once use up a plan's limits faster.
- Staying in its own files is an instruction in v1, so an agent can stray. The reviewer checks for it. In version 3, each agent gets its
  own copy of the project.
- Claude Code's documentation says agents can run at the same time. OpenCode's doesn't say whether several can. We test it in milestone 1,
  and if they can't, they take turns there.

With agents off, the main AI does the same steps itself, one after another.

## Models

**The user picks.** Each agent uses the chat's model unless another is chosen. mamac-env doesn't rate models or choose for anyone.

- Setup shows a hint per agent, such as "thinks hard, pick a strong one" for the planner, critic and reviewer.
- OpenCode: choose from what `opencode models` lists.
- Claude Code: choose from `opus`, `sonnet`, `haiku` and `fable`, or type a full model name. It has no documented command that lists models.
- The choice is made per tool and saved in `mamac/config.json`.

## One agent, both tools

Say "make me an agent that…" in either tool. The AI writes one master in `mamac/agents/`, then runs `npx mamac-env sync`, which makes
`.claude/agents/` and `.opencode/agents/`.

A master has a header (`id`, `name`, `description`, `tools`, `max_steps`, `hint`) and then the instructions.

**Agents you already have:** the original stays the main one, and sync makes only the missing copy. Settings that exist in only one tool
are kept for that tool, and sync says so.

**The header is only for settings.** If a file has code there, mamac-env doesn't run it. It skips the file and says so. This protects
people who set up a project someone else made.
