# The user flow

What a person types, sees and gets. How the parts work is in `SPEC.md`.

> **mamac-env is a model-agnostic, multi-agent coding environment that one command sets up, and it already knows you and
> your past work. You never start from scratch, whatever AI tool you use.**

The environment (rules, skills, agents, safety, both tools' config) is what gets set up. This flow is what it feels like to
use. It covers the start of a project, because that is where the repetition hurts most: explaining yourself, working out
the idea, and rebuilding the same setup.

## The main flow: an empty folder and no idea yet

| Step | You | mamac-env |
|---|---|---|
| 1. Set up | Run `npx mamac-env`; answer "I don't have an idea yet" | Prepares the whole environment: context, skills, agents, safety, both tools. Says: open it and start talking |
| 2. Arrive | Open either tool and say what's on your mind, or nothing yet | Loads who you are and a short list of your projects; says in one or two lines what it loaded |
| 3. Explore | Talk freely | Connects ideas to your skills and past work; saves what settles in `docs/IDEA.md` |
| 4. Test | Say yes when it offers, or ask for it | A researcher and a critic work on the saved idea at the same time; the findings come back into the chat |
| 5. Decide | Change it, keep it or drop it | Updates `docs/IDEA.md`, with the reason |
| 6. Plan | Say it's ready | Turns the idea into `docs/PROJECT.md` and `docs/PLAN.md` |
| 7. Build | Say "start" | Works from the plan; keeps `docs/STATUS.md` current |

**One command is all there is to remember.** With no project written down yet, `AGENTS.md` tells the AI to use the ideation
skill by itself. `/mamac-ideate` starts the same thing by hand.

Every step can be skipped, repeated or left. Nothing forces the next one.

## What it looks like

_An invented example. The wording is a target for the skill, not fixed text._

```text
you   hey, i want to build something
ai    I know you're a student developer who likes Python and small web apps, and I have 6 of your
      projects, most recently a recipe scaler. What's on your mind?

you   something for students, no clue what
ai    Two of your projects already read messy PDFs. What do students around you do by hand
      with PDFs every week?

you   omg, copying class schedules from the registrar's PDF into their calendar
ai    That's specific, and close to what you've built. Would it be for your school only, or any?

you   just mine first
ai    Good, that makes it much smaller.
      (saved: schedule PDF to calendar, one school first)

you   is it even worth it tho
ai    I can check. A researcher looks for tools that already do this, a critic tries to break
      the idea. Go?

you   go
ai    Back. The short version:
      - Calendar import exists; nobody seems to handle your registrar's PDF layout.
      - Biggest risk: people need it twice a year, so they'll forget it exists.
      - The critic's suggestion: also track room changes, which happen weekly.
      Does that change anything for you?

you   room changes is the actual idea. schedule import is just how you get in
ai    Agreed, that's stronger. (saved, with why the first version changed)
      Want to keep shaping it, or is this ready to plan?
```

The next day, in the other tool:

```text
you   continue
ai    You're shaping a room change alert for your school, with schedule import as the way in.
      Open question: how you'd learn about a change. Want to start there?
```

## How it should feel

- **Like someone who knows you, not a form.** One question at a time, and only when it moves the idea. No questionnaires.
- **Specific.** "This is close to your PDF project" beats "you could use your skills".
- **Honest.** It says when an idea is weak or already exists. Agreeing with everything is a failure.
- **Quiet about its own work.** Loading and saving take one short line, never a report.
- **Unhurried.** It doesn't push toward a plan. It may ask once whether an idea is ready.

## The other ways in

| Situation | What happens |
|---|---|
| You already have an idea | Say it: the AI skips exploring and goes to shaping or testing |
| You have notes or a brief | `/mamac-project <folder>`: straight to the project overview |
| An existing codebase | `/mamac-project`: it learns the project from the code and your answers |
| Coming back, or switching tools | "continue": it reads `docs/STATUS.md`, and `docs/IDEA.md` while the idea is still open |
| No profile and no projects | It says so in one line, offers `/mamac-identity` once, and starts ideating anyway |
| No Notion | The same flow, from local files |
| Agents off | The main AI does the research, then the critique, itself |

## The parts that could go wrong

**When is something "settled"?** When you choose, agree, reject or change direction. It is not settled while you're
comparing options. It also saves before testing and before you stop. If it isn't sure, it writes the point under Open
questions instead of Decided.

**`docs/IDEA.md` gets long.** It is rewritten, not added to, and stays under about 100 lines. A rejected idea gets one
line with its reason. Long research goes to `docs/context/` with a link.

**Several ideas at once.** They sit side by side under On the table until you pick one. The others keep one line.

**The idea gets dropped.** That is a good result. The reason is saved, the stage becomes `dropped`, and the next idea
starts in the same file.

**You change your mind after planning.** `docs/PROJECT.md` is the truth once it exists. `docs/IDEA.md` stays as the
record of how you got there.

**Too much context.** Only the profile and the one-line project list are loaded. A project's details or code are opened
when the conversation reaches them.

**Your repository is public.** Your profile and project list never enter git. The AI also keeps personal details and
private project names out of `docs/IDEA.md`, or asks first.

**The researcher finds nothing.** It says what it searched for. "I found nothing" is not the same as "nothing exists".

**The agents disagree.** The main AI shows both sides and lets you decide.

## Where the context comes from

The flow only depends on two local files, both kept out of git:

- `mamac/identity.md`: who you are and how you like to work
- `mamac/projects.md`: one line per project

It doesn't care how they got there: by hand, through `/mamac-identity`, or from Notion. Connections can change without
changing this flow.
