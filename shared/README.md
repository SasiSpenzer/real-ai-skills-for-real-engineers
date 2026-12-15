# shared

Not a skill: the reference the GitLab skills share.

## gitlab-api.md

How every skill here talks to GitLab:

- **`glab` first**: install it, require version 1.113.0 or later, and log in with
  `glab auth login`. If `glab` is missing or not logged in, the skill stops and shows these
  steps. It never goes looking for a token in config files.
- **API calls go through `glab api`**, never `curl` with a pasted token.
- How to post a comment, reply in a thread, resolve a thread and set a review state.

Used by [`code-sensei`](../code-sensei/), [`mr-create`](../mr-create/),
[`mr-review`](../mr-review/), [`look-arround`](../look-arround/),
[`kalidasa`](../kalidasa/) and [`get-my-eod`](../get-my-eod/).

Keep this folder next to them when you install: the other skills link to
`.claude/skills/shared/gitlab-api.md`.

---

**Author:** Sasi Spenzer, built for real engineers who would rather ship than babysit tools.
