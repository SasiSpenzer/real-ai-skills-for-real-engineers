# Code Sensei — run & verify playbook per app

What Code Sensei needs to **host locally** (Rule 8) and run tests for each app of your repo. This file is a template: fill in one entry per app folder, and delete the example entries you do not need. Map each changed file to an entry by its folder, longest prefix first.

For an app with no entry, read the app's own `CLAUDE.md` and its entry in the review guide (if the repo has one), and infer the run commands from its `package.json` / `composer.json` / `pyproject.toml` and from the CI pipeline file that actually runs for it.

---

## Holds for every app

- **Branch base:** `<default-branch>`. One branch and one merge request per change, also when it touches several apps; one commit per app.
- **Verify command:** `<verify-command> <app>` if your repo has a single check entry point (a `justfile`, `Makefile` or script); otherwise the lint, type-check and test commands of the app.
- **Local host (Rule 8):** `<run-command>` from the root, or the app's own command below. Note the URL and port of each app here.
- **Containers:** if a language runtime only runs in Docker, framework commands against the running stack go through `docker compose exec <service> ...`. Note here where the checks run if that is not the dev container.
- **Does a merge deploy?** If a merge to the default branch deploys to production with no dev or staging step, the local run is the last one before production. Code Sensei stops at a green, reviewed merge request either way.
- **Checks on the branch itself:** your repo's commit-message lint and secret scan, if it has them.
- **The local database:** if it is a copy of production data, never run a bulk migration against it; run only the migration the change adds, by path. Keep production records out of any evidence you post.

---

## Example entries

Replace these with your own apps. They show the level of detail that helps.

### Backend — PHP / Laravel (`apps/<api>`)
- **Local host:** `<run-command>` → `http://localhost:<port>`. JSON API only: verify by hitting endpoints (`/api/...`, a health route) or by running an artisan command in its container.
- **Test infra:** note which database the tests need (a real MySQL or Postgres, or sqlite), where it runs (host, port, schema), and anything else they need running (Redis, a queue). A test database must never be the one that holds a copy of production data.

### Legacy backend with no automated checks (`apps/<legacy-api>`)
- Nothing automated checks it: test the change by hand and write down how. Match the surrounding file's style; do not reformat wholesale. If its pipeline only builds and deploys, what is not run locally is not run anywhere.

### Backend — TypeScript service (`apps/<service>`)
- **Verify:** `<verify-command> <service>` (what its pipeline runs). **Local host:** its start command. If the live start path reaches production with real credentials, prefer the hermetic tests, and never count a test that writes to production as a check.

### Frontend — Vue / React (`apps/<frontend>`)
- **Local host:** its dev server → `http://localhost:<port>`; verify the changed screen or flow and capture a screenshot.
- **Conventions to respect:** note the framework, state library, styling, i18n rules and any app-level skills here.

### Mobile — Expo / React Native (`apps/<mobile>`)
- **Local host:** `npm start` (Expo). Note any build file that is not in git (for example a Firebase config) and must be supplied by a person.

### Python — Flask service or scheduler (`apps/<worker>`)
- **Local host:** its start command. If starting it also starts a scheduler that runs jobs against live URLs, ask for a yes just before the run; the Approval Gate is not that yes. Note which env setting points it at a dev environment instead of production.

### End-to-end tests (`e2e`)
- **Local run:** the command that runs the suite (in its container, if it has one) and the one that opens the report.

### Infrastructure (`infra/<iac>`)
- The plan runs in the pipeline; `terraform apply` (or its equivalent) is a manual job for maintainers. Code Sensei never applies.

---

## Not in this repo

List the related projects that keep their own repo, branch and merge request. An issue whose fix lives there is outside this playbook: say so at the Approval Gate.

## Local-verification evidence to capture (Rule 8)
- **Backend:** the endpoint response (HTTP status + JSON) or the command output that exercises the change.
- **Frontend:** a screenshot of the working screen or flow on the dev server.
- **Job/command:** the command run + its success output.
Put this evidence in the test report, which goes on the merge request and not into the repo (see "Final Deliverables" in the skill).
