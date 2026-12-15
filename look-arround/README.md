# look-arround

Keeps your review queue moving. It finds every open merge request waiting on you as a reviewer
and takes each one to its next stage.

## What it does

For each merge request, it works out what changed since your last action and puts it in one
state:

| State | Meaning | Action |
|---|---|---|
| A | Not reviewed yet | Full review (with `mr-review`) |
| B | Author answered your comments | Verify each fix, resolve the threads that are done |
| C | Comments still under discussion | Draft replies |
| D | Changed since you reviewed | Review the new commits only |
| E | Ready | Approve |
| F | Nothing to do | Skip |

It shows you the queue first, posts after that, and ends with a status table and recommended
actions.

## When to use it

"look around", "check my review queue", "what's waiting on me", "sweep my MRs". It also works
well on a schedule with `/loop`.

## Requirements

- Claude Code.
- `glab` 1.113.0 or later, logged in (see [`../shared/gitlab-api.md`](../shared/gitlab-api.md)).
- The [`mr-review`](../mr-review/) and [`text-check`](../text-check/) skills.

Yes, `look-arround` has two r's. That's the Spenzer spelling, and it's the command you type.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
