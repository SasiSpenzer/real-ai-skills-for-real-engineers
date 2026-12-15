# mr-create

Pushes your branch and opens its merge request the way the team agreed, with everything a
reviewer needs already in it.

## What it does

- Checks every commit on the branch: message format, one app per commit, no secrets.
- Works out **what will deploy on merge** and **who has to approve**, code owners included.
- Writes the description from `template.md`: what changed, why, how it was checked, migrations
  listed one path at a time (never a bulk `migrate`), and the closing issue line.
- Sets the assignee, reviewers, milestone and labels.
- Never merges. Merging waits for approval, a green pipeline and your yes.

## When to use it

"raise an MR", "open a merge request for my branch", "create the MR".

## Requirements

- Claude Code.
- Git and `glab` 1.113.0 or later, logged in (see [`../shared/gitlab-api.md`](../shared/gitlab-api.md)).

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The steps and rules |
| `template.md` | The merge request description template |
| `reviewers.md` | Who reviews what |

## Adapting it

Update `reviewers.md` with your team, and the deploy rules in `SKILL.md` with your pipeline's.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
