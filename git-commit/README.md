# git-commit

Makes commits that can land on `main` exactly as written.

## What it does

- **One commit per app** in a monorepo, each scoped to its own folder.
- A **Conventional Commits** message (`type(scope): subject`), lowercase, no full stop, at most
  100 characters, with a type from the team's list.
- A **secret scan** of the staged changes before committing.
- **No tool attribution** lines in the message.
- An issue line written as `Part of #123`, never `Closes`, so a commit can't close an issue
  before the work is finished.
- Safe ways to fix a commit that already exists.

With squash merges off, every commit reaches `main` exactly as
written. That is why it is strict.

## When to use it

"commit my work", "save this in git", "fix my commit message".

## Requirements

- Claude Code.
- Git.
- Optional: the repo's own message checker, if it has one (for example commitlint).

## Adapting it

Replace the scope list and the app folders with your repository's.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
