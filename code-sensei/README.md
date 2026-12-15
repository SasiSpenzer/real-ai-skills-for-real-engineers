# code-sensei 🥋

Turns a GitLab issue into a planned, implemented, tested, reviewed and locally verified change,
with as little of your time as possible.

## What it does

Code Sensei runs a small engineering team of agents:

- **Product Manager**: what the issue really asks for.
- **Business Analyst**: acceptance criteria and edge cases.
- **QA Engineer**: the tests that prove it.
- **Developer**: the change itself.
- **Technical Lead**: reviews the result.

It moves through **Understand → Plan → Approve → Develop → Test → Review → Fix → Finalize**.
There is a hard **approval gate** after planning: no code is written until you say yes to the
plan, the task breakdown and the estimate. After that it loops through QA and review until the
change is clean, then verifies it on the local stack.

## When to use it

- "implement this issue", "run Code Sensei", "take this issue end to end"
- You want one issue done properly, start to finish, while you watch the key decisions.

It needs a **GitLab issue URL** to start.

## Requirements

- Claude Code with the Agent tool.
- `glab` 1.113.0 or later, logged in (see [`../shared/gitlab-api.md`](../shared/gitlab-api.md)).
- The repository checked out locally.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The workflow, rules and agent roles |
| `references/repo-run-verify.md` | How to run and verify a change on the local stack |

## Adapting it

Set the GitLab group (`spenzer/<project>` in the examples), apps, ports and checks in `SKILL.md`
and `references/repo-run-verify.md` to your project's.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
