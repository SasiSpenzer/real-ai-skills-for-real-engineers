# kalidasa

One round over **your own** open merge requests. `look-arround` handles the ones you review;
this one handles the ones you wrote.

## What it does

Each round reads GitLab live and goes top to bottom:

1. **What merged**: checks that each merge deployed and that its issue is closed and Done.
2. **Your open MRs**: pipeline, conflicts, approvals, open threads, new notes.
3. **New review comments**: checks each one against the code, fixes the real ones in the MR's
   worktree (with a test that fails without the fix), rebases, pushes, replies in the reviewer's
   thread and asks for a re-review. A wrong finding gets a one-line reply saying why.
4. **Red pipelines**: finds the cause and fixes it.
5. **Merge train**: adds MRs that are approved and green, in order.
6. **Records**: keeps GitLab, memory notes and the project board current.
7. **Report**: one table.

Pushing fixes, replying and adding to the merge train are opt-in settings, off by default: out of
the box it asks first. It always asks about product questions, other people's MRs, and anything a permission check
refuses. It never works around a refusal.

## When to use it

"kalidasa", "check my MRs and keep them moving". It runs well every hour on a schedule.

## Requirements

- Claude Code.
- Git and `glab` 1.113.0 or later, logged in (see [`../shared/gitlab-api.md`](../shared/gitlab-api.md)).
- The [`text-check`](../text-check/) skill.

## Adapting it

Set your project path (`spenzer/<project>` in the examples) and, if you keep one, your board in `SKILL.md`.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
