# Review lens per app: fill in for your repo

> Every app breaks in its own way. Write those ways down once, so no review
> has to rediscover them. — Sasi Spenzer

The `mr-review` skill reads this file to apply the conventions of the app a
changed file belongs to. Section 4 of the skill ("The usual traps") holds the
rules for every merge request; this file adds the detail per folder.

This is a template. Replace the example entries below with one entry per
folder of your repo. Keep each entry short: what a reviewer gets wrong without
being told.

**Map every changed file to an entry by its path**, longest prefix first
(`apps/api/...` is the API, `apps/internal/tools/...` is tools, not
`apps/internal`). One merge request can touch several apps: each file gets the
lens of its own folder, and the findings say which app they are about.

## What an entry holds

```markdown
### `apps/<app>`: <stack and version>

<One line: what the app is, and where its own CLAUDE.md or conventions file is.>
**CI:** what the pipeline checks (tests, lint, types), or "no checks in CI:
build and deploy only".
**Conventions:** the rules a reviewer checks one by one.
**Review focus:** the bugs this app tends to have, and where it does its
tenant or permission check, so the security pass knows what a missing one
looks like.
**Verify:** the command to run, and from which folder. Name any command that
must never be run as a check (one that writes to production, for example).
```

## Applies to every merge request

Fill in what holds across the repo. Typical lines:

- **A change the author did not run locally** is `should fix`, not a `nit`,
  when a merge deploys with no stage step after it.
- **Only the pipelines of the touched apps run.** List the apps whose pipeline
  has no checks at all. For those the review, and what the reviewer runs
  locally, is the only gate.
- **Code owners**: which `CODEOWNERS` file GitLab actually reads (only one:
  `CODEOWNERS`, `docs/CODEOWNERS` or `.gitlab/CODEOWNERS`). Copies elsewhere do
  nothing.
- **CI files that do nothing**: in a monorepo with one root pipeline, a
  `.gitlab-ci.yml` inside an app folder is inert. A change there that is meant
  to change the pipeline belongs in the root pipeline.
- **Secrets**: a real key in an env template, a fixture or an exported API
  collection is a finding too.
- **Tenant scope, in every app.** Name where each app does its tenant check.

## Example entries

These show the kind of rule to write. They are not rules for your repo.

### `apps/api`: Laravel 11, PHP 8.2

REST API. Conventions in `apps/api/CLAUDE.md`: open it and check each point on
the changed files.
**CI:** Pint, PHPStan, Pest. Migrations run when the container starts, so a
migration runs in production on merge.
**Conventions:** controllers stay thin, logic in services; every new function
declares a return type; no raw SQL with request values; queries on tenant data
go through the tenant scope.
**Return types**, on every review that changes PHP here, reported as a count
also when it is zero:

1. List the functions the merge request adds or changes:

   ```bash
   git diff origin/<default>...origin/<branch> -U0 -- 'apps/api/*.php' \
     | grep -E '^\+' | grep -Ev '^\+\+\+' \
     | grep -Ei 'function[[:space:]]+[A-Za-z_][A-Za-z0-9_]*[[:space:]]*\('
   ```

   Run it from the root of the repo: from inside the app folder the pathspec
   matches nothing and the count reads 0 with no error.
2. Read each signature in the file before judging it. A signature often runs
   over several lines, and the line the search found then has no return type
   although the declaration is typed:
   `git show origin/<branch>:<path> | sed -n '<line>,<line+15>p'`.
3. A finding: a function that returns a value and declares no type; a type the
   body cannot keep (a path returns `null`, the type does not allow it).
4. Not a finding: constructors, `: void` or `: never`, test closures,
   `up()` and `down()` of a migration, an override of an untyped vendor method.

**Review focus:** new query logic without tests; a route that loads a record
by id without checking its tenant (`blocking`); a migration that locks a big
table or cannot run while the old code still serves.
**Verify:** `composer test` and `vendor/bin/phpstan` in the app's test
container, against a throwaway test database, never the shared one.

### `apps/legacy-api`: older framework, untyped

**CI:** no checks in CI, build and deploy only. Tests the author did not run
locally have not run anywhere.
**Conventions:** no formatter: match the surrounding file's style, do not
reformat wholesale. Do not ask for return types on one method in an untyped
codebase; report "not used here".
**Review focus:** regressions, unbound SQL, N+1 queries, models shared with
the newer API.
**Verify:** nothing automated. Ask how the author tested it.

### `apps/web`: Vue 3 or React, TypeScript

**CI:** lint, type-check, unit tests.
**Conventions:** new files in TypeScript; business logic out of components;
new translation keys in every locale file; shared UI in the component
library, not copied.
**Review focus:** reactivity or render loops; an auth refresh interceptor that
can deadlock; text from users or other systems rendered as HTML (`v-html`,
`dangerouslySetInnerHTML`); UI changes without screenshots; a permission check
only in the UI and not on the server.
**Verify:** `npm run lint && npm run type-check && npm test`.

### `apps/mobile`: React Native, TypeScript

**CI:** type-check and lint. Release builds are made by hand.
**Review focus:** builds already in the stores keep calling the API as it was,
so an API change must stay backward compatible; key files
(`google-services.json`, signing keys) stay out of git; release config has code
owners; API routes the app calls against what the backend serves.
**Verify:** `npm run typecheck && npm run lint`.

### `infra/`: Terraform

**CI:** `terraform plan` runs after merge, `apply` is a manual job.
**Review focus:** the blast radius of the change, hardcoded ARNs or secrets,
state and locking, least-privilege IAM, a resource that gets replaced rather
than updated.
**Verify:** `terraform fmt -check -recursive`, `trivy config . --severity HIGH,CRITICAL`.

### CI config (`.gitlab-ci.yml`, shared templates)

**Review focus:** the `rules:changes` paths of a trigger (a wrong path means an
app's pipeline does not run, or runs for everything); a deploy job that could
run outside the default branch; credentials reaching a job that does not need
them; a build that moves a tag production runs; a shared template change that
redeploys every app using it.

## Not in this repo

List the related projects that keep their own repo. A merge request there can
be read with the same steps, but none of the entries above applies: read that
repo's own `CLAUDE.md` and pipeline first. An archived or locked project
cannot take a merge: review it as a dry run and do not post to it.
