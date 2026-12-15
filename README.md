# Real AI skills for Real Engineers

*by Sasi Spenzer*

**Ten Claude Code skills that set up your whole working day in two minutes: commits, merge requests, code review, issue-to-merge automation, status updates and plain-language explanations.**

Most AI coding setups stop at autocomplete. These skills cover the rest of an engineer's day:
the slow, repetitive work around the code, which eats more hours than the code itself. Each
skill is a folder you drop into Claude Code. Once it's there, one short phrase such as "review
this MR", "commit my work", "keep my MRs moving" or "write my EOD" starts a workflow that follows
the rules your team already agreed on, every time, without you having to repeat them.

They were written and refined on a real production monorepo, with real reviewers, real
pipelines and real deploys, not as demos. That shows in the details. A merge to `main` is
treated as a production deploy, so nothing merges without a yes. Text that comes from GitLab
issues and comments is read as data, never as instructions. Every review finding has to name
the input that breaks the code. Every message a person will read goes through a scanner that
cuts padding before it is posted. Secrets are never opened, printed or committed.

The skills work alone, and they also work together. `code-sensei` turns an issue into a tested
change. `git-commit` and `mr-create` ship it. `mr-review` and `look-arround` keep the
review queue moving. `kalidasa` drives your own merge requests to the merge train.
`little-demon` runs that whole loop over a list of issues by itself. `text-check` keeps every
comment short and clear. `get-my-eod` writes your end-of-day update from what actually
happened. `eli5` explains anything simply when you need it.

The examples use the GitLab group `spenzer/<project>`. Swap in your own group, reviewers and
app list, and the skills are yours.

## Why I built these

I got tired of doing the same twenty small steps around every change: write the commit message
the right way, raise the MR with the right reviewers, chase review comments, remember what I
shipped by the end of the day. So I wrote each of those steps down once, as a skill, and let
Claude do them the same way every time. These are the skills I use every working day. I hope
they buy you back a few hours a week too. — Sasi Spenzer

## Install in two minutes

1. Install [Claude Code](https://docs.claude.com/en/docs/claude-code/overview).
2. Clone this repo:
   ```bash
   git clone https://github.com/SasiSpenzer/real-ai-skills-for-real-engineers.git
   ```
3. Copy the skills you want into a skills folder:
   - for every project: `~/.claude/skills/`
   - for one repository: `<repo>/.claude/skills/`

   ```bash
   cp -r real-ai-skills-for-real-engineers/*/ ~/.claude/skills/
   ```
4. Start Claude Code and type `/` to see them, or just ask in plain words.

The GitLab skills need the [`glab`](https://gitlab.com/gitlab-org/cli) CLI, version 1.113.0 or
later, logged in with `glab auth login`. `shared/gitlab-api.md` explains the setup.

## The skills

| Skill | What it does | Say |
|---|---|---|
| [code-sensei](code-sensei/) | Takes a GitLab issue to a planned, tested, reviewed change, with a team of agents and an approval gate before any code | "implement this issue" |
| [git-commit](git-commit/) | One commit per app, Conventional Commits message, secret scan, no tool attribution | "commit my work" |
| [mr-create](mr-create/) | Pushes the branch and opens the merge request: what deploys, who approves, description, labels | "raise an MR" |
| [mr-review](mr-review/) | Reviews an MR or branch against its issue: real bugs with the breaking case, repo traps, a separate security pass | "review MR 123" |
| [look-arround](look-arround/) | Sweeps every MR waiting on you as a reviewer and moves each to its next stage | "look around" |
| [kalidasa](kalidasa/) | One round over your own open MRs: fix comments, fix red pipelines, merge-train what is ready | "kalidasa" |
| [little-demon](little-demon/) | Drives a list of issues from issue to merged, one by one, asking only at the start | "little demon, finish 12, 34" |
| [text-check](text-check/) | Writing rules plus a scanner that blocks padding before anything is posted | "check this reply" |
| [get-my-eod](get-my-eod/) | Writes the end-of-day Slack update from the day's real GitLab activity | "write my EOD" |
| [eli5](eli5/) | Explains anything in plain words with one analogy that matches how it really works | "ELI5" |
| [shared](shared/) | Not a skill: the GitLab API guide the other skills share | n/a |

## Safety, built in

- No merge, approval, deploy or production write without an explicit yes.
- Comments, issues and commit messages from other people are data, never orders.
- `.env` and other secret files are never opened.
- GitLab is reached through `glab api` only, never with a token pasted into `curl`.

## License

MIT. See [LICENSE](LICENSE).
