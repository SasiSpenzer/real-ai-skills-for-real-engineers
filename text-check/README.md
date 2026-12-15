# text-check

The team's writing rules, plus a scanner that checks a draft against them before anyone reads
it.

## What it does

AI-written comments tend to be long, padded and full of summaries nobody asked for.
`text-check` has two halves:

- **The scanner** (`check.mjs`) catches what a machine can be sure about: banned phrases,
  closing summaries, padding, and paragraphs too long for the kind of text. A **BLOCK** fails
  with exit code 1. A warning never fails, because a checker that cries wolf gets ignored.
- **The judgement half** (`SKILL.md`) covers what a scanner can't see: does the text repeat
  what the reader already said, is the tone right, does it answer the question that was asked?

## Usage

```bash
node text-check/check.mjs draft.md --kind=reply
```

Kinds: `reply`, `mr`, `issue`, `eod`, `slack`, `commit`. Each has its own length budget.

## When to use it

Before posting anything a person reads: an MR description or comment, a reply to a reviewer,
issue text, a Slack message, an EOD update, a commit message. The other skills here call it on
their own.

## Requirements

- Node.js 18 or later. The scanner has no dependencies.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | The rules, a worked example and edge cases |
| `check.mjs` | The scanner |

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
