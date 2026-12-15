# get-my-eod

Writes your end-of-day status update, ready to paste into Slack.

## What it does

- Collects the day's work from the session **and from live GitLab activity**: merged MRs,
  reviews, closed issues, pushes. It never relies on memory alone.
- Writes it in the team's format: a fenced block with `:white_check_mark: Completed:` and
  `:construction: In Progress` sections.
- Cuts it back to what matters, and follows honesty rules: nothing is claimed as shipped unless
  it actually merged or deployed.

## When to use it

"/get-my-eod", "write my EOD", "end of day update", "day summary", "daily update".

## Requirements

- Claude Code.
- `glab` 1.113.0 or later, logged in (see [`../shared/gitlab-api.md`](../shared/gitlab-api.md)).
- Recommended: the [`text-check`](../text-check/) skill, with `--kind=eod`.

## Adapting it

Change the team name, the project path and the line style in `SKILL.md` to match your stand-up
format.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
