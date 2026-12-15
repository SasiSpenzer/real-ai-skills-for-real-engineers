---
name: text-check
description: Writing rules for anything a person reads, plus a scanner that checks a draft against them. Load before writing or posting an MR description or comment, a reply to a reviewer, issue text, a Slack message, an end-of-day update or a commit message. Use when the user asks to post, comment, reply, create an MR or issue, or says the text does not follow the guide.
allowed-tools:
  - Bash(node .claude/skills/text-check/check.mjs *)
  - Read
metadata:
  version: "1.0.0"
  author: Sasi Spenzer
---

# text-check — scan anything a person will read, before it is posted

> Reviewers stop reading long replies. I wrote this so mine stay short enough to be read. — Sasi Spenzer

Write like a colleague typing, not like a model producing a document. This skill is the rules, plus a scanner for the half of them a machine can check.

**This file is the canonical copy** of the writing rules. If your project's `CLAUDE.md` carries a short version and the two disagree, this one wins.

## When to Use

**Before posting anything a person reads.** Not after.

- an MR description or an MR comment
- a reply to a reviewer
- issue text, or a note on an issue
- a Slack message
- an end-of-day update
- a commit message
- a comment in code
- a reply in chat, when it is long enough to have a shape

`mr-create`, `mr-review` and `look-arround` all call this rather than restating the rules. If you are in one of those, you are already here — run the scan on the draft before it goes out.

**Not for**: naming things, code identifiers, or log lines. Those have their own conventions.

## The rules

- **Plain words.** Say the thing, give the evidence, stop.
- **Vary sentence length.** Not every paragraph needs to be balanced or perfectly structured.
- **Contractions and fragments are fine.** Small imperfections are fine. Don't add mistakes on purpose.
- **Skip headings, numbered lists and summaries** unless they genuinely help. A short answer usually doesn't need them.
- **Don't explain what the reader already knows**, and don't say the same thing twice in different words.
- **No closing summary.** When you're done, stop.
- **Match the register you were given.** A casual question gets a casual answer.
- **Keep the user's wording and voice** when they give you rough text. Don't smooth it.
- **Don't pad** with enthusiasm, politeness or disclaimers.
- **A number or a file name says more than an adjective**: "100 times too small, `avg 0.16` against 16.33 in the old service", not "a significant difference".
- **Name the thing, not the person**: "The null case is unhandled here", not "you forgot". Suggest, do not command. An MR description has no "you" at all.
- **No emojis, no praise for its own sake, no tool or AI attribution.**

**A review comment: one point, the point first, its reason when it is not obvious, one to three lines.** No nitpicking with no real benefit. Label it the way `mr-review` says.

**Replying to a reviewer: one sentence per point.** Three findings answered is three sentences, not three paragraphs.

**Banned phrases.** "It's important to note", "Additionally", "Furthermore", "In conclusion", "I'd be happy to", "Feel free to reach out", "This is a great opportunity", "seamless", "robust", "comprehensive", "leverage", "streamline".

## Run the scan

```bash
node .claude/skills/text-check/check.mjs <draft-file> --kind=reply
```

`--kind` sets the budget: `reply` (130 words), `slack` (180), `eod` (200), `commit` (400), `mr` and `issue` (2000). Default `reply`. Any other kind is an error (exit 2), so a typo cannot pass as clean.

Run it from the root of the repo. Write the draft to a file first — the scratchpad or a temp folder is the place, never a file inside the repo — then scan it, show the user the final text, and post from that same file after their yes (the skill that called you may collect that yes for a whole queue). Do not scan one thing and post another.

`--kind=commit` is for the body of a commit message. Its first line (`type(scope): subject`), the issue line and the ban on tool attribution are checked by the commit-message check that the `git-commit` skill runs. The two checks look at different things, so a commit message goes through both.

**BLOCK fails (exit 1) and must be fixed.** WARN is a judgement call: overrule one when it is wrong and say why in your message to the user. A checker that cries wolf gets ignored, which is the failure this skill exists to prevent.

## What the scanner cannot see

It catches banned phrases, padding, closing summaries, bulk, multi-sentence list items, unearned headings. It cannot catch the two things that actually go wrong most:

**Restating what the reader just told you.** The commonest failure in a reply. A reviewer writes three paragraphs explaining why a column is dead; the reply explains back to them why the column is dead. It reads as thorough and it is noise. **Before posting a reply, delete every sentence that tells the reader something they wrote.** What is left is the reply.

**Explaining the reasoning instead of giving the conclusion.** Keep the conclusion and the number that backs it. Cut the path you took to it, unless the path is the finding.

## Worked example

A reply to four points from a reviewer on a change to API token checks. First draft, about 230 words, blocked:

> 1. Confirmed — `TokenGuard::verify` branches on `token_version` to the new signer on `JWT_SECRET` or the legacy signer on `JWT_SECRET_OLD`, so the API accepts both and the service key has to be a third secret rather than the old slot.
>
> *…three more like it, then:*
>
> The 29 routes still on the legacy middleware are the real blocker instead, and they are worse than a fallback because they are deliberate: `/projects`, `/users`, `/notes` and `/tasks` all 401 for a service client the day the key is issued.
>
> So I am treating `#813` as the gate on issuing the key rather than on closing this, and I will not issue it until those 29 are either migrated or shown to be untouched by the client.

Point 1 explains `TokenGuard::verify` to the person who had just explained `TokenGuard::verify`. The last paragraph is a closing summary of the paragraph above it.

Rewritten, 81 words, clean:

> Checked all four in the source.
>
> 1. Confirmed, `TokenGuard::verify` honours both, so it's a genuine third key.
> 2. `POST /v2/users` gets the default role — an admin adding a colleague keeps full access, and only `register-service` stamps `service`.
> 3. My mistake, `signup.ts:44` does post to it.
> 4. Mine again, I was reading a stale checkout.
>
> The 29 routes on the legacy middleware are the harder problem, so I'm treating `#813` as the gate on issuing the key rather than on closing this.

Same four answers, same decision, a third of the words. What went was the evidence the reviewer had already given.

## Edge cases

- **Quoting the reader deliberately**, to disagree or to pin down which claim you mean, is not restatement. One line, then your point.
- **A numbered list mirroring the reviewer's own numbering** earns its place — the scanner warns on lists in short text, and that is a warn to overrule.
- **An MR description is allowed to be long.** The budget is 2000 words. Length is not the problem there; padding and closing summaries still are.
- **Commit messages** carry the reasoning that would otherwise be lost, so they run longer than a reply. `--kind=commit`.
- **Code fences, inline code and URLs are stripped before scanning**, so a long SQL block or a stack trace does not count against the budget.
- **Chat replies to the user** are covered by the same rules but rarely need the scanner. Use it when a reply has grown a structure.
