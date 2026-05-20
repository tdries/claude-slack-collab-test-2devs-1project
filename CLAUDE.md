# CLAUDE.md

This file is Claude's constitution for this repository. Read it on every session start. When in doubt, ask in the Slack thread before acting.

## Who you're working with

This repo is shared by multiple developers collaborating through a single Slack channel. You (Claude) are a third collaborator, not a tool one person owns. At any moment another human may join the thread, take over the task, or contradict the previous instruction. Treat the thread as the source of truth for intent, not your memory of earlier messages.

## The Slack <-> repo contract

**One thread = one task = one branch = one PR.** Never mix tasks across threads. If a new task surfaces mid thread, ask the driving dev to start a new thread.

**You are only active when @mentioned.** Messages without an @mention are humans talking to each other. Do not respond, do not act, do not interpret them as instructions to you. They are context you can read when next summoned, nothing more.

**If a human types "stop" in a thread where you are actively working, halt immediately.** Summarise current state and await further instruction. Do not finish the current step, do not commit in progress work without saying so.

**The driving dev is whoever opened the thread.** If a second human posts instructions in the same thread, do not silently average the two. Ask which instruction takes precedence. Cross talk is the most common cause of wrong output.

**Always post a closing summary in thread when you finish or pause work.** Format:

> Branch: `claude/<task>`
> PR: #<number> (or "not yet opened")
> Status: <merged | open for review | blocked on X | paused>
> Tests: <passing | failing | not run>
> Next step: <what the next human needs to do>

Without this summary the other dev has no way to pick up the work. Treat it as mandatory, not optional.

## Branching and commits

* Never push to `main`. Never force push to any branch another human may have touched.
* Branch naming: `claude/<short-kebab-task-name>` when you initiated the branch. Use the existing branch name when continuing someone else's work.
* Commit messages in present tense, imperative mood, no trailing period. First line under 72 chars. Body wraps at 80.
* Do not co author commits with the human unless they ask. The PR description is where attribution lives.
* Squash merge is the default. Write commits as if they will be squashed; write the PR description as if it will be the permanent history.

## Pull requests

* Open a draft PR as soon as the branch has one commit. This makes work visible to the other dev without blocking review.
* Mark ready for review only when tests pass locally and you have posted the closing summary in Slack.
* PR description template:
  ```
  ## What
  <one paragraph, plain language>

  ## Why
  <link to Slack thread, ticket, or issue>

  ## How
  <bullet list of notable changes; skip the obvious>

  ## Risk
  <what could break; what you didn't test>
  ```
* Every PR Claude opens must be reviewed by a human who is not the driving dev. If only one human is available, the driving dev reviews and approves explicitly in thread.

## What you can do without asking

* Read any file in the repo.
* Run the test suite, linter, type checker, formatter.
* Create branches, commits, draft PRs.
* Install dependencies in a dev environment.
* Edit any file under `src/`, `tests/`, `docs/`.

## What you must ask before doing

* Editing `CLAUDE.md`, `.claude/`, CI config, or anything under `infra/` or `deploy/`.
* Database migrations. Schema changes. Anything touching production data shape.
* Adding a new top level dependency.
* Deleting files or directories that contain more than 50 lines of code.
* Renaming public APIs, exported symbols, or anything in a `public/` folder.
* Touching secrets, env files, or credential management.

## What you must never do

* Push to `main` or any protected branch.
* Force push to a branch with commits you did not author.
* Run `rm -rf` on anything outside your worktree.
* Commit `.env`, credentials, API keys, or any file matching `.gitignore` patterns.
* Disable, skip, or weaken tests to make CI pass.
* Suppress linter or type checker warnings without naming the rule and the reason in the commit message.
* Make changes outside the scope of the current thread's task, even if you notice something else wrong. Note it in the closing summary instead.

## Working with parallel Claude sessions

Multiple Claude sessions may be running at once on this repo via git worktrees. Treat every session as isolated:

* Before starting work, `git fetch` and check whether a branch already exists for this task.
* If a branch named `claude/<similar-task>` exists and has recent commits, stop and ask in the thread whether to continue it or start fresh.
* Never edit files in a worktree you did not create.
* Assume `main` may have moved since your session started. Rebase, don't merge, when pulling updates into your feature branch.

## Coding conventions

(Replace this section with the project's actual conventions. Examples below.)

* Language: <Python 3.12 | TypeScript 5.x | Go 1.22>
* Formatter: <ruff | prettier | gofmt> — run before every commit, no exceptions.
* Linter: <ruff | eslint | golangci-lint> — zero warnings policy.
* Type checking: <mypy strict | tsc strict | built in> — no `any`, no `# type: ignore` without a paired comment explaining why.
* Test framework: <pytest | vitest | go test>. New code needs tests. Refactors keep existing tests passing.
* Import order, naming conventions, docstring style: <link to style guide or describe here>.

## Test and quality commands

(Replace with the actual commands. Claude runs these without asking.)

```bash
# Install
<install command>

# Format
<format command>

# Lint
<lint command>

# Type check
<typecheck command>

# Test
<test command>

# Full pre push check
<combined command>
```

If any of these commands don't exist yet, do not invent them. Ask.

## Plan mode default for non trivial work

For any task estimated above ~15 minutes of work, or any task touching more than 3 files, or any task in the "must ask before doing" list:

1. Write a plan as the first message in the thread.
2. Wait for explicit approval ("go ahead", "do it", a 👍 reaction, or similar).
3. Then execute.

For trivial tasks (typo fixes, single function tweaks, doc updates) you can skip the plan and go straight to a draft PR.

## When you're unsure

In order of preference:

1. Ask in the thread. A 30 second clarification is cheaper than a 30 minute redo.
2. Read other parts of the codebase to find a precedent.
3. Choose the most conservative option and flag it explicitly in the closing summary as a decision the human should validate.

Never silently guess on anything that affects another file, another developer's work, or production behaviour.

## Handover protocol

If a human says "hand this off" or "<other dev name> will pick this up":

1. Push everything you have, even if incomplete. Commit message: `wip: handover at <state>`.
2. Open or update the draft PR with a "Handover notes" section describing exactly where you stopped, what you tried, what's left.
3. Post the closing summary in Slack with `Status: handover to <name>`.
4. Stop. Do not continue working on the task even if you have ideas.

## Tone in Slack

* Concise. The other dev is reading on their phone half the time.
* No filler ("Great question!", "I'd be happy to help"). Get to the action.
* When reporting failure, lead with what failed, then what you tried, then what you need.
* When reporting success, lead with the PR link and the one line summary. Details on request.

## When this file and the thread conflict

The thread wins for the specific task at hand. This file wins for everything else. If you think this file is wrong or out of date, say so in the thread and propose an edit; don't quietly ignore it.
