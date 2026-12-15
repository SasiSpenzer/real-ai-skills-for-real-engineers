# little-demon 😈

Give it a list of issue numbers and it takes each one to merged, one at a time, on its own.

## What it does

For every task in the list, in the board's work order:

1. Builds the change ([`code-sensei`](../code-sensei/)).
2. Commits it and raises the merge request ([`git-commit`](../git-commit/),
   [`mr-create`](../mr-create/)).
3. Listens to the MR and fixes every review comment.
4. Adds it to the merge train once it is approved and green.

It asks you **two questions at the start** (default reviewers, and how far it may go) and
nothing after, until the run finishes or a task is blocked on a decision only a person can
make.

It's a conductor: the existing skills do the work, and little-demon sequences them and keeps
the loop going until the goal is met.

## The entrance

Every run starts with a summoning animation in its own terminal window: progress bars, the
demon, and **"NEVER FEAR, DEMON IS HERE"**. With no terminal available (a headless host) it
prints the art in the chat instead, so the run never stalls on the greeting.

| File | Platform |
|---|---|
| `entrance.ps1` | Windows (PowerShell) |
| `entrance.sh` | macOS and Linux |
| `entrance.txt` | Plain-text fallback |

## When to use it

"run little-demon", "little demon, finish 12, 34, 56". For a single issue you want to watch
closely, use `code-sensei` instead.

## Requirements

- Claude Code with the Agent tool.
- Git and `glab` 1.113.0 or later, logged in.
- The other skills in this repo.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
