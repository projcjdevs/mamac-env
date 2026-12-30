# The user flow

What a person types, sees and gets. How the parts work is in `SPEC.md`.

The examples are invented. Their wording is a target, not fixed text.

## 1. Set up

Make a folder, open it in your editor, and run one command in its terminal:

```text
npx mamac-env
```

It says what it found, asks four questions with arrow keys, shows what it will write, and waits for a yes. Every question has a
normal answer, so pressing Enter is always fine.

| Question | Normal answer |
|---|---|
| How are you starting? | No idea yet |
| Where does your profile live? | Notion |
| How strict should safety be? | Basic |
| Do you want agents? | Starter team, using your chat's model |

A follow-up appears only when an answer needs one. All of them are in `CLI.md`.

If you chose Notion, setup opens your browser, you click connect, and that's it. "Later" is fine too.

**The last message matters most.** The AI can't speak first, so setup ends with the exact words to type, and says which windows
your tool may show the first time and why.

## 2. Start: four equal ways

| You have | What you type | What happens |
|---|---|---|
| No idea yet | "hey, let's find an idea" | A conversation that starts from what you know and have built. It ends in `docs/IDEA.md` |
| A document, yours or a friend's | "read my brief in Downloads" | It reads the file where it is, writes the overview, and offers once to keep a copy in the project |
| Existing code | "learn this project" | It reads the code, asks a few questions, and settles any clash with rules you already had |
| It's in your head | "I'm building a..." | You describe it, and it writes the overview. No brainstorming unless you ask |

All four lead to the same place: an overview in `docs/PROJECT.md`, then a plan in `docs/PLAN.md`. They feel like one step with one
yes, even though two skills do the work.

If you ask for something else first, such as "fix this bug", it does that.

## 3. Find and test an idea

```text
you   hey, let's find an idea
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
      the idea. It takes a few minutes. Go?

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

### When something is saved

| You say | What gets saved |
|---|---|
| "Let's do the schedule one" | Decided |
| "Nah, too many apps do that" | Rejected, with the reason |
| "Hmm, that could be cool" | An open question |
| "What about X or Y?" | Nothing yet, you're still comparing |

Every save shows a short `(saved: …)`. If you don't see it, say "save that". Before testing an idea and before you stop, the AI
lists in two lines what it saved.

## 4. Build with the team

You say "start". The planner has noted which files each task touches, so the main chat knows what can run together:

```text
ai    First milestone: browse and plan meals. The recipe page and the shopping list don't touch
      the same files, so two builders can work on them at once. Go?
```

How the agents work together is in `TEAM.md`. With agents off, one AI does the same steps in turn.

If the project starts with a tool that creates the first app files, the AI runs it in a temporary folder and moves the result in.
These tools may offer to empty the folder first, and that would take your plan with it.

## 5. Come back, or switch tools

The next day, in the other tool:

```text
you   continue
ai    You're shaping a room change alert for your school, with schedule import as the way in.
      Open question: how you'd learn about a change. Want to start there?
```

It reads `docs/STATUS.md`, and `docs/IDEA.md` while the idea is still open. Use one tool at a time in a folder.

## 6. Another laptop, or a friend

The project works right away: rules, skills, agents, plan and status came with it. Private profiles didn't, on purpose. The AI
notices, and offers once to bring yours from Notion, write it with you, or skip it.

## How it should feel

- **Like someone who knows you, not a form.** One question at a time, and only when it moves things forward.
- **Specific.** "This is close to your PDF project" beats "you could use your skills".
- **Honest.** It says when an idea is weak or already exists. Agreeing with everything is a failure.
- **Quiet about its own work.** Loading and saving take one short line, never a report.
- **Unhurried.** It doesn't push toward a plan. It may ask once whether an idea is ready.
- **The same place in both tools.** Only the looks, the models and a few tool-specific settings differ.

## When something goes wrong

| What happens | What mamac does |
|---|---|
| No profile yet | It says so in one line, offers to make one once, and starts anyway |
| You skipped the Notion sign-in | Everything else works. The AI offers it again when it would help |
| The one-line summary of a project isn't enough | It opens the full Notion page or the project itself |
| `docs/IDEA.md` gets long | It is rewritten, not added to, and stays under about 100 lines. Long research goes to `docs/context/` |
| Several ideas at once | They sit side by side until you pick one. The others keep one line |
| The idea gets dropped | A good result. The reason is saved, and the next idea starts in the same file |
| You change your mind after planning | `docs/PROJECT.md` is the truth once it exists. `docs/IDEA.md` stays as the record |
| Your repository is public | Your profile never enters git. Personal details and private project names stay out of `docs/`, or the AI asks |
| The researcher finds nothing | It says what it searched for. "I found nothing" isn't "nothing exists" |
| The agents disagree | You see both sides and decide |
