# GitLab API: posting, review state, traps

How to read from and write to GitLab. The skills that call GitLab send you here; what to
post, and when, stays in the skill that sent you. This
folder has no `SKILL.md`, so it is not a skill of its own.

- `$OUT` is a folder outside the repo, such as the session scratchpad or a temp folder,
  written as a drive path (`C:/...`) on Windows. Every body, query and response file goes
  there, so nothing lands in a commit by accident. A variable can be gone by the next
  command: the blocks below set `P` at the top, and `OUT` must be set the same way, in the
  command that uses it.
- `<path_with_namespace>` is the project of the merge request, for example
  `spenzer/<project>`. Take it from the merge request (`GET /projects/<id>` gives
  `path_with_namespace`) instead of assuming it: groups get moved and renamed.
  `P` below holds it url-encoded (`/` becomes `%2F`).
- **Post from the file you scanned.** Write each comment or reply to a file in `$OUT`, scan
  it with `text-check`, and send that same file. Do not scan one thing and post another.

## `glab` first

Every call to GitLab in these skills goes through
[`glab`](https://gitlab.com/gitlab-org/cli), `glab api` for the raw API. There is no `curl`
form. Before the first call, check it:

```bash
glab --version                        # 1.113.0 or later
glab auth status --hostname gitlab.com
```

Either fails (not found, too old, not logged in): stop and give the user these steps, then
wait. Do not fall back to another way of calling GitLab, and do not go looking for a token in
settings or config files.

1. Install `glab` 1.113.0 or later (the first release where `-F` sends a value that starts
   with `{` as a JSON object, which the line comments below need):
   Windows `winget install glab.glab`, macOS `brew install glab`, Linux the package or
   release binary named in the
   [install steps](https://gitlab.com/gitlab-org/cli#installation).
2. Log in once: `glab auth login --hostname gitlab.com`, with a personal access token with
   `api` scope (or the browser login it offers).
3. Check: `glab auth status --hostname gitlab.com`, or your repo's setup check, if it has one.

On a self-hosted GitLab, use its hostname instead of `gitlab.com` throughout.

A `GITLAB_TOKEN` in the environment overrides `glab`'s own login
([glab auth login](https://docs.gitlab.com/cli/auth/login/)). Leave it unset unless you mean
that token to be used.

How `glab api` reads its arguments (`glab api --help`): the endpoint is relative to
`/api/v4/`, and `graphql` is the GraphQL endpoint. `-f key=value` sends a string. `-F
key=value` sends `true`, `false`, `null` and whole numbers as JSON values, and reads the
value from a file when it starts with `@`. Any field makes the call a POST unless `-X` says
otherwise. A call that GitLab answers with an error status (4xx, 5xx) prints the error and
exits non-zero: that call did nothing. Add `-i` to see the status line and headers.

## A comment on a line

A comment on a line the merge request adds or changes. The body is read from the scanned
file, so it arrives unchanged, quotes, new lines and `suggestion` blocks included. `-F` sends a
value that starts with `{` as one JSON object (`glab api --help`, checked on glab 1.122.0):

```bash
P=projects/<path_with_namespace, url-encoded>
glab api $P/merge_requests/<iid>     # read diff_refs: base_sha, start_sha, head_sha
glab api $P/merge_requests/<iid>/discussions -X POST -F body=@"$OUT/comment.md" \
  -F 'position={"position_type":"text","base_sha":"<base_sha>","start_sha":"<start_sha>","head_sha":"<head_sha>","old_path":"<file>","new_path":"<file>","new_line":12}'
```

Check the answer: the note has `"type": "DiffNote"`.
- GitLab refused the position, so nothing was posted: put `file:line` on the first line of the
  file, scan it again, show the user the changed text, and after their yes post it as a
  normal comment:
  `glab api $P/merge_requests/<iid>/notes -X POST -F body=@"$OUT/comment.md"`, with `P` and
  `OUT` set in that command.
- It came out as a plain note: it is posted already. Do not post it again; say so.

Position rules: a line the merge request adds takes `new_line` only. An unchanged line takes
`new_line` and `old_line`. A removed line takes `old_line` only. A renamed file has a
different `old_path` and `new_path`.

## A reply inside a thread

```bash
P=projects/<path_with_namespace, url-encoded>
glab api "$P/merge_requests/<iid>/discussions?per_page=100"
glab api $P/merge_requests/<iid>/discussions/<discussion id>/notes -X POST -F body=@"$OUT/reply.md"
```

`-F body=@<file>` reads the value from the file.

## Resolve a thread, approve

```bash
P=projects/<path_with_namespace, url-encoded>
glab api $P/merge_requests/<iid>/discussions/<discussion id> -X PUT -F resolved=true
glab api $P/merge_requests/<iid>/approve -X POST -f sha=<head_sha>
```

- Resolve: only a thread the user opened, after the fix was checked in the code. The answer
  has `"resolved": true` on its notes.
- Approve with `sha=<head_sha>`, so it covers the code that was reviewed and nothing pushed
  later. GitLab refuses it when the head moved since.

A call that exits non-zero was not done: say so, and do not send the calls that depend on it
(a resolve after its reply, Request changes after its comments).

## Review state

They exist in GraphQL only, and each query goes in its own file named after what it does,
such as `$OUT/request-changes-<iid>.graphql`, so the permission prompt shows a write as a write.
Written inline, the quoting breaks and GitLab answers with a description of its schema instead
of doing it. The file holds the query text only, with plain quotes. `<path_with_namespace>`
is not url-encoded here.

```graphql
mutation { mergeRequestRequestChanges(input: {projectPath: "<path_with_namespace>", iid: "<iid>"}) { errors mergeRequest { iid reviewers { nodes { username mergeRequestInteraction { reviewState } } } } } }
mutation { mergeRequestDestroyRequestedChanges(input: {projectPath: "<path_with_namespace>", iid: "<iid>"}) { errors mergeRequest { detailedMergeStatus } } }
mutation { mergeRequestReviewerRereview(input: {projectPath: "<path_with_namespace>", iid: "<iid>", userId: "gid://gitlab/User/<id>"}) { errors } }
```

```bash
glab api graphql -F query=@"$OUT/request-changes-<iid>.graphql"
```

- Request changes: the first one. It worked when `errors` is empty and your own
  `reviewState` in the answer is `REQUESTED_CHANGES`. The merge status is no test: a draft or
  a failed pipeline can show there first. The second one takes it back.
- Ask for a new review: the third one, once per reviewer. Their ids come from
  `glab api $P/merge_requests/<iid>/reviewers`.
- A GraphQL answer can carry an `errors` list with exit code 0: read it every time.

## Traps

- A long dash (`—`) in a merge request title is answered with `400 Bad Request`. Use a
  hyphen. The description may have one.
- A description, a comment or a reply goes in from a file (`-F description=@<file>`), never
  inline: quotes, new lines and backticks arrive unchanged that way.
- On Windows write file paths as drive paths (`C:/...`), not the Git Bash form (`/c/...`).
- `-F` turns an inline `true`, `false`, `null` or number into a JSON value. A title that is
  only `123` or `true` goes in with `-f`, which always sends a string. A value read from a file
  (`-F body=@file`) always stays a string.
