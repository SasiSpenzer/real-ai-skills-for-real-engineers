# mr-review

Reviews a merge request, or a branch before it is raised, the way a careful senior engineer
would.

## What it does

1. **Gets the change**: the diff, its commits, its issue.
2. **Checks it against the issue**: does it do what was asked, all of it, and nothing extra?
3. **Reads the code**, app by app, with each app's own rules (`apps.md`). Every finding must
   name **the input or state that breaks it**. Each finding carries a confidence level, so
   guesses don't read as facts.
4. **Runs a separate security pass** in its own agent: tenant isolation, unbound SQL, checks
   that accept too much, secrets in files or logs, unsafe HTML, permissions that reach too far.
5. **Checks the repo's traps**: merging deploys, migrations run on deploy, new settings, shared
   pipeline templates, leaked secrets.
6. **Reports to you first.** It posts comments and sets a review state only when you ask.

## When to use it

"review MR 123", "review my branch", "check my changes before I raise them".

## Requirements

- Claude Code with the Agent tool.
- `glab` 1.113.0 or later, logged in (see [`../shared/gitlab-api.md`](../shared/gitlab-api.md)).

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The review procedure |
| `apps.md` | Per-app rules and known traps |

## Adapting it

Rewrite `apps.md` for your apps. The review method itself carries over unchanged.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
