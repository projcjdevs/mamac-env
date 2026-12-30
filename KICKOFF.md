# Working on mamac-env with an AI

## The next session (after the update of 30 December)

```powershell
cd $HOME\Documents\mamac-env
claude
```

```text
The planning chat updated this repo since your last session. Start with git status and git log -5, then read the diff of the
newest commit and docs/STATUS.md, docs/PROJECT.md, docs/FLOW.md and docs/PLAN.md.

mamac-env is still an agentic coding environment. What's new is that one command should also take care of context and
ideation, so I never start from scratch. docs/FLOW.md shows how that should feel.

1. Tell me in at most 10 lines what changed and what it means for the plan.
2. If we worked out anything in our last session that isn't in these files, tell me now, and add it after my yes.
3. Tell me what in docs/FLOW.md is confusing, slow or likely to fail, with your suggested fix. At most five points.
4. Do what is left of milestone 1 with me. Tell me exactly what to type or click for the parts only I can see.
5. Then do milestone 2 with me. Help me write mamac/identity.md and mamac/projects.md, and give me the exact steps to try
   the ideation flow in a scratch folder outside this repo. No connections yet.

Use plain words; I'm still learning npm and CLI tooling. Commit each finished task. Stop and ask me for a spec change, a new
dependency, anything else outside this folder, or something only I can do.
```

## Every session after that

Open the folder in either tool and say **"continue"**. If you ever have to explain the project again, that's a bug in
mamac-env: write it down, it's what the trials are for.

One tool at a time: finish or pause in one before you continue in the other.

## What you need

| When | What |
|---|---|
| Now | Node 22+, git, Claude Code |
| Milestone 1 | OpenCode, to check the second half |
| Milestone 2 | A few lines about you and your projects, or a resume or portfolio to draft them from |
| Milestone 6 | Your Notion, to try the optional skill. You sign in through the tool's own window |
| Milestone 9 | One or two of your real projects for the trials, ideally one in Python |
| Milestone 10 | An npm account with two-factor sign-in |
