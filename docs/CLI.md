# Commands and questions

Part of the spec. **None of this is built yet**: today every command answers "not built yet".

`npx` runs a program from npm's public library without installing it into your project.

| Command | What it does |
|---|---|
| `npx mamac-env` | Sets up the current folder. Run it again to add something, change a choice or update |
| `npx mamac-env sync` | Makes both tools match `mamac/` again. The AI runs it after changing an agent or a rule |
| `npx mamac-env doctor` | Checks the machine and the setup. Changes nothing |
| `npx mamac-env guide` | A short walkthrough: what was created, what to type next, how to switch tools |

`npx mamac-env --dry-run` is a rehearsal. It asks the same questions, because the answers change the result, then shows what would happen
and writes nothing:

```text
Would create   AGENTS.md
Would add to   CLAUDE.md
Would leave    docs/PLAN.md
Nothing was written.
```

## First run

1. **Look.** Say in one line what was found. Stop in the home folder or at the top of a drive.
2. **Ask** the four questions below.
3. **Settle** what is in the way: an existing `AGENTS.md`, or rules that clash. Only when there is something to settle.
4. **Show** what will be created, added to or left alone, and ask once: write these files?
5. **Write.** Nothing in the project changes before this step, so Ctrl+C always leaves the folder untouched.
6. **Connect Notion**, if chosen: open the browser through the coding tool's own sign-in.
7. **Finish** with the exact words to type, and what the tool may ask the first time.

The project's name comes from the folder. The language and commands come from the files.

## The questions

Asked with arrow keys. The first choice is the normal one, and Enter takes it.

**1. How are you starting?**

```text
> No idea yet
  I have a document
  I have existing code
  I know what I'm building
```

When code is found, "I have existing code" is selected.

**2. Where does your profile live?**

```text
> Notion
  Copy it from another project
  I'll add it later
```

| Then | Follow-up |
|---|---|
| Notion | *Your Notion page:* help me make one / I'll make it myself / I already have one. Then *What is it called?* with `mamac` filled in, and *Connect now?* yes / later |
| Copy | *Which project?* Shows when that copy was last updated, and mentions once that Notion keeps every project on the same version |
| Later | Nothing. The AI can write it with you in the chat |

**3. How strict should safety be?**

```text
> Basic   Strict   Off   Customize
```

Customize opens the list in `SAFETY.md`.

**4. Do you want agents?**

```text
> Starter team, using your chat's model
  Starter team, choose the models
  Use the agents I already have
  No agents
```

"Use the agents I already have" appears only when there are some. With agents on, one more question: *May they browse the web without
asking each time?*

## Running it again

Shows the current choices and offers: change a choice, update mamac-env's files, or quit.

- An update never resets a choice and never replaces a file you edited.
- Turning something off removes only what mamac-env added and you haven't edited.

## Sync

1. Read the masters in `mamac/`: agents, models and safety rules.
2. Write each tool's version through the safe writer.
3. An agent made directly in one tool stays the main one, and the other tool gets a copy.
4. Say what couldn't be carried over, because it exists in only one tool.

It asks nothing, so an AI can run it. It never replaces an edited file; it reports it.
