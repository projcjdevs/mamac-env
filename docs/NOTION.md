# Your profile and Notion

Part of the spec. mamac-env **works best with Notion** and works without it.

## Who holds what

| Where | What it holds |
|---|---|
| **Notion** | The full you: identity, and all of your projects. Always the home |
| **Each project** | A short private copy: `mamac/IDENTITY.md` and `mamac/EXPERIENCE.md`. Also the home of that project's own plan and status |
| **Global setup** (version 2) | Your customized kit and global skills. Never your identity |

The short copy exists so that agents don't have to read Notion again in every session. Without Notion, the short copy is your profile.

## Your page

```text
mamac                      or any name you choose
 ├─ Identity
 │    Who I am
 │    What I'm good at, and still learning
 │    How I like to work
 │    Do / Don't
 │    Links
 └─ Experience             a table, one row per project
      Name, Status, What it is, Built with, Link, Next, Updated
```

It's a recommended outline, not a form. The AI reads whatever headings are there, so missing sections and another order are fine.

**Leave out:** passwords, home address, phone and ID numbers, birth date, private details about others.

## Getting the page

**Help me make one.** In the first chat, the AI:

1. searches your Notion for something that looks like a profile, and asks "Is this you?";
2. if there's nothing, offers three ways: use what you have (a resume, a portfolio, Notion pages you point to), say it in a few
   sentences, or start small with your name and what you're working on;
3. shows a draft and lets you correct it, without guessing what it doesn't know;
4. asks where the page goes, and creates it after your yes;
5. writes the short copies.

**I'll make it myself.** Setup shows the outline and carries on. Say "load my Notion" when the page is ready.

**I already have one.** The AI finds it by name, asks if it's the right one, and writes the short copies.

A new project can't know the page's name, so setup asks each time with `mamac` filled in.

## Signing in

Setup starts the coding tool's own Notion sign-in: your browser opens, you click connect. Each tool signs in separately, so using both
means doing it twice.

mamac-env's own code never talks to Notion and never holds access to it. If the sign-in from setup doesn't work, you sign in inside the
tool instead: `/mcp` in Claude Code, `/mcps` in OpenCode.

## Keeping it current

- **The AI may add to Notion, after your yes.** When it learns something lasting about you, it asks "add this to your Notion?", writes
  it there, and updates the short copy.
- **The short copy has a date.** It is refreshed when you ask. When it's older than two weeks, the AI offers.
- **Other agents** can update Notion directly later. mamac-env picks that up at the next refresh.
- **This project's row** goes the other way: its status is updated from the project. If someone changed the row in Notion since the last
  update, the AI asks first.

## How skills use it

1. Read `IDENTITY.md` and `EXPERIENCE.md` first, and only when they help. Fixing a small bug doesn't need your background.
2. When the conversation needs more ("like my recipe app, but for students"), open the full Notion page or that project.

`EXPERIENCE.md` has one line per project: name, status, what it is, built with, link. Newest first.

## What stays private

- Both files are in `.gitignore`, and `doctor` checks that git doesn't track them.
- **The link to your page is kept in `IDENTITY.md`**, not in `config.json`, because `config.json` goes to GitHub.
- Personal details and private project names stay out of `docs/`, or the AI asks first.
- Agents never write to Notion. Only the main chat does, after your yes.

## Without Notion

- **Copy from another project.** Only the two files are copied, and the other project isn't changed. Copies drift apart: what you update
  in one isn't updated in the others. The date shows how old a copy is.
- **Write it in the chat**, from a resume or a few sentences, with `/mamac-identity`.
- **Skip it.** Everything else works.
