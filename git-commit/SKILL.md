---
name: git-commit
description: "Commit work in a monorepo the way the spenzer team agreed. One commit per app, a Conventional Commits message, no secrets, no tool attribution. Use when the user asks to commit, to save their work in git, or to fix a commit message in this repo."
metadata:
  author: Sasi Spenzer
---

# git-commit: a commit that can land on main as it is

> I wrote this after reading too many `wip` and `fix stuff` lines in a year-old
> log. Write the commit for the person who runs `git blame` on it later.
> (Sasi Spenzer)

Assume squash is off. Every commit of a merge request then lands on the
default branch with its own message, and in many repos merging deploys. So a
commit is one finished piece of work with a message someone can still read in
a year. Never `wip`.

## Configure for your repo

Fill this in once, at the top of your copy of the skill. The steps below refer
to it.

- **Default branch:** `main` (or yours).
- **App folders and scopes:** which folder maps to which commit scope, for
  example `apps/<app>/` -> `<app>`. Files in none of them (docs, README,
  `.claude`) get no scope.
- **Types:** the Conventional Commits types the team uses, for example
  `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `perf`, `build`.
- **Message style:** lowercase subject, no final full stop, at most 100
  characters on the first line, body wrapped at 72.
- **Message checker:** `commitlint` (`npx commitlint --edit <file>`) or your
  repo's own script. Without one, check the rules below by hand.
- **Secret scanner:** `gitleaks protect --staged` (gitleaks 8.x) if installed,
  or your repo's own script.
- **Branch names:** the team's pattern, for example `fix/<app>-<topic>` or
  `feat/<issue>-<topic>`.
- **Files never committed:** `.env` and friends, key files, service account
  JSON, build output, `node_modules`, editor folders.

## The rules

1. Never commit on the default branch. If the user is on it, make a branch
   first, and ask for its name when they gave none.
2. One commit per app. A change in `apps/<app-a>` and in `apps/<app-b>` is two
   commits. Something that is not part of the task is its own commit, or stays
   out.
3. The first line is `type(scope): subject`. The scope is the app folder of
   the commit, from the scope table; no scope when the files are in none of
   those folders. The subject says what the commit does. Never two scopes.
4. Second line empty. Then the body: why the change is needed, in plain words,
   wrapped at 72. Leave out what the diff already shows.
5. Link the issue in the body with `Part of <project>#<n>`, never `Closes`. A
   closing word in a commit closes the issue as soon as that commit reaches
   the default branch, finished or not. The merge request carries `Closes`.
6. No secrets. No `.env`, no key file, no real token in any tracked file. That
   includes `.env.example` and env templates. Never open a `.env` file to
   check: ask the person.
7. No tool or AI attribution lines: no `Co-Authored-By` for a tool, no
   "Generated with".
8. The git hooks run the app's own checks on commit. When one fails, fix the
   cause. `--no-verify` only when the user says so.

## Steps

1. Look first: `git status --short`, `git diff --stat`, the current branch. If
   the tree holds changes that are not part of the task, say so and leave them
   unstaged.
2. Plan the commits: which files go into which commit, in which order, and the
   message of each. Stage by path with `git add <paths>`. Do not use
   `git add -A` or `git add .`.
3. For each commit, once it is staged:
   - Run `git diff --cached --name-only` when the files are in more than one
     folder, and split them by app folder.
   - Scan the staged changes for secrets with the configured scanner. Report
     where a credential-shaped value is and what kind, never the value. A real
     credential stops the commit: keep only the name in the code, and ask the
     person to put the value in an env file git ignores. A made-up value in a
     test is fine. Never paste such a value into the chat. A scanner knows the
     usual forms, not every one, so also read the diff yourself.
   - Write the message to a file outside the working tree and check it:

     ```bash
     MSG="$(git rev-parse --git-path COMMIT_MSG_DRAFT)"
     npx commitlint --edit "$MSG"    # or your repo's checker
     ```

     Fix every error and every style note. Read the other notes and decide.
4. Show the user the plan, files and message per commit, and every secret
   scan hit by place and kind (never the value) with your verdict, real or
   made up. Wait for a yes. A hit is never dismissed without the user seeing
   it.
5. Commit with `git commit -F "$(git rev-parse --git-path COMMIT_MSG_DRAFT)"`.
   If a hook rejects it, read what it printed, fix that, stage again and
   commit again. A hook that reformats the staged files is fine. A fix you
   make by hand, or one that touches another file, goes back to the user
   before the next commit. After two failed attempts, stop: show the hook
   output and what you tried, and wait.
6. Report: `git log --oneline origin/main..HEAD`, and what is still
   uncommitted.

## Changing a commit that exists

- Only local: `git commit --amend` or a rebase is fine.
- Already pushed: rewriting needs a force push. Only when the user says so,
  with `--force-with-lease`, and never on a branch someone else has pulled.
- Already on the default branch: it stays. Fix it with a new commit.

## Do not

- Commit local or generated files: `node_modules`, build output, `.env`, key
  files, service account JSON, editor folders.
- Put a refactor and a change in behaviour into one commit.
- Push. `mr-create` does that.
