# Reviewers

Fill this in for your team. `mr-create` reads it to turn a name the user gives
into a GitLab user id: the API takes ids for `reviewer_ids` and `assignee_id`,
not usernames.

**Who has to approve is not decided here.** GitLab works it out from the
project's approval rules and `.gitlab/CODEOWNERS` (if you use one). This file
only maps people to ids, and gives a hint on whom to pick.

## The team

| Role | Name | Username | Id |
| --- | --- | --- | ---: |
| Backend lead | `<name>` | `@<username>` | `<id>` |
| Frontend lead | `<name>` | `@<username>` | `<id>` |
| Mobile | `<name>` | `@<username>` | `<id>` |
| DevOps / code owner | `<name>` | `@<username>` | `<id>` |
| Second reviewer | `<name>` | `@<username>` | `<id>` |

Checked against the members of `spenzer` on `<date>`. Add anyone
`.gitlab/CODEOWNERS` names who is not in the table, or look them up with the
check below.

## Who usually reviews what

A hint when the user asks whom to pick. Approval rules still decide who must
approve.

| Path | Reviewer (role) |
| --- | --- |
| `apps/<backend-app>/` | Backend lead |
| `apps/<frontend-app>/` | Frontend lead |
| `apps/<mobile-app>/` | Mobile |
| CI files, `infra/` | DevOps / code owner |
| Anything | Second reviewer |

## Checking a username is current

When a group moves or people get new accounts, the old accounts often stay.
`glab api "users?username=<old-username>"` then returns a real user who is not
a member of your group, and setting them as a reviewer gives no error.

So "the username resolves" is not the test. Membership of the group is:

```bash
glab api "groups/spenzer/members/all?query=<username>"
```

An empty array means the account is not on this team, whatever
`/users?username=` says. Use the `id` it returns. An id stays the same when a
display name changes.

**Query the username, not the display name.** A display name has a space in
it, which has to be encoded (`First%20Last`) and can match more than one
person. A call that fails exits non-zero with GitLab's error: that is not an
empty array, so do not read it as "not on the team".
