# Starting in Claude Code

## The first session

Open PowerShell, then:

```powershell
cd $HOME\Documents\mamac
claude
```

Claude Code asks whether you trust the folder. Say yes, then paste this:

```text
We're building mamac v1 together. I'm Charles: I own the product and approve decisions, and I'm still learning npm and
CLI tooling, so explain in plain words as you go.

The design is approved. docs/SPEC.md says exactly what v1 does and docs/PLAN.md says in which order. Ignore archive/,
which is an older, heavier design.

1. Read docs/STATUS.md, docs/PROJECT.md, docs/SPEC.md and docs/PLAN.md.
2. Check my machine: node (22 or newer), git, claude and opencode versions. Tell me what's missing and how to fix it.
3. Run npm install and npm test. Show me the result.
4. In at most 10 lines, tell me what mamac v1 is, what works today, and what milestone 1 is. If something in the spec is
   unclear or looks wrong to you, say it now.
5. Do milestone 1 with me: check that this folder's skills, agents, rules and permissions really load here in Claude
   Code. Tell me exactly what to type or click for the parts only I can see. Then give me the steps to check the same in
   OpenCode.
6. Record the results in docs/FACTS.md, fix what doesn't match, and show me a short plan for milestone 2. Wait for my yes.

After that, work through the plan one milestone at a time. Commit each finished task. Stop and ask me only for a spec
change, a new dependency, anything outside this folder, or something only I can do, such as sign-ins.
```

## Every session after that

Open the folder in either tool and say **"continue"**. `AGENTS.md` makes it read `docs/STATUS.md` first. If you ever have
to explain the project again, that's a bug in mamac: write it down, it's what the trials are for.

One tool at a time: finish or pause in one before you continue in the other.

## What you need

| When | What |
|---|---|
| Now | Node 22+, git, Claude Code |
| Milestone 1 | OpenCode, to check the second half |
| Milestone 5 | Your Notion, to try the optional skill. You sign in through the tool's own window |
| Milestone 8 | One or two of your real projects for the trials, ideally one in Python |
| Milestone 9 | A GitHub repo and an npm account with two-factor sign-in |
