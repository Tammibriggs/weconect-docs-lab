# weConect: process log

A running record of how weConect's API documentation was built: what was done, why, the numbers, the problems, and who did what. Use it to recall the work accurately for the portfolio, posts, and interviews.

Entries are in date order, newest last. Every number names the file or command it comes from.

## Phases

Since 2026-10-30, each step after the launch adds one thing to the published docs and gets one post. The table replaced the six phases planned on 2026-10-22; the entry of 2026-10-30 explains why. Steps 7 to 10 changed order on 2026-11-29, and steps 8 to 12 on 2026-12-07; earlier entries use the old numbers.

| Step | What it covers | Status |
|---|---|---|
| Setup | Choose the project, combine the repos | Done 2026-10-22 |
| Testing and the spec | Test the API and write its spec; versions 0.1.0 to 0.2.1, unpublished | Done 2026-10-29 |
| 1. Launch | Docusaurus site with the overview and reference, published as version 1.0.0; a post about the project and the live docs | Done 2026-10-30. Live at https://we-conect-docs.netlify.app/ |
| 2. Spec linting in CI | `lint:spec`, and a check that the public spec was rebuilt, on every pull request; deploy previews | Merged 2026-10-31 (pull request #1). The failing test (pull request #2) behaved as planned, and a ruleset now requires the check on `main`. The post was drafted on 2026-11-01 |
| 3. Contract testing in CI | `test:capture`, `test:validate` and `test:coverage` on every pull request; a strict check for undocumented fields | Merged 2026-11-04 (pull request #3); the ruleset requires the check on `main`. The post was drafted on 2026-11-05 |
| 4. Quickstart | Its own page, curl only, tested with Doc Detective; against the local API; replaces the overview's "Try it locally" section | Merged 2026-11-21 (pull request #7). All checks passed on GitHub, including Quickstart test in 25 s, which the ruleset now requires. The post was drafted on 2026-11-21 |
| 5. How-to guides | "Find people and follow them" and "Show a feed with author names", in JavaScript, tested with Doc Detective, under a Guides heading in the sidebar | Built 2026-11-22 on the `guides` branch: both guides, their tests in the renamed **Docs test** job, and the Guides heading. Split into steps 2026-11-23. Merged 2026-11-27 (pull request #8). The post is published |
| 6. Style guide and Vale | Prose linting on every pull request | Started 2026-12-03: the plan, a Vale baseline of 180 alerts with the unchanged Google package, the 43 existing writing rules collected, a reading list for the 14 decisions, and 12 of the rules sorted between the style guide and `CLAUDE.md`. On 2026-12-04, all 14 decisions made, and `STYLE_GUIDE.md` drafted by Claude Code, reviewed and approved by me, with `CLAUDE.md` pointing to it, and Vale set up to check part of it: 185 alerts, 64 of them errors (`npm run lint:prose`). The docs fixed: `npm run lint:prose` passes, with 16 suggestions left. The CI job added to `.github/workflows/spec.yml` and tested locally. Merged 2026-12-05 (pull request #12), with all four checks passing; the ruleset now requires Lint the prose. The post was drafted on 2026-12-05 and is published |
| 7. AI readers | A fixed set of developer tasks that AI agents do from the docs, scored before and after fixes such as `llms.txt` and Markdown versions of pages | Not started |
| 8. Docs updates with AI | Find the docs each pull request affects and draft the updates with AI, trying different tools and approaches, AutoDoc among them. I review every draft. Tried first on deliberate API changes on a branch, then on every change to the API in steps 9, 11 and 12 | Not started |
| 9. Sandbox | Deploy the API (Render, MongoDB Atlas) with sample data; turn "Send API Request" back on; move the quickstart to the sandbox. First: password hashing, `NODE_ENV=production`, security updates to dependencies. The `likes` fix shipped in 1.0.1 on 2026-12-29 | Not started |
| 10. Tutorial | For example, a command-line feed reader | Not started |
| 11. Version 1.1.0 | Opt-in pagination and an `after` filter on the timeline and a user's posts; deprecating like; "Added in 1.1" and "Deprecated in 1.1" notes | Not started |
| 12. Version 2.0.0 | Findings 8, 27 and 28, the timeline in date order, a default page size, removing like from the public API and making Get a single post public, upgrading Express and Mongoose; versioned docs, a migration guide, deprecating v1, `oasdiff` | Not started |
| 13. Developer experience | Code samples in more languages, SDKs, search, analytics, feedback; AsyncAPI for messaging; a docs MCP server | Not started |
| Side project: frontend redesign | Design system, app shell, every page rebuilt; sessions, accessibility and performance fixes in `web/` | Done 2026-10-25, committed 2026-10-26; not yet reviewed by me |

## Key numbers

| Number | Source |
|---|---|
| 15 of 26 endpoints in the full spec, 10 of them public | `openapi/weconect-v1.yaml`, `openapi/weconect-public.yaml` |
| 189 test cases; 188 returned the predicted status, 1 confirmed a crash | `tests/captures/v1/report.md` |
| 170 captured responses match the spec; 3 deliberately broken captures were rejected | `npm run test:validate`; entry of 2026-10-22 |
| 58 of 58 documented responses and 221 of 221 documented fields appear in a capture (before the coverage cases: 39 of 55 responses; 42 fields missing) | `npm run test:coverage` |
| 29 findings, 6 of them fixed: 3 in 0.2, 1 in 0.2.1, 1 on 2026-11-20 in an undocumented endpoint, 1 in 1.0.1 | `TESTING.md` |
| 17 pages on the docs site: the overview, the quickstart, 2 guides, 3 tag pages, and 10 endpoint pages | `cd docs && npm run build` |
| Docs test: 30 of 30 steps pass on 3 pages, 13 of them from the pages' code blocks and 17 hidden steps that start the API, read the key and check the output (`npm run test:docs`, 2026-12-08). The quickstart's steps caught 2 deliberate breaks and missed 1, which led to the `${NAME}` rule; the guides' caught 3 of 3 | `npm run test:docs` (called `test:quickstart` until 2026-11-22); entries of 2026-11-20, "The quickstart page", 2026-11-22, "The two how-to guides", and 2026-11-23, "The guides in steps" |
| 0 of 170 real responses have a field the spec doesn't list | `npm run test:validate`, which checks this since 2026-11-01. Before that, a one-off scan in scratch; entry of 2026-10-30, "What `test:validate` and `test:coverage` each catch" |
| Contract job, as narrowed, simulated in a fresh clone: an unchanged run passed, 4 of 4 contract breaks failed it, and the API not starting failed it (before narrowing: 4 of 4 unchanged runs passed, 4 of 4 changes to the API failed it) | Entries of 2026-11-03 and 2026-11-01 |
| CI, simulated in a fresh clone: 5 of 5 bad commits failed and 3 of 3 good commits passed; Netlify's `ignore` command was right in 8 of 8 cases | Entry of 2026-10-30, "Spec linting in CI" |
| CI on GitHub: Lint the spec failed on the planted error in `8573827`, and Netlify canceled the preview for the log-only commit `86b4bb5` | Entry of 2026-11-01 |
| Contract tests on GitHub: passed on pull request #3 and on `main`, in 78 s and 75 s on Ubuntu 24.04 | GitHub Actions runs `41783161168` and `41787813085`; entry of 2026-11-04 |
| Schemathesis, by hand: 757 generated test cases found 1 response the spec didn't document; the other failures were known findings | Entry of 2026-11-04, "Schemathesis, run by hand" |
| Vale baseline, before the style guide: 180 alerts on 3 pages, the full spec, the README and the changelog (57 errors, all spelling; 12 warnings; 111 suggestions). The Google package's own rules raised no errors | Entry of 2026-12-03 |
| Vale with the style guide's setup, on the same files: 185 alerts (64 errors, all from weConect's rules or field names without code font; 10 warnings; 111 suggestions) | `npm run lint:prose`; entry of 2026-12-04, "Vale set up to match the style guide" |
| Vale after fixing the docs, on the same files: 16 suggestions, 0 errors, 0 warnings | `npm run lint:prose`; entry of 2026-12-05, "The spec fixed, and the docs pass Vale" |
| Characters that fit on one line of a guide's code block: 68 in a 1,280 px window, 75 at 1,366, 81 at 1,440, 96 at 1,920 (Mac and Linux fonts) | One-off measurement in headless Chrome on the built site; entry of 2026-12-04, later |
| Backend history kept (2 commits); the frontend's 9 commits squashed into 1 | `git log`; entry of 2026-10-26 |
| Frontend audit: 0 axe failures, 0 overflowing pages, 0 focus stops without focus (before: 3, 14, 8) | `web/redesign/{before,after}/audit-summary.json` |
| First JavaScript download 217 kB → 136 kB gzipped | `npm run build` in an isolated copy of `web/`, before and after |
| 5 more API problems found by reading the code while redesigning | `TESTING.md`, "Found by reading the code" |
| API keys page: 32 of 32 browser checks against the real API | `web/redesign/tools/check-api-keys.mjs` |

## What I found myself

Problems I found by using the app, testing in Postman, or reading the docs next to real responses. Claude Code explained the causes and made most of the changes; each log entry's "Who did what" has the details.

| Date | What I found | How | Outcome |
|---|---|---|---|
| 2026-10-25 | The redesigned app looked heavy, and the header covered focus rings | Using the app | Fixed in `web/` |
| 2026-10-27 | `updatedAt` in the schema of get the current user and get a user, which never return it | Postman | Docs fixed in 0.2.1 (finding 16) |
| 2026-10-27 | `500` with a stack trace for a value that isn't a key (`Bearer 2434143`) | Postman | API fixed in 0.2.1 (finding 7) |
| 2026-10-28 | List a user's posts returns `200` and an empty list for an ID that isn't a user | Postman | Finding 27, planned for 2.0.0 |
| 2026-10-28 | Like returns `500` for a deleted post | Postman | Already finding 8 |
| 2026-10-28 | The read endpoints showed the `'write'` scope message | My question about scope errors on get the current user; Claude Code then found the example | Docs fixed |
| 2026-10-28 | `expired` in the `401` schema, which never returns it | Reading the docs next to a response | Docs fixed |
| 2026-10-28 | `bio` documented but missing from responses | Reading the docs next to a response | Explained, with cases that save a profile |
| 2026-10-28 | Get a user's `404` didn't say it applies only to valid IDs | Reading the docs | My rewording, moved into the full spec |
| 2026-10-28 | Create a post's description told readers they could set `likes` | Reading the docs | Sentence removed; finding 3 stays open |
| 2026-10-29 | An undocumented `400` for a body that isn't valid JSON | Postman | Documented on 6 more endpoints, with cases |
| 2026-10-29 | "Possibly none" on list a user's posts was vague | Reading the docs | 4 descriptions rewritten |
| 2026-10-29 | Delete a post returned `500 {}` for `{{bobPostId}`, a variable missing a brace | Postman | Finding 28, planned for 2.0.0 |
| 2026-10-30 | Claude Code said `test:validate` checks that everything returned is documented, yet an undocumented field passes it | My question | Claim and code comment corrected; strict check planned for step 3 |
| 2026-12-11 | An Authentication section at the end of the overview that isn't in the spec's `info` | Reading the docs | The plugin's generated section, which repeated the overview's own and had the same id; removed |

## Log

### 2026-10-22: Choosing the project and combining the repos

**Goal:** a project where every part of API documentation can be practised, including the parts Maritime can't support.

**Decisions**

| Decision | Why | Alternatives considered |
|---|---|---|
| Use weConect, my own app, instead of Maritime | Maritime is closed source: no code to read, no way to make breaking changes, and live tests cost credit on a real account. Maritime stays as the "documenting someone else's API" project. | A new toy API (too clean to produce realistic findings) |
| One repo: `api/`, `web/`, `openapi/`, `tests/` (and `docs/` later) | One pull request can change code, spec, and docs together; a PR agent sees both; one CI pipeline; one version tag | Separate repos, common when a docs team owns the docs, but docs drift from the code |
| Import with `git subtree` | Keeps the history of both repos (11 commits) *(changed 2026-10-26: the frontend's history is now squashed into one commit; see that day's entry)* | Copying the files, which loses history |
| Document 15 of the 23 endpoints first | Covers the core story (accounts, follows, posts, timeline) at a manageable size | All 23; messaging and its Socket.io events wait for AsyncAPI |
| Spec approach: v1 as it behaves, v2 spec-first, later code-first with an OpenAPI Overlay *(changed 2026-10-25: see that day's change of plan)* | Matches the three situations writers meet at work | Code-first only |
| Docs platform: Docusaurus, plus a day on Mintlify | Docusaurus makes me build the pipeline, which is the learning; Mintlify shows what a hosted tool automates | Mintlify only |
| Hosting, for phase 2: Render free tier and MongoDB Atlas free cluster; keep WebSockets | Render's free tier supports WebSockets; switching to polling wouldn't stop the server sleeping, and would remove the AsyncAPI scenario | Fly.io (no free tier for new users), Railway (monthly credit only) |

**Problems**

- The frontend and backend folders pointed to the same GitHub repo. They were two branches of it (`main` and `weconect-rest-api`), not a conflict.
- Both folders had uncommitted changes (a login error log and regenerated lockfiles). They were carried over as one labelled commit.

**Who did what**

- **Me:** chose weConect, set the size (10 to 15 endpoints), chose one repo, and asked for the plan to cover the whole docs pipeline.
- **Claude Code:** checked weConect against the criteria, proposed the repo layout and plan, and imported both repos.

### 2026-10-22: Testing the v1 API and drafting its spec

**Goal:** document v1 exactly as it behaves, with evidence for every status code and example.

**How the testing works**

- **Cases as data** (`tests/cases.mjs`): 75 requests in order, each with the status I expected from reading the code.
- **A runner** (`tests/capture.mjs`): starts MongoDB in memory with random secrets, starts the API as a separate process, sends each case, and saves the request and response to `tests/captures/v1/`. It forges expired and wrongly signed tokens, because it knows the secret it created, and it detects and restarts a crashed server.
- **A validator** (`tests/validate.mjs`): checks each captured status and body against the spec with Ajv.
- These are **integration tests**: real HTTP, a real server, a real (in-memory) database, nothing faked. They're **characterization tests** (record what happens) plus **contract tests** (compare with the spec), not unit tests.

**Decisions**

| Decision | Why |
|---|---|
| OpenAPI 3.1, not 3.0.3 as in Maritime | Its schemas are standard JSON Schema, so Ajv validates them directly |
| Test on the old dependencies (Mongoose 5) | So v1 documents what runs today; the captures then check the upgrade |
| Start the API as a separate process, not import it into the tests | `index.js` connects and starts listening as soon as it's loaded, so importing it would need a refactor; a separate process also tests exactly what runs |
| Commit the captures | They're the evidence for the spec, and safe: random secrets, with tokens and passwords redacted |
| One path, `/api/posts/{id}`, for GET (a user ID) and DELETE (a post ID) | OpenAPI treats `/{userId}` and `/{postId}` at the same position as the same path; documented as a v1 design flaw |
| No tool-specific anchor links in descriptions | Maritime's Scalar-style links broke; plain operation names work in any tool |
| `.mjs` for the test scripts | Lets them use `import` while `api/` keeps CommonJS |

**Results**

- 75 cases: 74 returned the predicted status; 1 confirmed that unliking a post crashes the server.
- All 72 captured API responses match the spec. Redocly reports the spec valid, with 2 expected warnings (no license; a `localhost` server).
- 23 findings, recorded in `TESTING.md`. The most serious: search returns every user's encrypted password; unliking crashes the server; likes can be made on behalf of anyone; creating a post stores the whole body; malformed tokens and unknown IDs return `500`.

**Problems and corrections**

- The MongoDB download (about 54 MB) was slow and timed out twice, so it ran once in the background. It's now cached.
- The API's MongoDB driver (3.7) predates current MongoDB releases, so the tests pin MongoDB 6.0.19, the oldest release built for Ubuntu 22.04.
- The validator passed everything on its first run. To make sure it really checks, it was fed 3 deliberately broken captures (a wrong type, an undocumented status, a missing field), and it rejected all 3.
- Two errors in `TESTING.md` were caught before committing: a wrong line number (66 instead of 67), and a claim that self-followers see their posts twice, which the test couldn't show because the test user had no posts. The claim was reworded as untested.

**Who did what**

- **Me:** chose the endpoint count and asked how the testing works.
- **Claude Code:** chose the 15 endpoints, wrote the cases, runner, and validator, ran the tests, drafted the spec, and wrote `TESTING.md` and the README.
- **Not done yet by me:** running the tests myself, the exercises below, and reviewing the spec and findings.

**What I learned**

- Testing types: unit, integration, characterization, contract, and fuzzing from the spec. These tests are integration tests that do characterization and contract testing.
- Companies use the same ingredients (a test database, contract checks), but usually with a test framework and assertions (Jest, Vitest, or `node:test` with supertest), run on every pull request. That's the target for v2.
- Writers at companies usually test the docs rather than the API: they run code samples (for example with Doc Detective), Postman collections, and link checks.
- `npm start` in `web/` fails in a fresh clone because `node_modules` isn't in Git, `.env.local` is gitignored, and the frontend needs the API running.

**Exercises**

1. Run `npm run test:capture` and read the new `report.md` and a few captures.
2. Add a case, for example a search for `a.c`, and run again.
3. Change login's `'400'` to `'401'` in the spec, run `npm run test:validate`, watch it fail, then undo it.
4. Remove `noRestart: true` from `after_unlike` and compare the results.

### 2026-10-23: How the test cases depend on each other

**What I learned**

- 53 of the 75 cases use a value saved by an earlier case, mostly the tokens and IDs from `login_alice`, `login_bob`, and `login_carol`. Many also rely on data earlier cases created, such as a follow or a like. So the cases only work as one run, in order, on a fresh database. Test frameworks usually make each test set up its own data instead, for example with `beforeEach`, so tests can run alone; that's the plan for v2.
- 33 cases test error paths (4xx, 5xx, and the crash) and 13 more test edge behaviour that returns a success status, such as liking on behalf of another user. Gaps include special characters in search, Unicode, exact length limits, empty strings, wrong methods, and form-encoded bodies.
- `TESTING.md` finding 18 says the username and bio limits aren't enforced, but only the post limit was tested. The username and bio part comes from reading the code.
- The script covers the cases, so Postman isn't needed for coverage. It's still useful to spot-check results by hand, to learn the API, and later as a Postman collection for readers. Postman's collection variables do the same job as the `save` field.

### 2026-10-24: Edge cases and a local dev server

**Goal:** close the edge-case gaps found on 2026-10-23, and make it safe to try the API by hand, in Postman or the frontend.

**What was done**

- **19 edge cases** added to `tests/cases.mjs`: special characters in search, Unicode, exact length limits, empty strings, username case, a form-encoded body, a wrong method, and empty lists. They run after the main flow, so the users they add don't change earlier results.
- **`npm run dev`** (`scripts/dev.mjs`): runs the API with an in-memory database and sample data (alice and bob, a post each, alice follows bob), prints alice's token for Postman, and restarts the API after a crash with the data kept.
- **`scripts/api-server.mjs`**: the code that starts the API, now shared by the tests and `npm run dev`, so both run the API the same way.

**Decisions**

| Decision | Why |
|---|---|
| Create the sample data through the API, not straight into the database | Uses the API the way a client would, and needs no database code |
| Restart the API automatically in `npm run dev` | Unliking a post crashes it (finding 6), which would otherwise stop a Postman session |
| Refresh all committed captures, then update the spec's example IDs and timestamps to the new values | Keeps every example identical to a committed capture; 11 values in the spec were mapped, all found in the new captures |
| Re-run the old 75 cases before adding new ones | Checks the refactor changed nothing: the results matched the committed report case for case |

**Results**

- All 19 new cases returned the predicted status. 94 cases in total; 90 captured responses match the spec, and 4 are skipped (no response, a preflight, an unknown route, an unsupported method).
- 3 new findings: look-alike accounts that differ only in case (`alice` and `Alice`), a non-JSON body silently ignored, and `404` for an unsupported method.
- Edge cases that behave correctly: special characters in search, Unicode, the 5-character password minimum, empty usernames and passwords rejected, and empty lists.
- **Correction:** `TESTING.md` finding 18 stated that the username and bio limits weren't enforced without testing them. Usernames are now tested (2 and 30 characters are accepted); bio stays labelled as untested, because only an out-of-scope endpoint sets it.
- The spec now says usernames are case-sensitive, bodies must be JSON, special characters in search match only themselves, and unknown methods return `404`.

**Problems**

- A `pkill` command matched its own shell and ended it early while testing `npm run dev`. Stopping the server by process ID worked, and a separate test confirmed Ctrl+C stops the API and MongoDB and exits with code 0.

**Who did what**

- **Me:** asked for the gap cases and `npm run dev`, and asked how technical writers test APIs.
- **Claude Code:** wrote and ran the cases, the dev server, and the shared module; refreshed the captures; and updated the spec, `TESTING.md`, the README, and `CLAUDE.md`.

**What I learned: how technical writers test APIs**

- Most writers don't write API test suites; engineers and QA own those. Writers test the docs: they run every request and code sample before publishing, usually with curl or Postman against a sandbox.
- The code writers write is usually light: Postman test scripts (`pm.test`, run in CI with Newman), small scripts that run code samples, or a doc-testing tool such as Doc Detective.
- Writers read engineers' tests to learn edge cases and error codes. Spec linting and contract testing in CI are usually set up by API platform or docs engineering teams.
- More code is expected in docs engineer and developer experience roles. My hiring research found a programming language named in 53% of postings and docs-as-code in 80%.
- The weConect test setup is closer to docs engineering than to a typical writer's testing. The skill every writer role expects is verifying each example yourself and being able to read and change test code.

### 2026-10-24: How API docs workflows work at companies

**What I learned**

- When documenting an existing API, engineers build it and its tests, writers learn the behaviour (Postman or curl, plus the code and tests) and write the spec, and CI lints the spec and checks responses against it on every pull request.
- A linter such as Redocly is configured with rules, not built. It checks the spec's structure and conventions, never behaviour, because it doesn't call the API. Behaviour needs contract tests.
- Drift is most often caught by the engineers' own tests validating responses against the spec (for example `jest-openapi` or `express-openapi-validator`). A Postman collection run with Newman in CI is another way.
- When the spec is generated from code, engineers own the structure, and writers improve descriptions through pull requests to the annotations or an OpenAPI Overlay. Behaviour, such as which errors are returned, can still drift, so contract tests are still needed.
- When the spec is written first, writers join the design review before any code exists; a mock server (Prism) lets frontend work and draft docs start early; then CI validates the implementation against the spec.
- Pull requests rerun the tests automatically, but a failure blocks the merge only if branch protection makes the check required. Breaking-change checks such as `oasdiff` often need an approval rather than failing outright.
- For weConect, `tests/validate.mjs` already exits with code 1 on any failure, so it can become a required check in phase 2.

### 2026-10-24: Validation libraries

- `tests/validate.mjs` uses Ajv directly, not express-openapi-validator or jest-openapi. express-openapi-validator runs inside the API and would change v1's behaviour, so it belongs in v2. jest-openapi needs Jest tests, and weConect's tests save captures to disk instead.
- Gap in `tests/validate.mjs`: it checks responses only (status, content type, and body), not captured requests, query parameters, or headers.

### 2026-10-24: What express-openapi-validator does with an incomplete spec

**How I found out:** Claude Code ran a small experiment outside the repo: an app that behaves like v1, a spec that documents only part of it, and the same 10 requests under 4 configurations (express-openapi-validator 5.6.2).

**What I learned**

- Request validation is on by default and runs before the handler. It replaced v1 behaviour: register without a username got `400` instead of `401`, a 3-character password was rejected, `Token abc` was rejected (`Bearer` required), an unknown query parameter got `400`, a path not in the spec got `404`, and a method not in the spec got `405`.
- Response validation is off by default. When on, an undocumented status (`409`) and a body of the wrong type both became `500`. With `onError`, the real response passed through and the mismatch was logged.
- So with strict response validation, every status an endpoint returns must be documented. `ignoreUndocumented` only skips paths that aren't in the spec.
- Safe adoption on an existing API: log-only first, strict in tests and CI, treat request validation as a breaking change, and document the validator's own errors.
- This is why v1 uses offline validation of captures, and why the validator belongs in v2, where its `400`s also fix finding 9.

### 2026-10-24: jest-openapi doesn't fit

- jest-openapi's last release is 0.14.2 (May 2022), its repository's last commit was in March 2023, and an open issue from December 2025 asks for OpenAPI 3.1 support. weConect's spec is 3.1, so it's not an option (`npm view jest-openapi`; GitHub issue openapi-library/OpenAPIValidators#305).
- For v2, the same check can come from express-openapi-validator with `validateResponses: true` in the test environment: any test that triggers an undocumented response fails. It loaded the 3.1 spec in the 2026-10-24 experiment.

### 2026-10-25: Authentication options, as input for v2

**What I learned**

- Register and login with a returned token is standard for an app's own backend, which is what weConect's API is. API keys are for developers and scripts calling an API directly (for example Maritime's `mk_` keys); OAuth 2.0 is for third-party apps acting for a user.
- Public APIs don't let third-party apps log in with a user's password; current OAuth security guidance deprecates the password grant.
- v1's 2-day token can't be revoked: it's a JWT checked only by its signature, and there's no refresh token or logout (`api/routes/auth.js`, `expiresIn: '2d'`). A common setup is a 15-to-60-minute access token, a longer-lived refresh token that can be revoked, and a logout endpoint.

**Proposed for the v2 design (not decided)**

- Keep login, with short-lived access tokens, refresh tokens, and logout.
- Add personal API keys: create, list, and revoke, with scopes such as `posts:read` and `posts:write`.
- Write an Authentication guide that covers both methods. OAuth stays out of scope unless I want an OAuth guide.

### 2026-10-25: A command for the app with the real database, and internal endpoints

**What was done**

- **`npm run start:real`** (`scripts/start.mjs`): starts the API (nodemon, port 8800) and the frontend (port 3000) together with my own settings, `api/.env` and `web/.env.local`, so it uses my real database. It checks first that both files exist, dependencies are installed, and both ports are free. It restarts the API after a crash, and Ctrl+C stops both.
- Installed `web/`'s dependencies. `npm ci` failed: `@material-ui/icons` v4 expects React 16 or 17, the app uses React 18, and nothing in `web/src` imports it. Newer npm versions refuse such peer conflicts; `npm ci --legacy-peer-deps` works, and the README and the command's hint say so.

**How it was tested without the real database**

- Claude Code ran it with all 4 settings the API reads (`MONGO_URL`, `JWT_SECT`, `PASS_ENC_SECT`, `ALLOWED_HOST`) set to a throwaway in-memory MongoDB. dotenv never overrides a setting that's already set, so no value from `api/.env` was applied, and `api/.env` was never opened.
- Proof: a user registered through the API appeared in the throwaway database. The frontend compiled and returned `200`; CORS allowed `http://localhost:3000`; after the unlike crash the API restarted; Ctrl+C exited with code 0 and left no processes running.

**Decisions**

| Decision | Why |
|---|---|
| Name it `start:real`, not `start` | So nobody runs the real database by accident; `npm run dev` stays the safe default |
| A small Node script, not the `concurrently` package | It also checks the setup before starting; `concurrently` is the common tool for just running two commands |
| `CLAUDE.md` says Claude Code must never run it without asking | It uses my real database and secrets |
| Install with `--legacy-peer-deps` instead of removing the unused package | Changes no files in `web/`; removing `@material-ui/icons` from `web/package.json` is the proper fix, still to decide |

**What I learned: internal endpoints**

- Companies usually keep one spec and mark internal operations, for example with `x-internal: true`, then publish a public version without them. Redocly's `remove-x-internal` decorator does this when bundling. The full spec goes to internal docs behind a login.
- Larger companies with many services often give each internal service its own spec in a service catalog, and keep the public API as a separate, curated spec.
- Maritime published its internal endpoints: its official spec has 228 paths, about 170 of them dashboard-internal, while its docs page says those are intentionally undocumented. Filtering when publishing would have kept them out.
- Leaving an endpoint out of the docs doesn't secure it; internal endpoints still need authentication.

**Who did what**

- **Me:** asked for the command and about internal endpoints.
- **Claude Code:** wrote and tested the command, installed `web/`'s dependencies, and updated the README and `CLAUDE.md`.

### 2026-10-25: Change of plan: no more work on how specs are created

**Decision:** I won't explore other ways of creating the spec for now, neither writing v2 spec-first nor generating it from code with an OpenAPI Overlay. I have the spec, so I'm moving on to the next phases.

- The v1 spec stays the base. Later changes to the API and the spec are made together, by whatever method is quickest.
- Phase 3 still covers versioning, the changelog, deprecation, and a migration guide, since those need API changes, not a particular way of writing the spec.
- What I learned about the three workflows (2026-10-24) stays in this log for interviews.

### 2026-10-25: Auditing and redesigning the frontend

**What was done**

- **An audit of every page.** Claude Code read all 55 source files in `web/`, then screenshotted an isolated copy at 390, 700, 900 and 1440px. It found, among other things:
  - One long word made pages 5,400px wide.
  - A refresh signed you out, and there was no way to sign out.
  - Three routes were blank on desktops.
  - Text-only posts couldn't be deleted.
- **A plan** with my choices: a new design system plus frontend-only UX fixes, and no API changes. The look evolves: brand blue `#1371EB` and Hanken Grotesk stay.
- **The rebuild, in 7 phases**, each checked before it was copied into `web/`:
  1. tokens and base styles
  2. components, sessions and the sign-in pages
  3. the router and app shell
  4. the feed, posts and composer
  5. profiles, people and search
  6. messages
  7. lazy loading, StrictMode, cleanup and unit tests
- **Five API problems** found along the way, added to `TESTING.md` under "Found by reading the code". The worst: you can only ever have one conversation.

**How it was tested without the real database**

- **An isolated copy.** All the work ran in a copy of `web/` with no `.env` files, on port 3100. `npm run start:real` was running on 3000 and 8800 with my real database, and its dev server reloads every saved file. Claude Code never used those ports and never opened `web/.env.local`.
- **A mock API** (`web/redesign/tools/mock-api.mjs`) serves `tests/captures/v1` and copies the API's quirks.
- **Image storage was faked** in the browser, and the test browser blocked Firebase's hosts, so no real files were touched.
- **Headless Chrome scripts** in `web/redesign/tools/` checked every phase. The last run passed 117 of 117 checks across sign-in, shell, posts, people and messages, and 32 of 32 unit tests.

**Numbers** (before → after, from `web/redesign/{before,after}/audit-summary.json` and `npm run build`)

| Measure | Before | After |
|---|---|---|
| Pages wider than the screen (7 widths) | 14 | 0 |
| axe WCAG 2.1 AA rules failed | 3 (54 elements) | 0 |
| Focus stops with no visible focus | 8 of 17 | 0 of 19 |
| Page checks with no `h1`, `main` or nav | 42 of 42 | 0 of 70 |
| API calls from sign-in to Home | 16 | 6 |
| JavaScript downloaded first (gzipped) | 217 kB | 136 kB |
| Files in `web/public/assets` | 28 (6.4 MB) | 0 |

**Decisions**

| Decision | Why |
|---|---|
| Build in an isolated copy, then copy each verified phase into `web/` | `start:real` hot-reloads `web/src` against my real database and Firebase |
| Keep the token in `localStorage`, check `exp` before use | A refresh shouldn't sign you out. HttpOnly cookies would need API changes |
| Sign out only on 401, or on a 403 that says the token is invalid or expired | The API also uses 403 for conflicts, such as following someone twice |
| Native `<dialog>` for dialogs | The browser handles focus, Escape and inertness; it replaced two dialog systems (a custom one and Mantine) |
| A Post page instead of a composer dialog | Simpler, works on phones, and leaves only two dialogs |
| Render posts from the list response; update likes optimistically | No per-post requests, and no refetch races the API while it restarts after an unlike |
| Show the one-conversation limit instead of working around it | The fix belongs in the API (v2); the app shouldn't post into the wrong thread |
| Keep `package.json` as it was | I chose not to clean up dependencies. Mantine, axios, moment, `react-moment` and `@material-ui/icons` are now unused |

**Problems along the way**

- **The scratchpad was wiped.** A session restart lost the test tools and the Phase 3 work in progress. The tools now live in `web/redesign/tools/`, and Phase 3 was redone.
- **A slow font host blocked the page.** Google Fonts took about 6 seconds per request, and the stylesheet blocked the first paint. It now loads without blocking.
- **StrictMode caught a focus bug.** A "skip the first render" check moved focus to the page heading on first load, past the skip link. It now compares paths instead.
- **A failed save erased what you typed.** RTK Query refreshes caches even after a failed request, so a failed profile save reset the dialog. The save now refreshes caches only when it succeeds.

**Who did what**

- **Me:** asked for the review, chose the scope and the visual direction, approved the plan, and approved running an isolated copy for screenshots.
- **Claude Code:** did the audit, built the mock API and the test tools, rebuilt the frontend, checked each phase, and wrote `web/README.md`, `web/redesign/README.md`, the `TESTING.md` additions and this entry.
- **Not done yet:** I haven't reviewed or tried the new frontend myself, and nothing is committed.

### 2026-10-25: A lighter look, and focus rings the header covered

**What was done**

- **A clipped focus ring.** I noticed that when the feed composer, the Search field or the Messages search had focus, the top of its outline was hidden. The cause: the sticky page header has a background and sits above the content, so it painted over the 2px outline drawn *outside* each field. Fields now draw their focus ring inside their border (`outline-offset: -2px`), the composer uses an inset ring, and the header has a little space under it. A new check, `web/redesign/tools/check-focus-clip.mjs`, focuses each field and fails if the header overlaps its ring.
- **A lighter, friendlier look.** I said the site felt heavy. Claude Code kept the brand blue and font and changed:
  - a lighter page background (`#f7f8fa`) and softer borders and shadows
  - rounder corners, pill-shaped buttons and tabs
  - semibold (600) headings instead of bold
  - a lighter nav: no bold labels, and a soft pill for the active page
  - a light blue "tonal" Follow button in lists; the solid blue stays for the main action on a profile
  - pastel gradient covers on profiles without a cover photo
  - more space between posts
  - a greeting on Home ("Good evening, alice") and a friendlier prompt ("What's on your mind, alice?")
  - a light sign-in panel with a small, decorative preview of a post and a chat, in place of the solid blue panel

**How it was checked:** in the isolated copy against the mock API, as before. Every check passed: focus rings 4 of 4, session 23, shell 12, posts 27, people 30, messages 25, and 35 of 35 unit tests. The audit numbers didn't change: no overflow, no axe failures, and all 19 focus stops visible. The "after" screenshots in `web/redesign/after/` were retaken.

**Who did what**

- **Me:** reported the heavy feel and the clipped outline, with a screenshot.
- **Claude Code:** found the cause, made the changes, wrote the new check and this entry.
- **Not done yet:** I haven't tried the lighter look myself, and nothing is committed.

### 2026-10-26: API keys, a public spec, and version 1.1.0

**Goal:** practise `x-internal: true` by splitting the API into public and internal endpoints, and give developers API keys, which suit a public REST API better than logging in with a password.

**My decisions**

| Decision | What I chose |
|---|---|
| Public endpoints (9) | Get the current user, get a user, search users, follow, unfollow, create a post, list a user's posts, get the timeline, like or unlike a post |
| Internal (`x-internal: true`) | Register, log in, and the new key endpoints |
| Out of the spec | List followers, list followed users, get a post, delete a post. Claude Code pointed out that the app uses three of them and suggested marking them internal instead; I chose to remove them |
| How developers get a key | An API keys page in the app |
| Scopes | `read` and `write` |
| Security fixes in the same change | Yes: findings 1 (search returned passwords) and 2 (likes on behalf of anyone) |
| Upgrading dependencies and hashing passwords | Left in phase 1, unchanged |

**What was built**

- **API** (`api/`): an `ApiKey` model that stores only a SHA-256 hash of each key; internal endpoints to create, list, and delete keys; `verifyTokenOrApiKey(scope)` on the 9 public endpoints; and the two fixes. Keys look like `wck_` plus 32 random characters and are sent as `Authorization: Bearer`.
- **Spec**: version 1.1.0, with an `ApiKeyAuth` scheme whose scopes are listed per operation (`ApiKeyAuth: [read]`, valid in OpenAPI 3.1), new 401 and 403 responses, and the deprecated `userId` on likes. `redocly.yaml` builds the public spec with the `remove-x-internal` and `remove-unused-components` decorators.
- **App** (`web/`): the API keys page, linked from your own profile, and a cache tag for keys.
- **Tooling**: `PORT` support in the tests and `npm run dev`; `npm run dev` now prints an API key; `npm run build:spec`; a `CHANGELOG.md`.

**How it was done safely**

- `npm run start:real` was running with my real database, and its nodemon reloads `api/` on every save. So the backend was built and tested in a copy of the repo on other ports, and the frontend in a copy of `web/` on port 3100, as in the redesign. Checksums taken at copy time confirmed nothing in the working tree had changed before the work was copied back.
- `start:real` had stopped by the time the code was copied back, so my running API never ran unfinished code. When I start it again, the new code creates an empty `apikeys` collection, with its indexes, in my real database.

**Results**

- 129 cases, 35 of them new for API keys: 128 returned the predicted status, and 1 confirmed the unlike crash. 110 captured responses match the full spec.
- The public spec has exactly the 9 public operations, one security scheme, and no internal tags, examples, or schemes; 10 unused components were removed. Both specs lint clean (2 expected warnings).
- The API keys page passed 32 of 32 browser checks against the real API: creating a key, seeing it once, using it from outside the browser, deleting it, axe accessibility checks, focus, and phone layout. The redesign's 6 check suites (121 checks) and 35 unit tests still pass.

**Problems and what they taught**

- **The existing tests caught a regression.** The new middleware was an `async` function, so a malformed token made the server crash instead of returning `500`: Express 4 catches errors thrown synchronously, but not rejected promises. Two old cases, `auth_malformed_token` and `auth_no_scheme`, failed and showed it. The fix keeps the token path synchronous.
- **Redocly's `remove-x-internal` removes an internal security scheme but not the references to it**, which made the public spec invalid in an experiment. So public operations list only `ApiKeyAuth`, and the internal `AccessToken` scheme says it also works on them.
- **Refreshing the captures would have broken the redesign's checks.** Its mock API seeds itself from two capture files and hard-codes their user IDs, and every refresh changes all IDs. The mock now reads a frozen copy of those two files.
- **A third button didn't fit on phones.** Next to Edit profile and Sign out, an API keys button pushed Sign out onto a second line, overlapping the cover. Measuring showed phones have 202 to 272px for the buttons; three need about 340. The link moved under the follower counts.
- **One redesign check is flaky:** "a photo that can't load shows a message" failed once and passed on two reruns; it depends on when a broken image finishes failing.
- **My own mistakes:** a `pkill` pattern matched its own shell again; a check script asked the browser to return a DOM element; a first draft added a 10-key limit nobody asked for, removed before testing.

**Who did what**

- **Me:** proposed making register and login internal and adding API keys, chose the public endpoints, the removals, the settings page, scopes, and the two fixes.
- **Claude Code:** built and tested the API changes, the spec split, the page, and the tooling; refreshed the captures; and updated `TESTING.md`, `CHANGELOG.md`, the READMEs, `CLAUDE.md`, and this entry.
- **Not done yet by me:** trying the API keys page and calling the API with a key, and reviewing the public spec. Nothing is committed.

**What I learned**

- How API keys are usually built: a prefix so they're recognizable, only a hash stored, shown once, scopes, `lastUsedAt`, and immediate revocation.
- Additive changes are a minor version (1.0.0 to 1.1.0). Removing a response field is normally breaking; a security leak is the usual exception.
- `x-internal` with Redocly decorators gives one source spec and two outputs, and its limits.
- In Express 4, a rejected promise in middleware crashes the server, while a synchronous throw becomes a `500`.

### 2026-10-26, later: Delete a post becomes the 10th public endpoint

**Decision (mine):** exactly 10 public endpoints, so Delete a post is public again. I asked whether to leave the gap for the WebSocket events instead; they won't fill it, because Socket.io events aren't REST endpoints and belong in a separate AsyncAPI document. This updates the earlier entry, which listed 9 public endpoints and 4 left out of the spec. *(Added 2026-11-20: still 10, now with a reason, and with Get a single post taking like's place; see the entry of 2026-11-20.)*

- **API:** delete a post now accepts an API key with the `write` scope (`api/routes/posts.js`). Part of 1.1.0, which wasn't committed yet.
- **Spec:** the path is `/api/posts/{id}` again, shared by List a user's posts (a user ID) and Delete a post (a post ID), because OpenAPI treats `{userId}` and `{postId}` at the same position as the same path. Each operation's description says which ID it takes (finding 20).
- **Tests:** 3 new cases: a read-only key can't delete, bob's key can't delete alice's post, and alice's key deletes her own. 132 cases, 131 as predicted plus the unlike crash; 117 captured responses validate; the public spec has exactly 10 operations.
- **How:** built and tested in the repo copy on port 8810, because `start:real` was running again; one file in `api/` was copied back, so my running API restarted once. **Problem:** the check for files changed during the work failed (this system's `find` rejected a relative date) and the copy went ahead anyway. A corrected check afterwards found that nothing else had changed.
- **Left out of the spec now (3):** list followers, list followed users, get a post.

### 2026-10-26: Committed

At my request, Claude Code committed everything that was uncommitted, in two commits on `main`. The entries above that say "nothing is committed" describe the state at the time.

- `4349184` (first committed as `e315668`): the API, the spec and public spec, the tests and captures, the scripts, and the docs: everything from 2026-10-23 to 2026-10-26 outside `web/`.
- `ec0e4f1` (first committed as `f0f21f0`): `web/`: the redesign and the API keys page. They're one commit because the page edits files the redesign created.

The repo has no remote yet, so nothing is pushed.

### 2026-10-26: Squashing the frontend's history

**Decision (mine):** remove Miracle Onyenma from the repo's GitHub contributors list by squashing the frontend's imported history into one commit, crediting their work in the commit message and the README. I chose this over leaving the history as it was, and over re-crediting their commits to me, which would have claimed their work.

**Why it's fair:** Miracle helped with the original UI (pull request #1, March 2023), but none of that code is left. `git blame -w -C -C -C` over every file in `web/src` and `web/public`, which also follows code moved or copied between files, credits 0 lines to their commits. The only lines still credited to them were 1,228 generated lines in `web/package-lock.json`.

**How it was done** (the repo hadn't been pushed, so rewriting it was safe):
- A backup branch, `backup/before-squash`, keeps the old history.
- `git commit-tree` made one commit with the frontend import's exact files, and `git rebase --onto` replayed the 5 later commits on top. Every commit after the import has a new ID.
- `git diff backup/before-squash main` is empty: the files are byte-for-byte identical.

**A surprise:** the backend's first commit is by Safak Kocaoglu, dated 25 March 2021, with the message "commit". I don't remember him contributing. The package name `rest-api`, port 8800, and the "Backend server is running!" message suggest the backend started as a clone of a tutorial repo, which keeps its history. 228 lines of his code are still in `api/`, across the models, routes, `index.js`, and `package.json` (`git blame -w`, lockfiles excluded), so his commit stays, and the README credits him.

**Who did what**
- **Me:** chose to remove Miracle from the list, and chose this option.
- **Claude Code:** checked the authorship, rewrote the history, verified it, and updated the README and this log.

**Correction (2026-10-27):** the repo had been pushed. I pushed the old history to `Tammibriggs/weconect-docs-lab` at 12:46 on 2026-10-26, before the squash, so GitHub still has Miracle's commits until the squashed `main` is force-pushed. Local `main` and `origin/main` have diverged (`git status`: ahead 7, behind 15).

### 2026-10-27: Testing in Postman, and a misleading user schema

**What I'm doing:** testing the 10 public endpoints in Postman, using the public spec imported as a collection, an environment, the API key set once on the collection, a Setup folder that logs in and creates the keys, and test scripts on each request. In progress.

**What I found so far:**
- **Get the current user's schema showed `updatedAt`, but the response didn't have it.** The route removes it along with the password ([`api/routes/users.js:88`](api/routes/users.js#L88), and `:101` for get a user), while search removes only the password (finding 16). The spec used one `User` schema for all three, with `updatedAt` optional and a note in its description. The validator passed, but the docs showed a field these two endpoints never return.
- **My status check failed on creating an API key:** it returns `201`, not `200`. The public endpoints all return `200` on success, even create a post (finding 13).

**Fix (docs only; the API and captures are unchanged):** `User` no longer has `updatedAt`. A new `UserWithUpdatedAt` schema adds it, as required, using `allOf`; search and login use it.

**Checks:**
- `npm run lint:spec`: both specs valid; the public spec has its 2 usual warnings.
- `npm run test:validate`: 117 passed, 0 failed, 15 skipped, as before.
- Copies of the search, login, and get-the-current-user captures with `updatedAt` removed: search and login now fail, and get the current user passes. Before the fix, all three passed.

**What I learned:**
- An optional field in a shared schema shows up in every operation that uses it. "Optional" reads as "sometimes returned", not "only returned by another endpoint". When fields differ by endpoint, split the schema.
- The expected status comes from each operation's `responses` in the spec, not from a rule such as "success is 200".
- Error cases in Postman are usually duplicated requests, one per case, because each needs its own key, path, or body.
- **What to call the Postman tests:** black-box functional API tests, with positive and negative cases, chained into a workflow. They're integration-level (real HTTP, real code, a database), not unit or end-to-end tests. They aren't contract tests yet, because they check chosen fields, not every response against its schema; `npm run test:validate` is the contract check. The repo's own cases are characterization tests: they recorded the behaviour the spec was written from, while the Postman tests start from the spec.

**Who did what**
- **Me:** set up Postman and ran the collection; spotted the `updatedAt` mismatch and the `201`.
- **Claude Code:** explained the causes, split the schema, ran the checks, and updated the spec, `CHANGELOG.md`, `TESTING.md`, and this log.

### 2026-10-27, later: Version 1.1.1: a value that isn't a key returns `401`, not `500`

**What I found in Postman:** `Authorization: Bearer 2434143` on get the current user returned `500`, an HTML page with a stack trace. I expected the documented `401 Invalid API key`.

**Why:** the API decides what a value is by its prefix. Anything without `wck_` is treated as an access token; `jwt.decode()` returns `null` for a value that isn't a JWT, and the middleware read `.exp` from `null` and threw (finding 7). The docs listed the `500`, but in terms ("something other than an API key") a reader can't match to a mistyped key.

**Decision (mine):** fix the API rather than only clarify the docs. A bad credential is the client's mistake, so it should get a `4xx`, and the `500` page leaked a stack trace.

**The fix** ([`api/routes/verifyToken.js`](api/routes/verifyToken.js)):
- Public endpoints: a header value that's neither an API key nor a JWT returns `401 "Invalid API key"`, like any other wrong key. That covers a key without its prefix and a key without `Bearer` in front.
- Internal endpoints: the same value returns `403 "Token is invalid"`, like any other bad token. The app already signs out on that response ([`web/src/redux/services/api.js:18-19`](web/src/redux/services/api.js#L18-L19)), so `web/` needed no change.
- Version 1.1.1: a bug fix that changes an error status, not anything that worked before.

**Tests:** 2 cases changed their expected status from `500` (`auth_malformed_token`, `auth_no_scheme`), and 3 are new: `key_without_prefix` (the value I tried), `key_without_bearer`, and `auth_malformed_token_internal`. Run on port 8810, because my `npm run dev` was using 8800.

**Spec:** removed the `500` from get the current user and search users, the malformed-token part of get a user's `500`, and the `MalformedToken` response; the authentication errors table and the `401` description now spell out the `wck_` prefix and `Bearer`.

**Checks:**
- `npm run test:capture`: 135 cases, all as predicted, 1 restart (the unlike crash).
- `npm run test:validate`: 119 passed, 0 failed, 16 skipped.
- `npm run lint:spec`: both specs valid, 2 usual warnings each.
- The refresh gave every user, post and key a new ID. A script mapped the spec's example IDs and timestamps from the old captures to the new ones (42 replacements). It also showed that two key endings in the examples (`9XAa`, `W1_B`) had never matched any capture; they now do.

**What I learned:**
- The validator checks that each captured response is documented, but not that each documented response still happens. Removing the `500` from the spec had to be done by hand.
- A documented bug is still a bug. Docs that describe a `500` accurately can still fail the reader, when they're written in the API's terms ("not an API key") instead of the reader's ("I mistyped my key").

**Who did what**
- **Me:** found the `500` in Postman and chose to fix the API.
- **Claude Code:** traced the cause, changed the middleware, added and updated the cases, refreshed the captures, updated the spec, `CHANGELOG.md`, `TESTING.md`, `CLAUDE.md` and this log, and ran the checks.

### 2026-10-28: How API keys are checked, and a wrong scope example

**What I learned by asking:**
- **A key can be write-only.** The app's page offers read only, and read and write, but the API also accepts `["write"]` alone [`keys_create_write_only`]. Such a key gets `403 "This API key doesn't have the 'read' scope"` on the read endpoints, including get the current user.

**What my question found:** the shared `Forbidden` response, used by the 5 read endpoints and like, shows only the `'write'` message, which can't happen on a read endpoint. The read-scope `403` is captured only on search [`key_write_only_read`], not on get the current user.

**More from Postman (mine):**
- **List a user's posts with an ID that isn't a user returned `200`** with an empty list. That's documented on the `id` parameter and tested [`posts_by_unknown_user`], but it wasn't a finding. It's now finding 27: a mistyped ID looks like a user with no posts, while get a user returns `404` for the same ID.
- **Like in my Errors folder returned `500`**, because the post no longer existed: `findById` returns `null`, reading `likes` from it throws, and the error serializes as `{}` (finding 8, `like_unknown_post`).
- **Liking an existing post returned `200` without a crash.** Only removing a like crashes (finding 6), and the crash doesn't show in Postman: the `200` is sent first, and `npm run dev` restarts the API within about a second. A reproduction on port 8830 showed it only in the terminal (`ERR_HTTP_HEADERS_SENT`, then "The API exited… Restarting"); a request sent at once was refused, and one sent 3 seconds later worked.

**Who did what**
- **Me:** asked why the key is hashed before the lookup, and whether get the current user can return a scope error; found the empty list and the `500` in Postman.
- **Claude Code:** explained both from the code and the captures, found the wrong example, reproduced the like behaviour, and recorded finding 27.

### 2026-10-28, later: Response coverage, the scope `403`, and planning 2.0.0

**Decisions (mine):**
- Add a response coverage check and fix the `403` example: docs and tests only, no version change.
- **Save the list-posts fix (finding 27) for 2.0.0**, with finding 8. I'd asked for it as a fix, then learned it's a breaking change: the empty list is documented, and GitHub's REST API docs count "adding a new validation rule to an existing parameter" as breaking. Companies batch breaking changes so clients migrate once, with notice.

**Response coverage** (`npm run test:coverage`, [`tests/coverage.mjs`](tests/coverage.mjs)):
- `test:validate` checks that every captured response is documented. Coverage checks the reverse: that every documented status appears in a capture. A documented status with no capture is either untested or stale.
- The route lookup moved from `validate.mjs` into [`tests/spec.mjs`](tests/spec.mjs), shared by both. `validate` gave the same result before and after (119 passed, 0 failed, 16 skipped).
- First run: 39 of 55 documented responses had a capture. The 16 missing were all `401` and `403` responses, documented because every public endpoint shares the same middleware, but captured on only some of them.
- **17 new cases** (16 for the missing responses, plus `key_write_only_me` for the `'read'` message on get the current user), added after the API keys cases. Each is rejected before it changes anything, so earlier results stayed the same.
- **Proof it works:** with the spec from before 1.1.1 and the captures from after it, coverage lists the two stale `500` responses I'd removed by hand. Its limit: it checks statuses, not wording, so it would have missed the stale sentence in get a user's `500`, which still happens for an invalid ID.

**The `403` fix:** the shared `Forbidden` response became `ReadScopeForbidden` (the 5 read endpoints, `'read'` message) and `WriteScopeForbidden` (like, `'write'` message). The authentication errors table lists both messages.

**Checks:**
- `npm run test:capture` (port 8810, because my `npm run dev` was on 8800): 152 cases, all as predicted, 1 restart (the unlike crash).
- `npm run test:validate`: 136 passed, 0 failed, 16 skipped.
- `npm run test:coverage`: 55 of 55.
- `npm run lint:spec`: both specs valid, 2 usual warnings each.
- The spec's example IDs, timestamps and key endings were remapped to the new captures by a script (45 replacements, none left unmapped).

**What I learned:**
- Checking captures against the spec is only half the check. The other half asks whether everything the spec documents still happens.
- Whether a change is breaking depends on what was documented, not on whether the old behaviour was good. A bad but documented behaviour is still a promise.
- Versioning is decided before coding: the version decides when a change can ship.

**Who did what**
- **Me:** asked for the coverage check and the `403` fix, and chose to save finding 27 for 2.0.0.
- **Claude Code:** wrote the coverage check and the 17 cases, split the response, refreshed the captures, ran the checks, and updated the spec, `TESTING.md`, `CHANGELOG.md`, `README.md`, `CLAUDE.md` and this log.

### 2026-10-28, later: A new repo, and `expired` on every error

**The repo:** the force push had worked, and GitHub's contributors API already listed only me and Safak, but the old commits were still reachable by their IDs (Miracle's `40bc456`, and `e7e87b3` with the Firebase key). I deleted `weconect-docs-lab`, recreated it empty with the same name, and pushed `main` (`02d8292`). Afterwards the API lists only me (12 commits) and Safak (anonymous), and `40bc456` returns `422`: it's gone. Claude Code couldn't push, because its shell has no GitHub login, so I pushed from VS Code.

**What I found in Postman:** the `401` on get the current user documented an `expired` field the endpoint never returns.

**Why:** `expired` was an optional property of the shared `Error` schema, used by 17 responses. Only one capture has ever returned it: `auth_expired`, a `403` for an expired access token from the app.

**Fix (docs only):**
- `Error` no longer has `expired`. A new `ForbiddenError` schema has it, used by the 7 `403` responses that check access tokens.
- `expired` is marked `x-internal`, so the public spec doesn't show it: API keys don't expire.
- First try: `ForbiddenError` as `allOf` of `Error` plus an internal part. The public build then had an `allOf` with one schema, and Redocly warned (`no-illogical-composition-keywords`). A plain object with the one internal property builds cleanly.

**Checks:** `lint:spec` (2 usual warnings each), `test:validate` (136 passed), `test:coverage` (55 of 55); `expired` appears 0 times in the public spec.

**What I learned:**
- Neither check catches a documented field that's never returned. The validator allows extra fields, and coverage looks at statuses, not fields. I found both of these (`updatedAt` and `expired`) by reading the docs next to real responses.
- An optional property in a shared schema is the same trap as on 2026-10-27: it shows up everywhere the schema is used.
- `x-internal` works on a single property, not only on whole operations.

**Who did what**
- **Me:** deleted and recreated the repo, pushed it, and found `expired` in the `401`.
- **Claude Code:** checked the remote and the contributors API, committed, explained the cause, changed the schemas, ran the checks, and updated `CHANGELOG.md` and this log.

### 2026-10-28, later: Field coverage, `bio`, and access tokens in the public docs

**What I asked:**
- Should the public docs mention access tokens, since they work on the public endpoints and can return `expired`?
- Why does `bio` appear in the get-a-user schemas but not in the responses?

**Answers:**
- **Tokens:** keep them out of the public reference. Documenting them would make them part of the public contract, which would have to be kept working and versioned. Instead, one sentence in the public Authentication section says to use an API key, because the app's tokens expire and aren't supported for other code.
- **`bio`:** it's real. The app's Edit profile dialog saves a bio and both pictures through `PUT /api/users` ([`web/src/components/EditProfileDialog.js:110`](web/src/components/EditProfileDialog.js#L110)), but no case saved a profile, so no capture had them.

**A one-off scan, then a permanent check:** for each documented response, which schema fields no capture contains. It found 42, in 5 groups: the profile fields; `expired` on 12 `403` responses (I said 9 at first, which was wrong); `message` in three `500` responses that never send it; unfollow's `403` error object; and `img` in list a user's posts. `npm run test:coverage` now does this check every time ([`tests/coverage.mjs`](tests/coverage.mjs)).

**Decision (mine):** go ahead with all of it: cases, spec fixes, the field check, and the tokens sentence.

**What changed:**
- **21 cases:**
  - erin saves a profile, then get the current user, get a user, search, and log in return it.
  - A 60-character bio is saved, which tests the bio part of finding 18.
  - An expired token on the 12 `403` responses that document `expired`.
  - A read-only key unfollowing.
  - alice's posts, which include one with an image.
- **Spec:**
  - `bio` is described.
  - Get a user's example is erin's saved profile, and the `userId` example is her ID, so the request and response match.
  - `message` is removed from the `500` errors.
  - The tokens sentence is added to the Authentication section.
- **A mistake the linter caught:** removing `message` from the shared error schema also removed it from register's `409`, which does send it. Redocly flagged that the `409` example no longer matched its schema. The `409` now adds `message` to the shared schema with `allOf`. `test:validate` didn't catch it, because it allows extra fields.
- **Another one, caught by the remap script:** I first saved carol's profile, but she follows herself (finding 19), which made a confusing example. When I switched to erin, the script found carol's ID mapping to two values and refused to write. I left the profile captures out of the mapping, because they weren't in any example yet.

**Checks:**
- `npm run test:capture` (port 8810): 173 cases, all as predicted, 1 restart (the unlike crash).
- `npm run test:validate`: 155 passed, 0 failed, 18 skipped.
- `npm run test:coverage`: 55 of 55 responses and 219 of 219 fields.
- `npm run lint:spec`: 2 usual warnings each.

**What I learned:**
- A response schema can be wrong in two ways: a field that never appears, or a field that appears but isn't documented. Field coverage catches the first. The second would need a strict validator that rejects extra fields; Redocly's example check catches it only in examples.
- A field that depends on the data, such as `bio`, needs a case that creates that data.

**Who did what**
- **Me:** asked about tokens in the public docs, found `bio` missing from the responses, and approved the fixes.
- **Claude Code:** scanned the fields, explained the causes, wrote the cases and the field check, updated the spec, refreshed the captures, ran the checks, and updated `TESTING.md`, `CHANGELOG.md`, `README.md`, `CLAUDE.md` and this log.

### 2026-10-28, later: Get a user's `404`, and a security bug in the docs

**Get a user's `404`:** I rewrote its description to say it happens only for a valid ObjectId, because an invalid ID returns `500` [`user_get_unknown`, `user_get_invalid_id`]. I'd edited the public spec, which is generated, so Claude Code moved the change into the full spec and rebuilt. Now: "The ID is a valid ObjectId, but no user has it."

**What I asked:** create a post's description said a client could set fields such as `likes`. Do readers need to know that?

**Answer:** no. It's a mass assignment bug (OWASP API3:2023, Broken Object Property Level Authorization): a client can make a post look liked by other users, the same harm finding 2 fixed for the like endpoint [`post_create_preset_likes`]. Saying it in the reference would invite abuse, and it would make the behaviour part of the contract, so removing it later would be a breaking change. The request schema already lists only `userId`, `desc` and `img`.

**Decision (mine):** change only the description for now. The sentence is removed; finding 3 stays open in `TESTING.md`. The fix (save only those three fields) can ship as a patch later. `CHANGELOG.md` doesn't mention the removal, because a changelog entry would point to the bug too.

**Checks:** `lint:spec` (2 usual warnings each), `test:validate` (155 passed, 0 failed, 18 skipped), `test:coverage` (55 of 55 responses, 219 of 219 fields).

**What I learned:**
- Documenting a bug and advertising it aren't the same. Known security bugs go in the internal record, not the public reference.
- Whatever the reference promises becomes a contract, so a bug described as a feature gets harder to fix.

**Who did what**
- **Me:** rewrote the `404` description, questioned the `likes` sentence, and chose to change only the docs for now.
- **Claude Code:** found the edit was in the generated file, moved it, explained the bug, removed the sentence, ran the checks, and updated `TESTING.md`, `CHANGELOG.md` and this log.

### 2026-10-29: An undocumented `400` for invalid JSON

**What I found in Postman:** testing finding 3, I sent create a post a body with `"likes": [{{bobId}}]` and a `//` comment, and got a `400` the spec doesn't document.

**Why:**
- My body wasn't valid JSON. Postman pastes a variable's value as it is, so the ID arrived without quotes. It needs `["{{bobId}}"]`. JSON doesn't allow comments either.
- `express.json()` parses every body before any route runs ([`api/index.js:38`](api/index.js#L38)). When parsing fails, Express replies `400` with its HTML error page, so the same thing happens on every endpoint that takes a body.
- The spec documented it only on register, which is internal, so the public reference didn't document it anywhere.

**Decision (mine):** document it everywhere, with tests. No API change.

**What changed:**
- **6 cases**, one for each other endpoint with a body, each with a mistake that's easy to make in Postman: a comment, a value without quotes, single quotes, a missing brace, an ID without quotes, and a trailing comma. All return `400` with the HTML page.
- **Spec:**
  - Create a post and like reuse the shared `InvalidJson` response.
  - Follow, unfollow, log in and create an API key already had a JSON `400`, so their `400` now lists two media types: `application/json` and `text/html`.
  - The HTML page is one shared example (`components/examples/InvalidJsonPage`), so it's written once.
  - The Errors section gives the status code.

**Checks:**
- `npm run test:capture` (port 8810): 179 cases, all as predicted, 1 restart (the unlike crash).
- `npm run test:validate`: 161 passed, 0 failed, 18 skipped. With the spec from before this change, the 6 new captures fail: 2 because `400` isn't documented, 4 because `text/html` isn't.
- `npm run test:coverage`: 57 of 57 responses (2 new) and 219 of 219 fields.
- `npm run lint:spec`: 2 usual warnings each.
- The spec's example IDs and timestamps were remapped to the new captures (45 replacements, none left unmapped).

**What I learned:**
- Some errors come from the framework, not from the route's code, so reading a route doesn't show them. Testing does.
- One status code can have more than one media type. A client that always parses the body as JSON fails on this `400`.
- Postman variables are pasted as text: a string variable needs quotes around it in a JSON body.

**Who did what**
- **Me:** found the undocumented `400` in Postman and approved the fix.
- **Claude Code:** found the cause, wrote the 6 cases, changed the spec, refreshed the captures, ran the checks, and updated `TESTING.md`, `CHANGELOG.md` and this log.

### 2026-10-29, later: Empty lists, and IDs of 12 characters

**What I found:**
- List a user's posts said "The user's posts, possibly none." What does "none" mean?
- In Postman, delete a post returned `500 {}` for `{{baseUrl}}/api/posts/{{bobPostId}`. I expected the database error the spec describes for an invalid ID.

**Why:**
- **"None"** is `{"status": "ok", "data": []}`. List a user's posts returns it for a user with no posts, and also for an ID that isn't a user (finding 27), which the response didn't say. Three other responses had the same wording.
- **The `{}`:** my variable was missing a brace. Postman replaces only `{{name}}`, so it sent the text `{{bobPostId}`, which is 12 characters. Mongoose 5 converts IDs with the `bson` library (1.1.6), which reads any 12-character string as the 12 bytes of an ObjectId ([`objectid.js:33`](api/node_modules/bson/lib/bson/objectid.js#L33), [`:348`](api/node_modules/bson/lib/bson/objectid.js#L348)). Here that's `7b7b626f62506f737449647d`. No post has it, so `findById` returned `null`, reading `userId` from it threw a `TypeError`, and an error converted to JSON is `{}`: the same path as finding 8.
- Reproduced first on a throwaway API on port 8820: 12 characters gave `500 {}`; `abc`, 13 characters, or 24 characters that aren't hexadecimal gave the `CastError`. `{{bobPostId}}` with both braces and no variable set is 13 characters, so it gives the `CastError`.
- **Not a bug in MongoDB or Mongoose:** the library documents it. But the API only ever creates 24-character IDs, so a 12-character one is always a mistake, and the error points away from it.

**Decision (mine):** approved documenting both now, and checking IDs in 2.0.0 with finding 8.

**What changed:**
- **4 cases:** `user_get_12_char_id` (`404`), `post_delete_12_char_id` (`500 {}`, with my typo as the ID), `posts_by_user_no_posts` and `keys_list_empty` (carol, who has no posts or keys: empty lists).
- **Spec:** the four `200` descriptions say when `data` is empty. A new IDs section in the overview, and the `ObjectId` schema, explain 12-character IDs.
- **Finding 28:** when finding 8 is fixed, check IDs with `/^[0-9a-f]{24}$/i`, because `mongoose.isValidObjectId()` and `ObjectId.isValid()` both accept 12-character strings.
- **A "What I found myself" table**, after Key numbers.

**Checks:**
- `npm run test:capture` (port 8810): 183 cases, all as predicted, 1 restart (the unlike crash).
- `npm run test:validate`: 165 passed, 0 failed, 18 skipped.
- `npm run test:coverage`: 57 of 57 responses and 219 of 219 fields.
- `npm run lint:spec`: 2 usual warnings each.
- The spec's example IDs and timestamps were remapped to the new captures (45 replacements, none left unmapped).

**What I learned:**
- "Valid" depends on who checks. A library can accept more than the API ever creates, so the API should check its own format.
- An empty list is an answer that needs explaining, especially when it can hide a mistake.
- A typo in a test can find real behaviour: my missing brace hit a case the tests didn't have.

**Who did what**
- **Me:** found the vague "possibly none", hit the `500 {}` in Postman, asked whether 12-character IDs need preventing, and approved the changes.
- **Claude Code:** found and reproduced the cause, wrote the cases and finding 28, updated the spec, refreshed the captures, ran the checks, and updated `TESTING.md`, `CHANGELOG.md` and this log.

### 2026-10-30: Version 1.0.0, a docs site, and a plan for the posts

**Planning (2026-10-29 and 2026-10-30):**
- **The timeline.** I asked whether it was implemented right. An empty feed for a new user is correct: they follow nobody. For feeds that aren't empty, it has four problems: posts aren't in date order (finding 23), following yourself duplicates your posts (finding 19, from reading the code), it runs one query per followed user, and it isn't paginated (finding 22). One `$in` query sorted by date fixes the first three. For new users, suggested people fixes the cause; an Explore feed would leave the timeline empty.
- **Versions.** Claude Code first planned the breaking fixes as 2.0.0, then agreed with me that unpublished versions can't break anyone. I want later versions to learn docs versioning on, so 1.0.0 documents the API as it is, and the breaking fixes stay planned for 2.0.0.
- **The posts.** My plan: publish the docs first, then add one thing per post. Claude Code put conceptual docs early; I pointed out the spec's overview already has them. I moved the quickstart before the how-to guides; Claude Code had put it after the sandbox. Claude Code suggested making tomorrow's two post ideas, the project and the live docs, into one post.

**Decisions (mine):** publish 1.0.0 as the API behaves today; renumber the unpublished versions (Claude Code's suggestion); the step order in the Phases table.

**What changed:**
- **Versions:** 1.0.0, 1.1.0 and 1.1.1 are now 0.1.0, 0.2.0 and 0.2.1, in `CHANGELOG.md`, `TESTING.md`, the spec and `CLAUDE.md`. Older entries in this log keep the old numbers. `CHANGELOG.md` has a 1.0.0 entry dated today, and the spec's `info.version` is 1.0.0.
- **Spec overview:** a "Try it locally" section (clone the repo, `npm run dev`, use the printed key), and links to `TESTING.md` and `CHANGELOG.md` on GitHub.
- **`docs/`, a Docusaurus 3.10.2 site** with `docusaurus-plugin-openapi-docs` 5.2.0:
  - `npm start` and `npm run build` generate the reference pages from `openapi/weconect-public.yaml` first, so the pages can't drift from the spec. The generated pages aren't committed.
  - "Send API Request" is hidden: the API isn't deployed, and its CORS setting blocks other origins.
  - A theme override ([`docs/src/theme/ResponseExamples/index.js`](docs/src/theme/ResponseExamples/index.js)) hides the "Example (auto)" tab, which the theme makes up from the schema. The overview says every example comes from a captured response.
  - Code samples in curl (first), Python and JavaScript, instead of the theme's default of C# first.
  - The spec is served at `/weconect-public.yaml`, for the overview's **Export** button.
  - `/` opens the overview: a client-side redirect, plus a server redirect in [`docs/netlify.toml`](docs/netlify.toml) so link previews see the overview.

**Problems:**
- The first build failed: the generated sidebar exports its list of items, not an object, so `sidebars.js` read `undefined`.
- The first Netlify build failed: "The docs folder does not exist". Git doesn't track empty folders, and `content/` held only the gitignored `reference/`, so it existed only on my machine. `gen-api-docs` loads the docs plugin, which checks for its folder before anything is generated. Fixed with `docs/content/.gitkeep`, and checked by building a fresh clone.
- npm 12 blocked install scripts for 3 packages, including `postman-code-generators`. The code samples work without them.
- The request panel still opens on "Example (from schema)", so a request body in a code sample starts as `"userId": "string"` until you pick a real example. The theme hard-codes that tab as the default; changing it means copying a 600-line component. Left for later.
- `npm audit` reports 33 vulnerabilities in the site's build dependencies. They run when the site builds, not in readers' browsers.

**Checks:**
- `cd docs && npm run build`: 14 pages (the overview, 3 tag pages, 10 endpoint pages), no warnings. Screenshots in headless Chrome: light, dark and 390 px wide.
- `npm run lint:spec`: 2 usual warnings each.
- `npm run test:validate`: 165 passed, 0 failed, 18 skipped. `npm run test:coverage`: 57 of 57 responses and 219 of 219 fields.

**What I learned:**
- Semantic versioning's `0.x` is for development before a first release: anything can change. 1.0.0 defines the public API, and the rule that a documented change is breaking starts then.
- Docs versions follow major versions. Within a major version, mark additions inline ("Added in 1.1").
- Linting says the spec is well formed; contract tests say it's true. Mine are spec-based contract tests run by the API's owner; consumer-driven contract tests (Pact) suit APIs whose clients other teams own.
- `additionalProperties: false` belongs in the tests, not the published spec: there it tells clients that any new field is breaking.
- Diátaxis's four kinds of page: reference, explanation, how-to guide, and tutorial. A quickstart that starts with running a server is normal for software you host yourself.
- A docs site is static, so it can go live before the API does.

**Who did what**
- **Me:** chose to publish at 1.0.0 with later versions to learn on, set the order of the steps, corrected the plan twice (conceptual docs exist; quickstart first), and approved the work.
- **Claude Code:** assessed the timeline, proposed the renumbering and the step details, built the docs site, wrote the overview section, ran the checks, and updated `CHANGELOG.md`, `TESTING.md`, `README.md`, `CLAUDE.md` and this log.

**Done later the same day:** I deployed the site to Netlify (https://we-conect-docs.netlify.app/) and published the post.

### 2026-10-30, later: Spec linting in CI

**Goal:** step 2. Check the spec on every pull request, so a problem shows up before it reaches the published docs.

**What changed:**
- **`.github/workflows/spec.yml`:** on every pull request and every push to `main`, runs `npm run lint:spec`, then fails if the public spec it just rebuilt differs from the committed one.
- **`redocly.yaml`:** `recommended` became `recommended-strict`, which makes every warning an error. `info-license` and `no-server-example.com`, the "2 usual warnings", are off until they apply.
- **`docs/netlify.toml`:** an `ignore` command, so a change to the public spec rebuilds the site.
- **`README.md`:** the Node.js requirement, and notes on CI and Netlify. `CLAUDE.md`: the workflow and its rules.

**Decisions**

| Decision | Why |
|---|---|
| Warnings fail CI | With `recommended`, an example that contradicts its schema is only a warning, and the linter exits 0 |
| Turn off the 2 rules, rather than keep 2 usual warnings | Warnings that are always there teach you to ignore warnings. The rule is now: no problems at all |
| Run `npm run lint:spec` in CI, and set the output format with `REDOCLY_CLI_LINT_FORMAT` | The same command fails the same way on my computer, and problems still appear on their lines in the pull request |
| No path filter on the workflow | A required check that a path filter skips stays "pending" forever, and the job is short |
| Actions pinned to commit SHAs; `permissions: contents: read`; `npm ci --ignore-scripts` | A tag can be moved to other code; the job only needs to read; install scripts aren't needed, and one would download MongoDB |

**Problems found:**
- **A spec-only change might never have reached the live site.** [Netlify's docs](https://docs.netlify.com/build/configure-builds/ignore-builds/) say it skips a build when nothing changed in the base directory. Mine is `docs/`, and the spec is in `openapi/`. It hasn't caused harm: today the live spec matches the repo. I haven't seen a skip on this site yet; `307c38f` changed nothing in `docs/`, so Netlify's deploy list should show it skipped.
- **The usual fix has its own trap.** `git diff --quiet $CACHED_COMMIT_REF $COMMIT_REF` exits 0 when both refs are the same, which [Netlify's docs say](https://docs.netlify.com/build/configure-builds/environment-variables/) happens on a build without a cache, so that build would be skipped too. My command checks for that first.
- **`README.md` said Node.js 18 or later.** `@redocly/cli` 2.69.0 needs 20.19 or 22.12 and later, and `mongodb-memory-server` 11.3.0 needs 20.19 or later (the `engines` field of each package).
- **`actionlint` wasn't run.** Claude Code's permission system blocked downloading it. The workflow file was parsed and its steps were run, but only GitHub's first run tests the whole file.

**Checks,** in a fresh clone, running the `run` steps read from the workflow file:

| Commit | Result |
|---|---|
| Nothing changed | Passed |
| A `$ref` to a schema that doesn't exist | Failed: lint |
| `operationId` removed from get a user | Failed: lint. Passes under `recommended` |
| An example that doesn't match its schema | Failed: lint. Passes under `recommended` |
| A public operation edited, public spec not rebuilt | Failed: out of date |
| The same edit, public spec rebuilt | Passed |
| The public spec edited by hand | Failed: out of date |
| An internal endpoint edited, public spec unchanged | Passed |

Netlify's `ignore` command, run with simulated refs: builds for a change to the public spec or `docs/`, a build without a cache, an empty ref, and a commit missing from the clone; skips for a change to only `api/`, `README.md`, or the full spec with the public spec unchanged.

`npm run lint:spec` on the repo: both specs valid, no warnings, and the public spec unchanged.

**What I learned:**
- CI runs the same commands on a clean machine for every change. A green tick means only that the checks that exist passed: linting says the spec is well formed, not that it's true. Step 3 covers that.
- A rule's severity decides whether CI fails. Warnings don't fail anything by default.
- A check has to be seen failing before it can be trusted.
- A check doesn't block a merge until a branch rule requires it.
- A file outside the base directory is invisible to Netlify's default check.

**Who did what**
- **Me:** published the post and chose to start step 2.
- **Claude Code:** wrote the workflow and the `ignore` command, chose the strict ruleset, found the Netlify and Node.js problems, ran the checks, and updated `README.md`, `CLAUDE.md` and this log.

**Not done yet:** the first run on GitHub, a deploy preview, a pull request that fails on purpose, requiring the check on `main`, and the post (mine). Nothing updates the pinned actions yet; Dependabot can. `try-scalar` is still only on my computer.

### 2026-10-30, later: What `test:validate` and `test:coverage` each catch

**What I asked:** why `test:validate` fails on a missing required field but not a missing optional one; why an undocumented field passes it, if its job is to check that responses are documented; and whether express-openapi-validator and jest-openapi need a separate coverage check.

**Results,** on a scratch copy of the spec, checks and captures:

| Mismatch | `test:validate` | `test:coverage` |
|---|---|---|
| The spec lists an optional field the API never returns | Passes | Fails |
| The spec lists a required field the API never returns | Fails (21 responses) | Fails |
| The API returns a field the spec doesn't list | Passes | Passes |

**Why they differ:** `required` and optional describe one response, and validate looks at one response at a time. All 6 captures of a created post leave out `img`, which is optional, so each is valid. "Never returned" describes all the responses together, so it needs a check that looks across the captures.

**A correction:** Claude Code described `test:validate` as checking that everything the API returned is documented, and a comment in `tests/coverage.mjs` said much the same. That's true of statuses and content types, not fields. JSON Schema allows fields a schema doesn't name, unless it says otherwise. Comment fixed.

**The strict check, tried in scratch only:** setting `unevaluatedProperties: false` on the schemas at test time.
- 0 of 165 real responses have a field the spec doesn't list, and a planted field was caught. Nothing guards against one yet; that's step 3.
- The first attempt wrongly flagged 4 responses, because it also closed the raw database errors the spec leaves free-form (`type: object`, no `properties`).
- `additionalProperties: false` wouldn't work here: it can't see fields declared in an `allOf` sibling, as in `UserWithUpdatedAt`.

**The libraries,** given the same 7 responses (jest-openapi 0.14.2 and express-openapi-validator 5.6.2):

| Response | jest-openapi | express-openapi-validator |
|---|---|---|
| Complete | Passes | `200` |
| A field the schema doesn't list | Passes | `200` |
| Optional field missing | Passes | `200` |
| Required field missing | Fails | `500` |
| Wrong type | Fails | `500` |
| Undocumented status | Fails | `500` |
| A field the schema doesn't list, with `additionalProperties: false` | Fails | `500` |

- Both do the job of `test:validate` and have the same gap. Neither reported the documented field, the `404`, or the path that never occurred. Searching their code and READMEs for "coverage" found only a badge.
- jest-openapi rejected weConect's spec as invalid: it doesn't support OpenAPI 3.1, and its last release was in May 2022.

**What I learned:**
- One response can show that a field is wrong, but not that a field never appears. That takes every response.
- JSON Schema is open by default, so "matches the schema" doesn't mean "everything is documented".
- Jest's `--coverage` measures lines of code that ran, not fields in a spec.

**Who did what**
- **Me:** asked the three questions, and noticed that the description of `test:validate` contradicted the gap.
- **Claude Code:** made the original claim, ran the experiments in a scratch folder, fixed the comment, and updated this log.

### 2026-10-30, later: What "matches its schema" means, and how teams close the gaps

**What I asked:** whether `test:validate` really only checks that required fields are present, since it ignores missing optional fields and extra fields; and how teams get around the limits of validation libraries.

**Result,** one real Get a user response (`key_get_user.json`), changed one way at a time and checked by a scratch copy of `tests/validate.mjs`:

| Change | Result | Rule that decided it |
|---|---|---|
| `__v` (optional) removed | Passes | None |
| `leakedSecret` added | Passes | None: no rule names it |
| `username` (required) removed | Fails | `required` |
| `isAdmin: "no"` | Fails | `type` |
| `_id: "abc"` | Fails | `pattern` |
| `createdAt: "yesterday"` | Fails | `format` |
| `status: "okay"` | Fails | `const` |
| `followers: [1]` | Fails | `type`, on the array's items |
| `bio: 123` (optional) | Fails | `type` |
| `profilePicture.url: "nope"` (optional) | Fails | `format` |

- Only 1 of the 8 failures is a missing field. `required` is the only rule about whether a field appears; the others check a field's value when it's there.
- "Optional" means a field may be absent, not that it goes unchecked.
- The spec's schemas have 94 `type`, 25 `required`, 12 `const`, 8 `format`, 2 `enum`, and 1 `pattern` (counted across `openapi/weconect-v1.yaml` with a scratch script).

**How teams close the gaps,** from documentation and issue trackers. I found no data on how common each approach is, and I haven't tried these tools.

| Approach | Source | Note |
|---|---|---|
| Keep schemas open, on purpose | Zalando guidelines, rules 108 and 111 | "API formats must not declare `additionalProperties` to be false" |
| Send only the fields you name | FastAPI `response_model` | Filters out undeclared fields, and generates the spec from the same model |
| Close schemas in tests only | JSON Schema docs; Atlassian's swagger-request-validator | Issue reports show that validator hitting the same `allOf` problem with `additionalProperties` |
| Compare real traffic with the spec | Optic `capture` | Its repository was archived on 2026-01-12 |
| Record what consumers use | PactFlow bi-directional contract testing | Compares the consumer's contract with the spec, not the running API |
| Measure coverage separately | Schemathesis TraceCov; open-api-coverage | TraceCov's page lists status codes, not response fields |

**A risk in this API:** `api/routes/users.js:88` and `:101` remove `password` and `updatedAt` by name and send everything else, so a new field on the User model goes straight into both responses. Finding 1 in `TESTING.md`, search returning encrypted passwords, was this kind of problem. No change made: an allow-list would change `api/`, so it waits for v2.

**Decisions:** step 3 adds the strict test-time check and runs both checks in CI. Skip Optic, because it's archived, and Pact for now, because the public API's clients can't be asked for contracts.
*(Added 2026-11-05: checking at test time only was Claude Code's recommendation, which I went along with. Its reason, given on 2026-10-29, was that a closed published spec tells clients any new field is a breaking change. My own reason, stated on 2026-11-05: so the published spec doesn't stay closed, promising that no field will ever be added.)*

**What I learned:**
- `test:validate` does check the whole schema. The schema just says less than I assumed: nothing about fields it doesn't name.
- Validators are built this way on purpose, because open schemas let an API add fields without breaking clients.

**Who did what**
- **Me:** asked both questions, and proposed the "only checks required fields" description.
- **Claude Code:** ran the experiment in a scratch folder, read the sources, found the risk in `api/routes/users.js`, and updated this log.

### 2026-10-31: The first CI run on GitHub

**Result,** from the pull request's checks panel for `6fe2121`:

| Check | Result | Message |
|---|---|---|
| Spec / Lint the spec | Passed | Successful in 13s |
| netlify/we-conect-docs/deploy-preview | Passed | Deploy Preview ready! |
| Redirect rules | Passed | 1 redirect rule processed |
| Header rules | Neutral | No header rules processed |
| Pages changed | Neutral | All files already uploaded |

- This is the first real run of `.github/workflows/spec.yml`. Until now it had only been simulated, because downloading `actionlint` was blocked.
- The neutral checks did run. `docs/netlify.toml` has no `[[headers]]` and `docs/static/` has no `_headers` file, which fits "No header rules processed". The one `[[redirects]]` rule fits "1 redirect rule processed".
- "All files already uploaded" is my reading only: the branch changes nothing under `docs/` except `netlify.toml`, so the built site should match what Netlify already has. I found no Netlify documentation of that message.

**The `ignore` command on real commits,** run from `docs/` and from the repo root (0 skips the build):

| Commits | Exit code | Netlify would |
|---|---|---|
| `4aeb931` to `307c38f`: only `README.md`, `CLAUDE.md`, `PROCESS.md` | 0 | Skip |
| `307c38f` to `6fe2121`: changes `docs/netlify.toml` | 1 | Build |
| The same commit twice | 1 | Build |
| `4aeb931` to `307c38f`, run from the repo root by mistake | 128 | Build |

**Not checked yet:** that Netlify lists `307c38f` as skipped, and that a pull request changing the public spec gets a deploy preview, which is the real test of the `../` path.

**A correction:** Claude Code's plan for the failing pull request said a spec-only change would get a deploy preview. That's only true if the public spec changes. Tested in a throwaway clone:

| Commit contains | `lint:spec` | `ignore` exit code | Netlify would |
|---|---|---|---|
| `/api/auth/register/` with a trailing slash, an internal path | Fails on line 112 (`no-path-trailing-slash`) | 0 | Skip |
| The same error, plus a wording change to Search users, with the public spec rebuilt | Fails on line 112 | 1 | Build |

Rebuilding after the first edit leaves the public spec unchanged, because that path isn't in it.

**What I learned:** a neutral check ran and finished without a pass or fail result. It isn't a check that was skipped.

**Who did what**
- **Me:** published the branch, opened the pull request, asked what the neutral checks were, and added the deliberate error for the failing pull request.
- **Claude Code:** committed the work, ran the `ignore` command on the real commits, compared the check messages with the config, tested the failing pull request in a throwaway clone, and updated this log.

### 2026-11-01: The pull request that fails on purpose

**Result,** from GitHub's commit statuses and check runs:

| Commit | What it changes | Lint the spec | Netlify |
|---|---|---|---|
| `86b4bb5` | Only `PROCESS.md` | Passed | "Deploy Preview canceled." |
| `8573827` (pull request #2) | `/api/users/` with a trailing slash, in both specs | Failed | "Deploy Preview ready!" and "19 new files uploaded" |

- The error appears on the changed line in the **Files changed** tab: `no-path-trailing-slash`, line 431.
- The `ignore` command runs correctly on Netlify. The cancel on `86b4bb5` needs `git diff` to exit 0, which a wrong `../` path can't do: running it from the wrong folder exited 128 in the earlier test.
- The preview was built from the changed spec. `/reference/get-current-user` shows `/api/users/` on the preview and `/api/users` on the live site (`curl`, 2026-11-01).
- **One limit:** `8573827` is the pull request's first commit, and a build without a cache builds anyway, so the build alone doesn't prove the diff caused it. The next public spec change merged to `main` will show that.
- **Pages changed** said "All files already uploaded" on `6fe2121` and "19 new files uploaded" here. That fits the earlier reading, but it counts files, not pages.
- A failing check still leaves **Merge pull request** available until a ruleset requires it. The panel says "Merging can be performed automatically."

**With the ruleset:** after I added `Protect main`, the same pull request marks the check **Required** and the merge button is disabled. GitHub's rules API lists `required_status_checks` (`Lint the spec`), `deletion` and `non_fast_forward` on `main`, and the ruleset as `active`. The panel has no "Merging is blocked" text, which Claude Code had predicted; the disabled button is the evidence. An unauthenticated read of the pull request still returned `mergeable_state: unstable`, not `blocked`, and we don't know why.

**Decision:** drop the check of `307c38f` in Netlify's deploy list. That commit came before the `ignore` command existed, so it could only show Netlify's default behaviour, and `86b4bb5` tests the command itself.

**Who did what**
- **Me:** merged pull request #1, put the error on the public `/api/users` path instead of adding the wording change Claude Code suggested, rebuilt the public spec, opened pull request #2, added the ruleset, took the screenshots, and suggested combining them.
- **Claude Code:** read the commit statuses and the ruleset, compared the preview with the live site, made the combined image (`~/Pictures/weconect-post/ci-failure.png`), and updated this log.

### 2026-11-01, later: Which spec mistakes break the docs

**Why:** my opening for the step 2 post says linting stops a bad spec from breaking doc generation, and nothing had tested that. The slash in pull request #2 didn't break it.

**Result,** from a throwaway clone of the repo with each mistake in the public spec (`redocly lint`, then `npm run gen` and `npm run build` in `docs/`):

| Mistake | Lint | `gen` | `build` |
|---|---|---|---|
| None (control) | Passed | Passed | Passed |
| A `$ref` to a schema that doesn't exist | Failed | Passed | Failed |
| Invalid YAML | Failed | Failed | Not reached |
| `/api/users/` with a trailing slash (pull request #2, on GitHub and Netlify) | Failed | Not run separately | Passed, and the page shows the wrong path |

- The linter caught all three. Only two of them stop the docs from building.
- `npm run gen` passed with the bad `$ref`, so the failure shows up only at `npm run build`.

**Correction:** Claude Code's draft said "This step taught me that publishing is only part of the job". I already knew that, and the sentence was made up, so I removed it. I also cut the list of things learned as too light, and wrote the post's opening myself.

**Who did what**
- **Me:** wrote the new opening, chose what to cut, and caught the false sentence.
- **Claude Code:** ran the test and updated this log.

### 2026-11-01, later: Stronger examples for the post

**Why:** I found the post's examples too weak, an `operationId` on every operation and no trailing slash, and asked for ones that fit its two opening questions.

**Result,** from a throwaway clone with one mistake at a time in the public spec (`redocly lint`, using `recommended-strict`):

| Mistake | Rule that failed | Docs (`npm run gen`, `docusaurus build`) |
|---|---|---|
| None (control) | None | Built, 10 reference pages |
| Two operations share an `operationId` | `operation-operationId-unique` | **Built with no error, but 9 reference pages** |
| Path parameter renamed, so it no longer matches its definition | `path-parameters-defined` | Built, 10 reference pages |
| Security scheme that doesn't exist | `security-defined` | Built, 10 reference pages |
| No success response | `operation-2xx-response` | Not built |
| No error response | `operation-4xx-response` | Not built |
| No summary | `operation-summary` | Not built |
| Tag with no description | `tag-description` | Not built |
| Example that contradicts its schema | `no-invalid-media-type-examples` | Not built |
| Operation uses a tag the spec doesn't declare | None: lint passes | Not built |

- The site generates each page's file name from the `operationId`, so two operations sharing one leave one of them without a page. `search-users.api.mdx` was missing in this run. I didn't check which operation's content `get-current-user.api.mdx` ended up with.
- This is the only mistake tested so far that loses content with no error, so it's the strongest example for the post.

**Who did what**
- **Me:** rejected the first examples and rewrote the paragraph about the test.
- **Claude Code:** chose the candidates, ran the test, and updated this log.

### 2026-11-01, later: Contract tests in CI

**What changed** (on the `contract-tests-ci` branch):
- `tests/capture.mjs` exits 1 if a case doesn't get its expected status. Before, it printed `DIFF` and exited 0, so CI wouldn't have noticed.
- `tests/validate.mjs` fails on a field the schema doesn't list. The published spec stays open, so the API can still add fields without breaking clients.
- `.github/workflows/spec.yml` has a second job, **Contract tests**.

**Decisions**
- **Fresh captures, as well as the committed ones.** The committed captures can't show a change to `api/`, so checking only those would pass whatever the code did.
- **The strict check goes in `test:validate`, not a new command,** so nobody has to remember to run it.
- **Ubuntu 24.04 for this job, not `ubuntu-latest`.** MongoDB 6.0's download is the Ubuntu 22.04 build on every newer release, and `ubuntu-latest` can move to a release that build doesn't run on.
- **The MongoDB download is cached,** so an outage at mongodb.org can't fail a required check.

**Result,** from the job's commands in a fresh clone (`npm ci --ignore-scripts`, Node.js 24.20.0, Ubuntu 22.04):

| Run | `test:capture` | `test:validate` | `test:coverage` |
|---|---|---|---|
| Unchanged, MongoDB not cached (77 s) | Passed | Passed | Passed |
| Unchanged, cached, twice (59 s and 60 s) | Passed | Passed | Passed |
| Unchanged, with 3 busy processes on one CPU core (65 s) | Passed | Passed | Not run |
| API: Get a user and Get the current user return `password` | Passed | **Failed:** 9 responses, "has a field the spec doesn't list: password" | Passed |
| API: the same two stop returning `username` | Passed | **Failed:** 9 responses | **Failed:** 217 of 219 fields |
| API: search returns `201`, not `200` | **Failed:** 7 cases | **Failed:** 7 responses | **Failed:** 212 of 219 fields |
| API won't start | **Failed** | Not run | Not run |

- The `password` row is the gap from the entry of 2026-10-30, now closed: that change used to pass all three.
- Adding a field at every depth of every committed capture gave 251 additions: 215 caught, 24 on responses the spec leaves out, and 12 missed. All 12 are inside the 2 free-form schemas for raw database errors, which are open on purpose.
- The committed captures still pass: 165 passed, 0 failed, 18 skipped, and 57 of 57 responses and 219 of 219 fields.

**Limits**
- `test:capture` compares only the status. Other changes show up only if they break a schema, so new wording in a message that the spec doesn't fix as a `const` passes.
- All of these checks see only what the 183 cases trigger.
- A field inside a free-form schema isn't checked.

**Not checked yet:** the job on GitHub. I couldn't test Ubuntu 24.04 or the cache here, and `actionlint` is still blocked, so the first real run is the test.

**Who did what**
- **Me:** asked to move on to this step.
- **Claude Code:** wrote the changes, ran the simulation and the tests in throwaway clones, and updated this log and the other docs.

### 2026-11-02: What each step of the contract job catches

**Why:** I asked how `test:capture` can fail when its job is to run the cases and store the results, and what makes the two pairs of checks different.

**Result,** from the job's commands in a throwaway clone, with one change at a time:

| Change | `test:capture` | New captures: `test:validate`, `test:coverage` | Committed captures: `test:validate`, `test:coverage` |
|---|---|---|---|
| API: the owner check on Delete a post is gone, so anyone can delete any post | **Failed:** 4 cases | Passed, passed | Passed, passed |
| API only: Delete a post returns an extra field | Passed | **Failed**, passed | Passed, passed |
| API and spec both add that field, and the committed captures aren't refreshed | Passed | Passed, passed | **Failed, failed** |

- **`test:capture` knows what should happen in one situation.** Bob deleting Alice's post expects `403` (`post_delete_not_owner`) and got `200`. The two checks only know what's documented for the endpoint: `200` and `403` both are, and another case still returns `403`, so they pass. 2 of the 4 differences are knock-on effects, because the post they use had been deleted.

I also rewrote the workflow's comments and step names, because the old ones didn't explain the difference.

**Who did what**
- **Me:** asked both questions.
- **Claude Code:** ran the test, rewrote the comments, and updated this log.

### 2026-11-02, later: What `test:capture` compares, and why the captures are committed

**Why:** I asked whether `test:capture` checks that earlier results are still returned, whether its failing means the spec has drifted, and whether the captures need to be on GitHub at all.

**What I learned**
- `test:capture` compares each status with the case's `expect`, which was predicted from reading the code. It doesn't look at earlier results or at response bodies, and it never reads the spec (`tests/capture.mjs`), so a failure says the API did something unexpected, not that the spec drifted.
- Checking that earlier results are still returned is a snapshot test, and the project doesn't have one yet.
- The committed captures are evidence, not a baseline: nothing compares new responses with them.

**Numbers**

| Measure | Result | Source |
|---|---|---|
| A new run compared with `tests/captures/v1`, as they are | 171 and 176 of 183 files differ, in two runs | One-off comparison in scratch |
| The same, with IDs, timestamps, durations and `lastFour` masked | 0 of 183 differ | One-off comparison in scratch |
| Size of `tests/captures/v1` | 784 KB, 183 captures | `du`, `ls` |
| Captures that `TESTING.md` cites by name | 109 | `grep` against the folder |
| `test:validate` and `test:coverage` on the committed captures | About 1.3 s together | Timed locally |

**Why they stay committed for now:** the spec's overview says "Every status code and example comes from a captured response", and `TESTING.md` cites 109 captures by name, so readers can check the evidence without running anything. The cost is that a refresh changes nearly every file, because IDs and timestamps change.

**Who did what**
- **Me:** asked the questions, including whether the captures should be committed.
- **Claude Code:** measured the numbers, looked up what teams do, and updated this log.

### 2026-11-02, later: What each contract check can see, and a claim in the overview

**Why:** I asked whether the test in `test:capture` is needed for contract testing, and whether readers of the API docs get any value from "Every status code and example comes from a captured response".

**Result 1,** from a throwaway clone with one API change at a time. The snapshot comparison is a trial script in scratch that compares new captures with `tests/captures/v1`, with IDs, timestamps, durations and `lastFour` masked. It isn't in the repo.

| API change | `expect` in `test:capture` | `test:validate` | `test:coverage` | Snapshot comparison |
|---|---|---|---|---|
| None (control) | Passed | Passed | Passed | Passed: 0 of 183 differ |
| Anyone can delete any post | **Failed** | Passed | Passed | **Failed** |
| A read-only key can write | **Failed** | Passed | Passed | **Failed** |
| Delete a post returns `200` but deletes nothing | **Failed** | Passed | Passed | **Failed** |
| Search ignores the term and returns everyone | Passed | Passed | Passed | **Failed** |
| A documented error message is reworded | Passed | Passed | Passed | **Failed** |

- Claude Code picked these five changes, so this isn't a catch rate.
- Each one makes the docs wrong, and `test:validate` and `test:coverage` passed all five. They check the shape of a response, not whether it's right for the situation.
- The checks form a chain. The snapshot compares the API with the committed captures, `test:validate` and `test:coverage` compare the captures with the spec, and `expect` stops a bug being saved when the captures are refreshed.

**Correction:** the previous entry says a `test:capture` failure means "the API did something unexpected, not that the spec drifted", and Claude Code told me `test:validate` and `test:coverage` are the checks that detect drift. That was too strong. They detect drift in shape only, and a failed `expect` usually means the API and the docs now disagree, though it can't say which is wrong.

**Result 2,** from comparing the spec's 110 examples with the committed captures, in a one-off script:

| Examples | Count |
|---|---|
| Identical to a capture of the same operation (and status, for responses) | 78 |
| Identical to a capture of another operation: shared error examples | 20 |
| Edited: 7 shortened HTML error pages, 4 with a sample value in place of a redacted secret, 1 timeline trimmed from 5 posts to 2 | 12 |

- The status half of the claim is checked: `test:coverage`, 57 of 57. No script checks the examples (`grep` for "example" in `tests/validate.mjs`, `tests/coverage.mjs` and `tests/spec.mjs` finds nothing).
- The sentence is about how the docs were made, so it helps someone reviewing the work, not someone calling the API. `README.md` already says the spec was "written from captured responses".
- This removes one of the reasons in the previous entry for committing the captures. `TESTING.md` still cites them, and a snapshot comparison would need them as its baseline.

**Not decided yet:** adding the snapshot comparison to the job, and removing the sentence from the overview.

**Who did what**
- **Me:** asked both questions.
- **Claude Code:** ran the API changes and the comparison, and updated this log.

### 2026-11-03: Narrowing step 3 to contract testing

**Decision:** I didn't see the need for `test:capture` failing on a status difference or for a snapshot test, and I want this step to be only contract testing: does the API match the spec? Neither is in the job. This replaces the plan in the Phases table and the suggestions in the entries of 2026-11-02.

**What changed**
- `tests/capture.mjs` is back to the committed version. It runs the cases and saves the responses. It still prints `DIFF` for an unexpected status, but exits 0.
- The **Contract tests** job has three steps: `test:capture`, then `test:validate` and `test:coverage` on those captures.
- The step that checked the committed captures is gone. They stay in the repo as evidence, and `npm run test:validate` and `npm run test:coverage` still read them locally.
- The strict check for fields the spec doesn't list stays, in `tests/validate.mjs`.
- The sentence in the overview hasn't changed. That's still undecided.

**Result,** from the workflow's own `run` steps in a throwaway clone, stopping at the first failure as GitHub does:

| Change | `test:capture` | `test:validate` | `test:coverage` | Job |
|---|---|---|---|---|
| None | Passed | Passed | Passed | Passes |
| API returns a field the spec doesn't list (`password`) | Passed | **Failed** | Not reached | Fails |
| API stops returning a required field (`username`) | Passed | **Failed** | Not reached | Fails |
| Search returns an undocumented status (`201`) | Passed | **Failed** | Not reached | Fails |
| Spec documents a field the API never returns (`nickname`) | Passed | Passed | **Failed** | Fails |
| API won't start | **Failed** | Not reached | Not reached | Fails |
| Anyone can delete any post | Passed | Passed | Passed | Passes |

**Known limit:** the last row. The job checks the shape of each response, so a documented status in the wrong situation passes. `DIFF` shows in the step's log, but nothing fails.

**Not tested yet:** Ubuntu 24.04 and `actions/cache`, as in the entry of 2026-11-01. The first run on GitHub is the real test.

**Who did what**
- **Me:** decided to keep this step to contract testing, and had questioned the committed-captures step on 2026-11-02.
- **Claude Code:** undid its change to `tests/capture.mjs`, removed the committed-captures step, ran the job, and updated the docs and this log.

### 2026-11-03, later: A rule for what goes in this log

**Decision:** I found this log getting too long, and most questions I ask to understand the code or configuration don't belong in it. From now on, a question is logged only through what it changed, and each entry is about 15 lines (`CLAUDE.md`, "Keeping PROCESS.md up to date").

- Removed: explanations in the entries of 2026-10-24 (on chained tests; now "Validation libraries"), 2026-10-28 ("How API keys are checked") and 2026-11-02 ("What each step of the contract job catches"). Their results and "Who did what" are unchanged, and git history keeps the full text.
- Kept: the 2026-10-24 entry on how API docs workflows work at companies, which the entry of 2026-10-25 says stays for interviews, and "What `test:capture` compares", which holds numbers and a claim the next entry corrects.

**Who did what**
- **Me:** decided to stop logging questions about the code and configuration.
- **Claude Code:** suggested the rule and the cuts, and made them.

### 2026-11-04: Contract tests on GitHub

**Result,** from GitHub's API: the two runs, the commit statuses, the cache list and the rules for `main`.

| Run | Lint the spec | Contract tests | `test:capture` step |
|---|---|---|---|
| Pull request #3 (`52eee02`) | Passed, 12 s | Passed, 78 s | 59 s |
| Push to `main` after the merge (`6d64862`) | Passed, 11 s | Passed, 75 s | 59 s |

- The contract job ran on Ubuntu 24.04, the open question in the entries of 2026-11-01 and 2026-11-03.
- Each run saved the MongoDB download to the cache (40 MB), once for the pull request and once for `main`. Neither run found a saved copy. Pull requests can use `main`'s cache, so the next one should be the first to.
- Netlify canceled the preview for pull request #3, as planned.
- The rules for `main` require both "Lint the spec" and "Contract tests".

**Who did what**
- **Me:** published the branch, opened pull request #3, merged it, and added "Contract tests" to the ruleset.
- **Claude Code:** checked the runs, the cache, Netlify's status and the ruleset through GitHub's API.

### 2026-11-04, later: Finding 29, and a wrong sentence in the public reference

**Why:** while answering my question about headers, Claude Code noticed that `auth_other_scheme` (`Token <token>` returns `200`) wasn't a finding.

- An API key works with `Bearer`, `Token`, `Basic` or `x` in front (`200`), and fails only with nothing in front (`401`). Checked by hand against `npm run dev`; no case yet.
- The public reference said a key with "no `Bearer` in front" returns `401`. It now says a header that holds only the key does. As with finding 3, the other words aren't advertised, so requiring `Bearer` later breaks nothing the docs promise.
- Added: finding 29 in `TESTING.md`, a documentation entry in `CHANGELOG.md`, and two "Not tested yet" rows: a key with another word in front, and request bodies that aren't JSON.
- **Correction:** Claude Code told me the spec didn't mention this behaviour, and that every case sends JSON. The full spec explains it for access tokens, and `register_form_encoded` sends a form-encoded body.

**Who did what**
- **Me:** asked what contract tests check in request and response headers.
- **Claude Code:** found the gap, checked the API by hand, and made the changes.

### 2026-11-04, later: The overview's sentence about captures

**Decision (mine):** remove "Every status code and example comes from a captured response" from the overview, as Claude Code suggested on 2026-11-02. It describes how the docs were made, which helps someone reviewing the work but not someone calling the API, and `README.md` already says the spec was written from captured responses. The comment in `docs/src/theme/ResponseExamples/index.js` keeps the claim, because it explains to a developer why the made-up examples are hidden.

### 2026-11-04, later: Pull request #4 on GitHub

**Result,** from GitHub's API:
- Both checks passed. The contract job took 71 s and used `main`'s cache for the first time: that cache was last used during the run, and no cache was saved for the pull request. `test:capture` still took 57 s, so the cases take the time, not the download.
- I force-pushed to drop an unpublished commit. Netlify built the preview for the first push (`b14ff40`) and canceled it for `e5c7388`, correctly: `docs/` and the public spec were the same in both.

**Who did what**
- **Me:** published the branch, force-pushed, and merged pull request #4.
- **Claude Code:** checked the runs, the cache and Netlify's statuses.

### 2026-11-04, later: Schemathesis, run by hand

**Result,** from Schemathesis 4.33 against `npm run dev` and the public spec, with alice's read-and-write key:

| Run | Test cases | Failures |
|---|---|---|
| Defaults | 423 | 5 server errors, 1 undocumented status, 6 wrong responses to an undeclared method |
| Continuing past failures, `405` check off | 757 | The same 5 server errors and the undocumented status |

- **New:** unfollow returned `500` for an unknown ID, a status the spec didn't document. No case had sent it one.
- **Known:** the 4 documented `500`s (finding 8), `404` instead of `405` (finding 26), and connection errors from the unlike crash (finding 6).
- Reading its responses, Claude Code also found that like's `500` description left out invalid IDs.
- What it tested, from its per-request record: authentication (20 requests without a key, all `401`), invalid requests and response schemas. Its rule for accepting valid requests counts `403` as accepted, so it proves little here, and it returned only 33 of the 39 documented public responses: the 6 scope `403`s need a key with one scope.

**Decision (mine):** keep Schemathesis out of CI, and run it by hand after API changes. One gap doesn't justify the exceptions CI would need, and a rule for the cases (an unknown-ID and an invalid-ID case for every operation that takes an ID) closes this kind of gap. Revisit at 2.0.0, when most of the documented `500`s go.

**Who did what**
- **Me:** asked what it tested and whether it could replace the scripts, and made the decision.
- **Claude Code:** ran it and analysed the results.

### 2026-11-05: An unknown-ID and an invalid-ID case for every operation that takes an ID

**What changed**
- 5 cases: unfollow with an unknown and an invalid ID, like with an invalid ID, list a user's posts with a valid ID that matches no user, and an API key with `Token` in front (finding 29).
- The spec documents unfollow's `500`, and like's `500` covers invalid IDs. `TESTING.md` has them in finding 8, and `CHANGELOG.md` has a documentation entry.
- The README shows how to run Schemathesis by hand, and `.gitignore` ignores its cache.

**Result**
- `npm run test:capture`: 188 cases, all as expected, 1 restart (the unlike crash).
- Before the spec change, `test:validate` failed both unfollow captures: "status 500 isn't documented".
- The remapping changed 45 values in the spec (18 distinct IDs, timestamps and key endings), with no conflicts. Every ID, timestamp and key ending left in the spec appears in a new capture.
- After: `test:validate` 170 passed, 0 failed; `test:coverage` 58 of 58 responses and 221 of 221 fields.
- The README's Schemathesis command, run as written: 670 test cases, and only the failures the README says to expect.

**Who did what**
- **Me:** approved the batch.
- **Claude Code:** wrote the cases and the remapping script, refreshed the captures, updated the docs, and ran the checks.

### 2026-11-05, later: Reasons for my decisions

**Decision (mine):** Claude Code asks for the reason behind each of my decisions and records it with the decision (`CLAUDE.md`, "Keeping PROCESS.md up to date"), so I can remember why I made it and rethink it if the reason doesn't hold. The first one recorded is the test-time check, in the entry of 2026-10-30.

### 2026-11-20: Who the docs are for, the quickstart's plan, and the public endpoints

Decisions made between 2026-11-05 and today, before building step 4.

| Decision (mine) | My reason |
|---|---|
| The docs are for developers who already know how APIs work (intermediate level). `CLAUDE.md` lists what they know and don't | "I just felt that is the appropriate skill level for developers wanting to integrate with the API." |
| The reader is a developer automating their own account: "your code uses weConect as you", as the overview says | I asked whether that's realistic. Mastodon and Reddit offer the same kind of personal API, so I confirmed it |
| The quickstart has its own page | "It makes more sense to me. I feel it's the standard for a quickstart to have its own page." GitHub's REST docs do the same |
| Doc Detective tests it; a script if it can't | I want "the one that don't drift and ensure the quickstart always works". It runs the steps on the page itself |
| curl only for now | Other languages come when I generate an SDK from the spec |
| Steps: get the key from `npm run dev`, get the current user, publish a post, see it on the timeline | My idea was get the key, publish, and get the post. Create a post needs your user ID, which an API key can only get from Get the current user, and Get a single post isn't public |
| Public endpoints need a strong use for that reader | "I don't want to add endpoints more than I can manage." |
| Deprecate like, and remove it from the public API in 2.0.0; the app keeps it | Liking from a script has little use for that reader. Removing a documented endpoint is breaking, so it's deprecated first, as Claude Code suggested |
| Like is deprecated in step 9's 1.1.0, not in a release of its own | I left it to Claude Code: "whichever is best in the context of learning". Its reason: one minor release then teaches both an addition and a deprecation, and like's whole life shows across the planned versions, deprecated in 1.1 and removed in 2.0. A release now would hold only the deprecation and get no post |
| Exactly 10 public endpoints: Get a single post becomes public in like's place. Plus an `after` filter in step 9, which adds no endpoint | "I will prefer that whole number," and Get a single post "might be useful for people who want to build a system to know how a particular post is doing." I first chose 9 the same day |
| Get a single post goes public in 2.0.0, when like is removed. Claude Code suggested 1.1.0 | "To keep the endpoints at 10." |
| Step 9 drops suggested people | Its use for that reader is weak, as Claude Code said, "and to prevent the endpoints from exceeding 10" |

**Who did what**
- **Me:** made the decisions above.
- **Claude Code:** researched the options, suggested the purpose, the steps and the deprecation, and recorded the decisions.

### 2026-11-20, later: Get a single post returns `404` and `400`

**Decision (mine):** fix it now, although it goes public only in 2.0.0, where breaking fixes are allowed anyway: "Can't think of a reason why it shouldn't be done now if it can." Claude Code noted that nothing calls it, and that step 11 has less to do.

**What changed**
- `api/routes/posts.js`: an unknown post returns `404 "Post not found"`, not `200` with `data: null` (finding 12). An invalid ID returns `400 "Invalid post ID"`, not `500` (finding 8).
- The route checks IDs with `/^[0-9a-f]{24}$/i`. A first version used `ObjectId.isValid()`, as `keys.js` does, but finding 28 says that accepts any 12-character string, so a new case, `post_get_12_char_id`, covers it.
- 2 cases expect the new statuses. Only the 3 changed captures and the report were replaced, so the other 186 kept their IDs and the spec's examples needed no remapping. The spec doesn't list this endpoint, so it didn't change.
- `TESTING.md` marks finding 12 fixed and updates findings 8 and 28; `CHANGELOG.md` has an entry.

**Result**
- `npm run test:capture`: 189 cases, all as expected, 1 restart (the unlike crash). The other 186 returned the same statuses as the committed captures.
- `test:validate` 170 passed, 0 failed, 19 skipped; `test:coverage` 58 of 58 responses and 221 of 221 fields; `lint:spec` passes.

**Who did what**
- **Me:** approved the fix.
- **Claude Code:** suggested it, made it, added the case, ran the checks, and updated the docs.

### 2026-11-20, later: The quickstart page and its Doc Detective test

**What changed**
- `docs/content/quickstart.md`, after the overview in the sidebar: start the API, save the key, get the current user, publish a post, see it on the timeline. The examples come from a passing run. The overview's "Try it locally" now links to it.
- `tests/docs/`: Doc Detective 5.3.1 in its own package, so readers' `npm install` doesn't download it. One rule runs each `bash` block as written; hidden steps in HTML comments start the API, read the key from its output, and check each response. `npm run test:quickstart`, and a third CI job, **Quickstart test**.

**Result**

| Check | Result |
|---|---|
| `npm run test:quickstart` | 8 of 8 steps, about 5 seconds, no processes left running |
| Deliberate breaks, in a throwaway worktree | Timeline order (API): caught. Single quotes with `${NAME}` (page): caught, with the API's real `403`. Single quotes with `$NAME`: passed, so the page uses `${NAME}` |
| `cd docs && npm run build` | 15 pages; the hidden steps don't appear on the page; checked at 1280 px and 390 px |

**Problems**
- A background step returns no output, so the test pipes `npm run dev` through `tee` to a log and reads the key from it.
- `npm --prefix tests/docs` dropped nvm's Node from `PATH`, so `npm run dev` ran on the system's Node 12 and failed. The script `cd`s into the folder instead.
- Doc Detective 5.4 and later need Node 24.22.1; this machine has 24.20.0, so 5.3.1 is pinned.
- I found that the overview's link opened the live site, where the quickstart doesn't exist until it's deployed. It's now relative (`/quickstart`), so it works locally, on deploy previews and on the live site, and the build checks it.

**Who did what**
- **Me:** chose the page, the tool, curl only, the reader and the steps (entry above).
- **Claude Code:** read Doc Detective's schemas and code to design the test, wrote the page and the test, ran the breaks and checks, and updated the docs.

*(Added 2026-11-21: I read the quickstart and followed its steps in a terminal. Two changes came from that: the prerequisites now say why the shell matters, and the note that the API returns compact JSON was cut, since this audience expects formatted examples.)*

### 2026-11-21: The overview's sections in the sidebar

| Decision (mine) | My reason |
|---|---|
| The overview's main sections, Authentication, Errors and IDs, appear in the sidebar under Introduction | "Readers can easily know where the authentication information is and will see a familiar pattern." Stripe's API reference is one example of that pattern |
| Sidebar entries link to headings on the overview, not to separate pages | As Claude Code recommended: the text stays in the spec, so the downloaded spec keeps it, and it's three sidebar entries |
| Keep IDs | As Claude Code suggested: the 12-character rule is a weConect quirk that misleads readers. I hit it in Postman (finding 28) |
| Fold Request bodies into Errors, and Browser requests into Authentication | As Claude Code suggested: this audience knows their basics, so each keeps only its weConect-specific point. Stripe's Authentication section also warns against keys in client-side code |
| Authentication errors become part of Errors | As Claude Code suggested: a reader with a `401` looks in Errors. Stripe lists its `401` and `403` there |
| An "Endpoints" heading above Users, Follows and Posts in the sidebar | "For clearer separation" between the pages you read first and the endpoint reference. Claude Code added that step 5's guides and step 8's tutorial will need it too |
| The heading says "Endpoints", not "Reference" or "Core Resources" | "As it's clearer." Stripe's "Core Resources" sits beside other groups, such as Payment Methods, and weConect has only one group |

**What changed:** the spec's overview, `docs/sidebars.js`, `onBrokenAnchors: 'throw'` in `docs/docusaurus.config.js`, and the heading's style in `docs/src/css/custom.css`.

**Result**
- `npm run lint:spec` passes, and `cd docs && npm run build` passes with the stricter anchor check, so the site had no other broken anchors.
- With the IDs link pointing to `#idz`, the build fails, listing the broken anchor on every page.
- Screenshots at 1280 px in light and dark mode. The heading's top margin needed two classes to beat Infima's `.menu__list-item:not(:first-child)` rule.

**Who did what**
- **Me:** asked for the sidebar and the Endpoints heading, questioned four of the overview's sections, and made the decisions.
- **Claude Code:** checked Stripe's Authentication and Errors sections, suggested the changes, made them, and ran the checks.

### 2026-11-22: The how-to guides' plan

weConect has no users, so there are no support tickets or analytics to show which guides readers need. Instead, I suggested reviewing what similar social apps document. Bluesky, Mastodon and X all document posting, following, timelines, looking up users and pagination.

| Decision (mine) | My reason |
|---|---|
| Two guides, as planned on 2026-10-30: "Find people and follow them" and "Show a feed with author names" | "Because it's closest to what Bluesky documents": its tutorials include "Following and unfollowing" and "Viewing feeds". X documents follows and timelines too |
| The guides' code is JavaScript: Node.js and its built-in `fetch`, one language for now. This changes "curl only for now" (2026-11-20), which was for the quickstart; the quickstart stays curl | "Because it's common among the social media app docs and I will prefer to use only one for now." It's also my personal preference. X's guides show curl, Python and JavaScript; Bluesky's show Python and TypeScript. I had questioned curl, since developers rarely use it in their own code |
| Doc Detective tests the guides, as it does the quickstart | "To prevent drift." |
| Each guide links to the quickstart's "Start the API" and "Save your API key" sections, instead of a separate setup page | "It's short and it's temporary": once the API is deployed, setup becomes creating a key in the app |
| Titles follow Google's style: they start with a bare infinitive, such as "Create an instance". Diátaxis suggests "How to…" | "I will prefer to stick with Google style guide across all my personal documentation works." |
| A "Guides" heading in the sidebar, styled like Endpoints | "I believe using Guides is more common than How-to Guides." Of six sites Claude Code checked, Google Cloud and Docusaurus use "Guides", Django "How-to guides", and GitHub Actions "How-tos" |
| The guides don't use like, and there are only two | As Claude Code suggested: like is deprecated in 1.1.0, and each guide is another page to test and keep correct |

**Who did what**
- **Me:** asked how teams choose guides and languages, suggested reviewing other social apps' docs, questioned curl, and made the decisions.
- **Claude Code:** read Bluesky's, Mastodon's and X's docs, the naming rules of Diátaxis and Google, and Doc Detective's schema for running JavaScript; suggested options; and recorded the decisions.

### 2026-11-22, later: The two how-to guides and their tests

**What changed**
- `docs/content/guides/`: "Find people and follow them" and "Show a feed with author names". Each builds one Node.js script, explains the cases the API leaves to the reader, and shows the output from a passing run. A Guides heading sits above them in the sidebar.
- `scripts/dev.mjs`: a third sample user, carol, with a post, whom alice doesn't follow. The quickstart's example output lists her, and the quickstart links to the guides.
- `tests/docs/`: a second rule saves each `javascript` block to the file named in its title. Each page starts a fresh API in hidden steps, so every page starts from the same data a reader has. `test:quickstart` became `test:docs`, and the CI job **Quickstart test** became **Docs test**.

**Result**

| Check | Result |
|---|---|
| `npm run test:docs` | 3 pages, 23 of 23 steps, about 15 seconds, nothing left running |
| Deliberate breaks, on copies of the pages | The follow script sending `{ id }` instead of `{ userId }`: caught, with the API's `400`. The feed script without its sort: caught at the output check |
| `cd docs && npm run build` | 17 pages, with the link and anchor checks; screenshots at 1280 px in light and dark mode, and at 390 px |

**Problems**
- The first version used `before` and `after` in each guide's test comment to start and stop the API. They never ran: Doc Detective 5.3.1 applies them only to tests in YAML or JSON files. The guides passed anyway, because the quickstart's API was still running; the feed guide's output gave it away, with the quickstart's post and carol in it. Each page now starts its own API.
- Doc Detective resolves paths relative to each page by default, so one rule couldn't serve pages in two folders. `relativePathBase: cwd` makes them relative to `tests/docs/`.
- Code lines wider than about 72 characters scrolled sideways in the screenshots, so the scripts are wrapped.

**Who did what**
- **Me:** approved the outline and the third sample user.
- **Claude Code:** read Doc Detective's code to design the test, wrote the guides and the test, ran the breaks and checks, and updated the docs.

### 2026-11-23: The guides in steps

I asked why each guide's code was one block. Claude Code had chosen one block for the test, not the reader: the test ran the block as written, and no line appeared twice on the page. Diátaxis says "the fundamental structure of a how-to guide is a sequence", and Google's style guide says "use one step for each action". Google's style guide sets no length for a code block, only "Wrap lines at 80 characters"; the guides wrap at 72.

| Decision (mine) | My reason |
|---|---|
| Split each guide's code into steps, one part of the goal per step, instead of one script in one block. The steps' blocks add up to one file, which the test runs, so no line appears twice | "Is easier to read and follow than one big block of code." |
| No setup step, request helper, or shared constants: each block calls `fetch` directly, with the full URL and the key, and can be copied on its own | "I don't see a need for an initial setup or helper in a how-to, unless it's something complex or needed." A reader "has their own code setup, is looking for a solution to a problem and will probably skim through the page", so each step should give "a direct answer instead of starting with an initial setup". The cost: the URL, the key header and the error check repeat in every block |
| No file name on the code blocks. "Run the code" names the file once | Follows from the reason above. I'd preferred titles to naming the file in every step's text, as Claude Code first suggested. Claude Code agreed, and pointed out that a reader with their own code puts it in their own files, so the file name and the `.mjs` extension matter only to someone running the code as it is |
| Keep "Run the code", with the output | As Claude Code suggested: Google's Technical Writing Two course says "Good documents explain how to run sample code" and suggests "describing the expected output or result". It's also where the reader sees the steps work |

**What changed**
- "Find people and follow them": Find a user's ID by their username, Follow a user, Get your username, Follow everyone on your list, and Run the code.
- "Show a feed with author names": Get the timeline, Get each author once, Sort the posts and print them, and Run the code. The authors are fetched one after another instead of in parallel, so the "once" is one visible line: `if (usernames.has(post.userId)) continue;`.
- `tests/docs/`: the JavaScript rule adds each block, in order, to the file that a hidden step names (`DOCS_FILE`), instead of the file in each block's title. The hidden step also deletes the files earlier pages made. A page with JavaScript blocks and no such step fails at its first block, with a message saying so.

**Result**

| Check | Result |
|---|---|
| `npm run test:docs` | 3 pages, 30 of 30 steps, about 8 seconds, nothing left running |
| Deliberate breaks, on copies of the pages | `{ id }` instead of `{ userId }`: caught, with the API's `400`. The feed without its sort: caught at the output check. A guide without the step that names its file: caught at its first block |
| `cd docs && npm run build` | Passes, with the link and anchor checks; the hidden steps don't render |

**Who did what**
- **Me:** asked why the code was one block, whether Google's style guide sets a length for code blocks, why `.mjs`, and whether a how-to needs file names and a run step; chose steps, direct `fetch` calls, and no setup.
- **Claude Code:** explained that one block had been a choice for the test; checked Diátaxis, Google's style guide and its Technical Writing Two course, and how Node runs a `.js` file that uses `await` outside a function; rewrote both guides and the test rule; ran the breaks and checks; and updated the docs.

### 2026-11-29: The post ideas removed

Removed this file's "Post and portfolio ideas" section, 23 ideas that Claude Code had added since the project began, and the two lines in `CLAUDE.md` that told it to keep adding them. The step-by-step posts in the Phases table are unchanged.

**Decision (mine):** remove them. "I haven't approved them. They are AI suggestions."

**Who did what**
- **Me:** pointed out that the ideas weren't mine or approved, and agreed to remove them.
- **Claude Code:** had written the list and recommended posts from it as if it were mine; noticed that it was public, proposed removing it, and made the change.

### 2026-11-29, later: AI readers moved to step 7

| Step | Before | Now |
|---|---|---|
| AI readers | 10 | 7 |
| Sandbox | 7 | 8 |
| Tutorial | 8 | 9 |
| Version 1.1.0 | 9 | 10 |

The other steps keep their numbers. In entries before this one, "step 9's 1.1.0" is now step 10, and "step 8's tutorial" is now step 9.

I decided to move it earlier. Claude Code suggested the place: after Vale, so the Markdown pages are made from pages that follow the style guide, and before the sandbox, because nothing in the step calls the API.

Also corrected the status of step 5, which still said the guides weren't merged (pull request #8, merged 2026-11-27).

**Who did what**
- **Me:** decided to move the step earlier, asked whether the API should be deployed first, and agreed to the order.
- **Claude Code:** suggested the order, noticed step 5's status, and updated this file.

### 2026-11-29, later: The docs' addresses and icon

Checked the live site against Google's and Bing's guidance for site owners. Docusaurus builds `quickstart/index.html` by default, and Netlify redirects `/quickstart` to `/quickstart/` for a page built that way, but the canonical tags, the sitemap and the links all say `/quickstart`. The site also had no icon, so Netlify served one of its own at `/favicon.ico`.

**What changed**
- `trailingSlash: false` in `docs/docusaurus.config.js`, so pages are built as `quickstart.html`. Netlify serves that at `/quickstart`, and redirects `/quickstart/` to it ([Netlify's support guide](https://answers.netlify.com/t/support-guide-how-can-i-alter-trailing-slash-behaviour-in-my-urls-will-enabling-pretty-urls-help/31191)).
- The sitemap leaves out the root, which redirects to the overview.
- The icon is the app's, from `web/public/`.

**Result**

| Check | Before: the live site, with `curl` | After: `cd docs && npm run build`, on a local server with Netlify's rules |
|---|---|---|
| Addresses in the sitemap that redirect | 18 of 18 | 0 of 17 |
| Canonical addresses that redirect | 17 of 17 | 0 of 17 |
| Pages with an icon | 0 of 17 | 17 of 17 |

Not checked on Netlify yet: check the deploy preview before merging. Don't expect more search traffic from this. Google says that [one version redirecting to the other is fine](https://developers.google.com/search/blog/2010/04/to-slash-or-not-to-slash), and asks for the preferred one in links and sitemaps.

**Found, not fixed:** on all 10 endpoint pages, the parameters, fields and examples aren't in the HTML until JavaScript runs ("Create a post" has 114 words in `<main>` with `curl`, and 791 in headless Chrome), which matters for step 7. 6 pages' descriptions stop mid-sentence, and 3 are one word. The root redirects with a `302`.

**Who did what**
- **Me:** asked what the redirects do to search engines and AI tools, and told Claude Code to fix the addresses and the icon.
- **Claude Code:** found the problems, chose the fix, made it, and ran the checks.

### 2026-12-03: Step 6's plan and the Vale baseline

I suggested studying mature open-source docs' style guides before writing weConect's, using my research list of companies. Claude Code read their style guides and Vale setups, and suggested using them as a guide rather than a model. Of 40 repos with a Vale config, none uses a View, which is how Vale checks an OpenAPI spec's descriptions. Some block merges on alerts; others only comment (`vale-configs-2026-11-29.csv`, outside this repo).

**Decision (mine):** study them first, "to see how they do theirs and follow their approach or use them as a guide."

**The plan**, as Claude Code suggested it: a Vale survey with the unchanged Google package, then the existing rules, the reference guides, the style guide, Vale set up to match it, fixing the docs, and the CI job. I asked whether the guide should be written and applied before running Vale. That showed the plan had no step for fixing the docs, so one was added.

**The baseline:** Vale 3.29.0, its built-in style and the Google package v0.7.2, unchanged, at every level. It checked the quickstart, the 2 guides, the full spec through Vale's OpenAPI View, the README and the changelog. The config and the report, with every alert, are outside this repo.

| | Errors | Warnings | Suggestions | Total |
|---|---|---|---|---|
| 3 pages | 14 | 4 | 2 | 20 |
| Full spec | 22 | 1 | 42 | 65 |
| `CHANGELOG.md` | 8 | 5 | 37 | 50 |
| `README.md` | 13 | 2 | 30 | 45 |
| All | 57 | 12 | 111 | 180 |

All 57 errors are spelling, 43 of them on words a vocabulary fixes, such as weConect and unfollow. The Google package's own rules raised no errors. Claude Code sorted the alerts, and I haven't reviewed its sorting yet: 6 to fix, 55 to decide in the style guide, 45 for a vocabulary, and 74 judgment calls or rules that don't fit. Vale flagged none of the known inconsistencies: placeholders are in code, which Vale skips, and "endpoint" and "operation" are both correct words.

Claude Code first left out `README.md` and `CHANGELOG.md`, checking only what the site publishes. When I asked why, it added them. The overview links to the changelog, so the docs' readers reach it.

**Decision (mine):** the style guide covers the README too. "The README is part of the docs/project and people read it." Claude Code recommended covering the changelog as well.

**Who did what**
- **Me:** suggested studying mature style guides with my research list, asked whether the guide should come first, agreed to the plan, installed Vale, and asked why the README and changelog weren't checked and for them to be included with the others.
- **Claude Code:** read the repos' style guides and Vale configs, suggested the plan, wrote the baseline's config, ran it, and sorted the alerts.

### 2026-12-03, later: The existing writing rules

Step 2 of step 6's plan: the writing rules already in `CLAUDE.md` and `PROCESS.md`, each traced to its source and to what checks it. The list is outside this repo (`existing-rules-2026-12-03.md`).

| | Rules |
|---|---|
| Found | 43 |
| My decisions, recorded with a reason or approval | 22, and 2 in part |
| Checked automatically: the docs test, contract tests, Redocly, the docs build, or the site's code | 18 |
| Checked only by review | 25 |

No rule names a word except "like", and nothing checks wording. Where no rule exists, the files mostly agree, with a few splits: "access token" 17 times and "login token" 3, "log in" 13 and "sign in" 1, "endpoint" 33 and "operation" 3 (counted in the 3 pages, the full spec, the README and the changelog). The placeholders and "log in" conflict with Google's guide. Redocly's `recommended-strict` fails a missing operation summary or tag description, but not a missing operation description (tested on a copy of the spec).

**Who did what**
- **Me:** asked for step 2.
- **Claude Code:** collected the rules, traced each one, counted the terms, tested Redocly's rules, and listed 14 decisions waiting for step 4.

### 2026-12-03, later: The reading list

Step 3 of step 6's plan. I had already read the style guides, so the reading list points to the sections that bear on each of the 14 decisions: what weConect does today, what Google says, and what 10 other guides decided. It's outside this repo (`reading-list-2026-12-03.md`).

| 9 guides compared with Google on 13 decisions (Claude Code's reading, in the reading list) | Times |
|---|---|
| Repeats Google | 31 |
| Differs from Google | 15 |
| Decides something Google leaves open | 37 |
| Doesn't cover it | 34 |

All 6 guides that set a placeholder format differ from Google's. New facts for the decisions: Google says not to use the Alice and Bob characters, which makes the sample users a fourth conflict with Google; the app's own pages say "Sign in", where the docs say "log in"; and the public docs never mention JWT. Claude Code rechecked 92 of the researchers' quotes against the sources, and all matched.

**Who did what**
- **Me:** had already read the style guides, and asked for the reading list.
- **Claude Code:** researched Google's guide, 10 others and 3 agent files with five subagents, rechecked their quotes, checked weConect's wording and the app's, and wrote the list.

**Note (2026-12-05):** the guides I'd read myself were about four, including Elastic's, Coder's and Mintlify's. Reading them is when I noticed that some guides repeat their base guide's rules, the question that the reading list's "Why the guides repeat Google" answers.

### 2026-12-03, later: Which rules go in the style guide

I noticed that some of the 43 existing rules aren't about how a page reads. Claude Code suggested a test: a rule goes in the style guide if you need it while writing or reviewing a page and it changes what the reader sees. It stays in `CLAUDE.md` if it's a step that keeps files in sync, a detail of how the site or spec is built, or a fact about the API that will change.

**Decision (mine):** rules 17, 18, 26, 28, 31, 35, 40, 41, 42 and 43 stay in `CLAUDE.md`, where they already are, and out of the style guide. They "don't seem like rules meant to be stated in a style guide."

**Decision (mine):** rules 36 (the docs describe the API, not how the docs were made) and 37 (say exactly when a list is empty) go in the style guide, as Claude Code suggested. They're written only in this log, not in `CLAUDE.md`, so nothing reminds a writer of them, and only review can catch them. Rule 37 goes in as a general rule, with the pattern for descriptions.

The other 31 rules aren't sorted yet, and 3 of them (22 to 24) are decision 14. The sort is in the rules file, outside this repo (`existing-rules-2026-12-03.md`).

**Who did what**
- **Me:** noticed that rules 17, 31, 35, 36, 37 and 40 to 43 don't read like style-guide rules, and that some should stay in `CLAUDE.md`. Agreed with Claude Code's sort.
- **Claude Code:** suggested the test, sorted my nine rules and 18, 26 and 28 with it, made the case for keeping 36 and 37 in the style guide, and recorded the sort in the rules file.

### 2026-12-04: The style guide's decisions, first part

Step 4 of step 6's plan. I answered the 14 decisions, and 2 left over from sorting the rules, in `decisions-2026-12-03.md`, outside this repo. Claude Code checked each answer against the repo, the captures and Google's guide before logging it.

**Decisions (mine)**, with my reasons:

| Decision | My answer | Why, in my words |
|---|---|---|
| 1. Placeholders | Uppercase with underscores, without "YOUR" | Follow the Google style guide |
| 2. "endpoint" or "operation" | "endpoint" | I believe developers are more familiar with this term |
| 3. "publish" or "create" a post | "create" | Easy to understand what it means, unlike "publish", which can mean something else |
| 6. JWT | Spell it out on first use | To follow the Google style guide |
| 7a. Text the reader sends | Code font | To follow the Google style guide |
| 8. Two causes, two error bodies | Two sentences, and one example per cause | Two sentences follow the Google style guide; examples make it clearer, and OpenAPI allows them |
| 9. Finding citations | Out of the changelog and the README, with the change described instead | Readers won't know what a finding is |
| 11. "access token" or "login token" | "access token" | It's more common |
| 12. "log in" or "sign in" | "sign in", in the endpoint's summary too | Follow Google's style guide |
| 13b. `CLAUDE.md` | Points to the style guide, with no copies of its rules | To avoid duplicates |

Claude Code's checks: one example per cause needs no new test cases, because `tests/captures/v1/` already has both causes for the 3 responses that show one (follow, unfollow and like). "endpoint" will need a definition, because 2 paths in `openapi/weconect-v1.yaml` have 2 methods each. Still open: 4, 5, 7b, 10, 13a, 14, 15 and 16.

**Who did what**
- **Me:** answered the decisions, and asked for Claude Code's view on 7b, 10, 14, 15 and 16.
- **Claude Code:** checked each answer, gave its views, and found that the reading list and the sheet understated what renaming the sample users involves: the contract tests use the same names, so every capture would change.

### 2026-12-04, later: The style guide's decisions, second part

**Decisions (mine)**, with my reasons:
- **1:** keep the key's prefix, `wck_API_KEY`. It helps users identify and recognize the key.
- **4a, 4b and 4d:** Google's rules: articles in summaries, descriptions that start with a verb, and field and parameter descriptions that start with "The" or "A". I'd chosen Mintlify for Google's gaps because I thought Claude Code had recommended it. It hadn't, so 4c is open again.
- **5b:** keep alice, bob and carol, as an exception to Google. Renaming them would change the captures too, and that's a lot of changes.
- **Rule 4:** drop the link to MDN's HTTP overview. There's no need for it with this audience.

**Decisions (mine), as Claude Code suggested:** 7b, keep `"Token is invalid"`; 9, drop the changelog's "3 test cases show it" endings too, since they say how the docs were checked; 10, Keep a Changelog wherever Google has no rule; 14, rule 22 in the style guide, and 23 and 24 only in `CLAUDE.md`; 15, the sort as it is, with 9 and 12 written to outlast the local API; 16, the quickstart and guides don't use deprecated operations. The details are in `decisions-2026-12-03.md`.

**Rule 21, measured.** The 72-character limit came from screenshots at one window width. Claude Code built the site and measured how many characters fit on one line of a guide's code block, in headless Chrome with Mac and Linux fonts:

| Window width (px) | 1024 | 1280 | 1366 | 1440 | 1536 | 1920 |
|---|---|---|---|---|---|---|
| Characters that fit | 48 | 68 | 75 | 81 | 88 | 96 |

So 72 prevents scrolling only in windows from about 1,310 to 1,440 px wide. A phone fits 33. Still open: 4c, my reason for 5a (code font for usernames), 13a and 21.

**Who did what**
- **Me:** made the decisions above, and asked Claude Code where the style guide should go.
- **Claude Code:** gave its views, built the site and measured its code blocks, and checked what the write endpoints return.

### 2026-12-04, later: The last decisions

**Decisions (mine):**
- **21:** Google's 80 characters, not 72. I'd keep 72 only if its reason was true, and the measurement showed it holds only for windows about 1,310 to 1,440 px wide.
- **5a:** code font for usernames, for distinction. Google's code-in-text page gives that as a purpose of code font: it "clearly separates the entity from surrounding text."

**Decisions (mine), as Claude Code suggested:**
- **4c:** success responses stay as they are, such as "The post was created." 4 of the 6 write endpoints return only `{"status": "ok"}`, so there's no value to name.
- **13a:** the style guide is `STYLE_GUIDE.md` in the repo's root. It covers files across the repo, and editing it doesn't start a Netlify build.

All 14 decisions are made, in `decisions-2026-12-03.md`. Next: writing the style guide.

**Who did what**
- **Me:** made the last decisions, and asked whether Google has a rule for usernames.
- **Claude Code:** found the rules on Google's code-in-text page that cover usernames.

### 2026-12-04, later: The style guide's first draft

The plan had me writing the style guide. Instead, Claude Code drafted `STYLE_GUIDE.md` from my decisions and the sorted rules.

**Decision (mine):** Claude Code drafts the guide, and I review it. "It will be easier that way than me having to write it myself. Now that you have written it I can review it just like I just did regarding the headings."

**Decision (mine), as Claude Code suggested:** use the headings common across style guides, such as voice and tone, formatting and word list, with the page types together under one heading. I'd asked why the draft didn't. Claude Code had grouped the rules by where they apply, without checking how other guides are organized. It found no standard for structuring a style guide; the closest is The Good Docs Project's template, which defers to a base guide and keeps page types in separate templates. All 7 house guides it checked from the reading list group their language and formatting rules by topic, and keep page-type rules apart. Here the page types stay in the guide, not a separate file, because of decisions 13b and 14.

| Vale 3.29.0 with the baseline's config, on `STYLE_GUIDE.md` | First draft | Restructured |
|---|---|---|
| Alerts other than spelling | 27 | 16, all false alarms: quoted examples, proper nouns, and a two-item list |
| Spelling alerts, all on "weConect" | 13 | 13 |

Claude Code listed 5 points in the draft that I didn't decide: rule 9's new wording, 4c and 4e worded as general rules, bold for endpoint names in the spec, the changelog's heading for documentation updates, and four small additions. Next: my review.

**Who did what**
- **Me:** asked Claude Code to draft the guide, asked why its headings weren't the common ones and whether there's a guide for structuring a style guide, and approved the restructure. I haven't reviewed the rest of the draft yet.
- **Claude Code:** drafted the guide, checked its examples against the spec, pages and sample data, fixed 11 of Vale's alerts, researched how style guides are structured with 3 subagents, and restructured the draft.

### 2026-12-04, later: My review of the style guide draft

I reviewed `STYLE_GUIDE.md` and raised 11 points. Claude Code checked each one against its source, then fixed the guide.

| What I raised | What the check found | Change |
|---|---|---|
| Is "holds" anthropomorphism? | No: Google's rule is about software and hardware | "contains", which is plainer |
| "the" before a product name | Allowed when the name modifies a noun, as in "the weConect app". But Google says not to start a sentence with a lowercase name, and 2 did | Both rephrased |
| No active voice | It's one of Google's main rules | Added, with Google's exception for passive |
| weConect belongs in the word list | — | Added, and "deprecated" too |
| "In particular:" breaks Google's colon rule | It does, and so did 3 more colons | All 4 rewritten |
| The `${NAME}` reason isn't clear | — | Rewritten, with an example |
| The reason for leaving out security bugs | The 2026-10-28 entry gives two: it invites abuse, and it makes the bug part of the contract. The draft gave one | Both reasons |
| Which steps "Before you begin" means | — | Names the setup sections |
| "Steps are easier to read" isn't clear | — | Rewritten |
| Corrections to the reference in the changelog, and `[Unreleased]` | Keep a Changelog calls documentation changes noise, and GitLab's guide gives them no entry | `[Unreleased]` explained. Corrections still open |
| Does `lint:spec` only check summaries? | No: it lints the whole spec with Redocly's `recommended-strict` rules | A table of what each check does |

Vale, with the baseline's config, now gives 14 alerts besides spelling, all false alarms, and 15 spelling alerts on words such as weConect. Still open: corrections to the reference in the changelog, and the points I haven't commented on yet.

**Who did what**
- **Me:** reviewed the draft and raised the 11 points.
- **Claude Code:** checked them against Google's guide, Keep a Changelog, GitLab's guide, Redocly's rule set and this log, with 1 subagent, and fixed the guide. It found the 3 other colons and the 2 sentences, and fixed 2 new Vale alerts.

### 2026-12-04, later: My second review of the style guide

**Decision (mine), as Claude Code recommended:** the changelog keeps only corrections that change what the reference says the API does, such as a status code it didn't list, and leaves out wording fixes. "I will go with your view on the changelog corrections." The view: code written from the old reference may need to change after such a correction, but not after a wording fix. This narrows decision 10b.

I approved 4 points as Claude Code drafted them: rule 9's wording, 4c and 4e as general rules, bold for endpoint names, and the definition of "endpoint". I also asked about 4 passages:

| What I asked | Change |
|---|---|
| What "Of this guide's rules" means | "Two of Redocly's rules are also in this guide" |
| The `${NAME}` bullet is still unclear | Rewritten around the run in `TESTING.md`: a post body in single quotes, and what readers' terminals and the test each do with it |
| "works on its own" or "should work"? | "must work": Google's word list says to "generally avoid" *should*, because it's ambiguous, and to use *must* for a required state |
| Does the changelog need `[Unreleased]`? | Claude Code's draft drops it, because a change goes live when it merges |

Vale, with the baseline's config, still gives the same 14 false alarms besides spelling, and 17 spelling alerts. Still open: whether to drop `[Unreleased]`.

**Who did what**
- **Me:** reviewed the guide again, approved 4 points, chose Claude Code's view on corrections, and asked about 4 passages.
- **Claude Code:** answered, checked Google's word list and Keep a Changelog with 1 subagent, checked that the live docs site already has pull request #10's change, and revised the guide. It made its 2 new passive sentences active.

### 2026-12-04, later: `[Unreleased]` and the guides' rules

**Decision (mine), as Claude Code suggested:** drop `[Unreleased]`. "It makes sense for note keeping prior to releases, but in my case it's not that important. And PROCESS.md already keeps notes." Claude Code's reason: a weConect change goes live when it merges, so no change waits for a release.

**Decision (mine):** the guides' rules no longer mention shared constants, or say that the last step puts the functions together. "I don't want to overly constrain how the how-to guide should be written." Putting the functions together "can read like all the functions should be called in the last step, when in reality, depending on the guide, each step can use the function from a previous step or use previous functions differently." This loosens part of my 2026-11-23 decision.

I asked whether to say instead that following the steps gets readers to the guide's goal. Claude Code suggested it and drafted it: copied in order into one file, the steps' blocks must make a program that does what the title says. It also found that its own "Each step's code block must work on its own" was false for both guides' last steps, which call earlier steps' functions, and narrowed it to the functions that make requests. Both changes wait for my review.

**Who did what**
- **Me:** made the two decisions, and proposed stating the result instead of the last-step rule.
- **Claude Code:** checked the guides' steps and the 2026-11-23 decision, drafted the new rule, and fixed the sentence that the guides' last steps break.

### 2026-12-04, later: The style guide approved, and `CLAUDE.md` points to it

Step 4 of step 6's plan is done. I approved Claude Code's last two drafts: "The steps add up to the goal", and the rule that each function that makes a request can be copied alone.

Decision 13b is in place. `CLAUDE.md` links to `STYLE_GUIDE.md`, says to read it before writing or reviewing anything readers see, and says to change writing rules there. Claude Code removed the rules that moved to the guide, following the sort in `existing-rules-2026-12-03.md`, and kept the steps of the 6 split rules, such as recording findings in `TESTING.md`. Rule 22's hidden steps stay in `CLAUDE.md`, because the guide covers only the pages.

| `CLAUDE.md` (`wc -w`) | Before | After |
|---|---|---|
| Words | 2,481 | 2,253 |

3 places in `CLAUDE.md` no longer matched the guide: 72 characters instead of 80, the "shared constants" and last-step rules, and "login tokens" instead of "access tokens". Claude Code linked the guide rather than importing it with `@STYLE_GUIDE.md`, which would load all of it into every session. Next: step 5, Vale set up to match the guide.

**Who did what**
- **Me:** approved the drafts, and asked Claude Code to update `CLAUDE.md`.
- **Claude Code:** found each rule's line in `CLAUDE.md` from the rules file, checked that the guide covers every rule it removed, and edited `CLAUDE.md`.

### 2026-12-04, later: Vale set up to match the style guide

Step 5 of step 6's plan, drafted by Claude Code for my review. `npm run lint:prose` runs Vale 3.29.0 on the files the style guide covers. The repo holds only weConect's own files: the config, 5 rules, a vocabulary, and the baseline's OpenAPI view. `vale sync` downloads the Google package, v0.7.2, and a 290 KB YAML grammar, which stay out of git.

| Vale, on the 3 pages, the full spec, the README and the changelog | Baseline, 2026-12-03 | Repo setup |
|---|---|---|
| Errors | 57, all spelling; 43 of them words Vale didn't know | 64: word list 22, bare usernames 16, finding and test citations 14, placeholders with `YOUR_` 6, field names without code font 4, and 2 in the quickstart's hidden comment that copies the old `${NAME}` rule |
| Warnings | 12 | 10: 2 real, 1 judgment call, 7 false alarms |
| Suggestions | 111 | 111 |

Claude Code tested each rule on a scratch page with planted mistakes, then checked that a fresh `vale sync` works, that absolute paths, as an editor passes them, match the same files, and that files outside the guide's scope get no alerts. Waiting for my decisions: which alerts fail a pull request, downloading the Google package or committing it, and the 5 rules.

**Who did what**
- **Me:** asked Claude Code to draft the setup.
- **Claude Code:** drafted and tested it, using the 2026-11-29 survey of 41 repos' Vale configs and the baseline report.

### 2026-12-04, later: Vale's setup decided

Step 5 of step 6's plan is done.

**Decisions (mine), as Claude Code recommended:**
- **Only errors fail a pull request.** "To prevent unreliable PR blocking." In the draft's run, all 64 errors were real problems, while 7 of the 10 warnings were false alarms.
- **`vale sync` downloads the Google package and the YAML grammar; the repo doesn't commit them.** "To keep third-party files out of the repo." In the 2026-11-29 survey, 6 of the 9 repos that use the Google package commit it.

I approved the 5 rules as Claude Code drafted them: the word list, usernames in code font, no finding or test citations, placeholders without YOUR or MY, and shell variables with braces. Next: step 6, fixing the docs, with the 185 alerts from `npm run lint:prose` as the list.

**Who did what**
- **Me:** made the two decisions and approved the rules.
- **Claude Code:** drafted the setup and the recommendations.

### 2026-12-04, later: The quickstart and guides fixed

Step 6 of step 6's plan, part 1 of 4. Claude Code fixed the quickstart and the 2 guides against the style guide, for my review.

| The 3 pages | Before | After |
|---|---|---|
| Vale (`npm run lint:prose`) | 28 alerts: 22 errors, 4 warnings, 2 suggestions | 0 |
| Docs test (`npm run test:docs`) | 30 of 30 steps pass | 30 of 30 steps pass |

The fixes: "create a post" for "publish a post" (5); usernames in code font, with a noun, as in "the `alice` user" (12); `wck_API_KEY` and `USER_ID` as placeholders (4); the sample post's text in code font; WSL spelled out; 2 passives made active, 1 of which Vale missed; 2 colons after incomplete sentences; and 3 colons before page titles reworded, which Vale had flagged by mistake. The quickstart's hidden comment now points to the style guide instead of copying the old `${NAME}` rule. The create-a-post command's JSON body is now on separate lines, to fit 80 characters. The docs build passes, so renaming the "Publish a post" heading broke no link. All files together now give 157 alerts, down from 185.

Still open: a line of `npm run dev`'s output is 83 characters (`scripts/dev.mjs:81`), and the page shows it as printed.

**Who did what**
- **Me:** asked Claude Code to start with the quickstart and guides.
- **Claude Code:** fixed the pages, and ran Vale, the docs test and the docs build.

### 2026-12-04, later: The README fixed

Step 6 of step 6's plan, part 2 of 4.

**Decision (mine):** the quickstart keeps the 83-character line of `npm run dev`'s output as printed. "It's not code and it's what gets printed out." The style guide's 80-character limit now applies to code lines, and says to show a program's output as it prints it.

Claude Code fixed the README against the style guide, for my review.

| `README.md` | Before | After |
|---|---|---|
| Vale (`npm run lint:prose`) | 36 alerts: 5 errors, 1 warning, 30 suggestions | 6 suggestions: 5 passives kept, because who acts doesn't matter, and 1 false alarm |
| Code lines over 80 characters | 7 | 0 |

The fixes: the 2 finding citations replaced by a pointer to `TESTING.md`; "endpoints" for "operations"; the `alice` user in code font; `wck_API_KEY`, now explained; JWT spelled out; "practice" for the British "practise"; 2 colons after incomplete sentences; an opening sentence that no longer starts with "weConect"; and 23 suggestions acted on (12 parentheses, 8 passives, 2 semicolons and 1 "tells"). The README now also lists the guides, `STYLE_GUIDE.md` and the Vale setup, and how to run `npm run lint:prose`. All files together now give 127 alerts, down from 157.

**Who did what**
- **Me:** decided to keep the output line, and asked Claude Code to move on to the README.
- **Claude Code:** fixed the README, limited the line-length rule to code, and ran Vale.

### 2026-12-05: The README's introduction, rewritten for hirers

I asked whether the README's first sentence, "This repo uses weConect… to practice API documentation", was anthropomorphism or passive voice. It isn't passive, but it makes the repo the one practicing. I also asked how it would sound "to hirers looking at the repo".

**Decision (mine), as Claude Code suggested:** the introduction is in first person and starts with what I did: "I documented the API of weConect…", without "In this repo", since the README is the repo's front page. A second paragraph says that I worked with Claude Code, made the decisions and reviewed the work, and that `PROCESS.md` records who did what. Claude Code suggested it because `CLAUDE.md` and this log show its part anyway. The old opening also claimed AI integrations, which haven't started (phases 7 and 12); the new one claims only what's done.

The style guide's exceptions to Google now include first person in the README's introduction, where a Vale comment turns Google's first-person rule off. Without the comment, Vale gives 4 first-person warnings there.

**Who did what**
- **Me:** questioned the sentence, asked how it would sound to hirers, chose the opening without "In this repo", and asked for a concise Claude Code sentence.
- **Claude Code:** drafted the introduction and the exception, and checked them with Vale.

### 2026-12-05, later: My review of the README

I raised 2 more problems in the README, and Claude Code fixed both.

| What I raised | Change |
|---|---|
| The heading "The docs' text" is vague. Why not "Prose linting"? | "Prose linting": the usual name for the check, and it matches `npm run lint:prose` |
| "Create a site from this repo": isn't the site already created? | It is: the sentence was the setup step from 2026-10-30. The paragraph now says how Netlify builds the live site, from `main`, with deploy previews for pull requests, and keeps one line for deploying your own copy |

**Who did what**
- **Me:** raised both problems and suggested the heading.
- **Claude Code:** rewrote the heading and the paragraph, and checked them with Vale.

### 2026-12-05, later: The changelog fixed

Step 6 of step 6's plan, part 3 of 4. Claude Code rewrote `CHANGELOG.md` to my decisions 9 and 10, the 2026-12-04 rule on corrections, and no `[Unreleased]` section, for my review.

| `CHANGELOG.md` | Before | After |
|---|---|---|
| Vale (`npm run lint:prose`) | 61 alerts: 20 errors, 4 warnings, 37 suggestions | 4 suggestions, kept: 3 "The API is unchanged" and 1 "deprecated" |
| Version and update headings | 10 | 7 |
| Entries | 36 | 24 |

The changes: Keep a Changelog headings, such as `## [1.0.0] - 2026-10-30`; 3 whole updates and 3 more entries left out, for the quickstart, the guides, the sidebar and the sample data, wording changes, and how the docs were checked; 13 citations of findings and test cases removed, with the intro's sentence about evidence; lead-ins in the present tense, with the endpoint or page as the subject; "access token" for "login token" (3) and "sign in" for "log in". In 0.2.0, a new Security section holds the password leak and the likes on behalf of other users, which were under Fixed. The intro now says the format follows Keep a Changelog. All files together give 67 alerts, down from 127, and all 17 errors left are in the spec.

**Who did what**
- **Me:** asked Claude Code to proceed with the changelog.
- **Claude Code:** rewrote it, and ran Vale.

### 2026-12-05, later: The spec fixed, and the docs pass Vale

Step 6 of step 6's plan, part 4 of 4: fixing the docs is done. Claude Code fixed the full spec against the style guide, for my review.

| `openapi/weconect-v1.yaml` | Before | After |
|---|---|---|
| Vale (`npm run lint:prose`) | 60 alerts: 17 errors, 1 warning, 42 suggestions | 9 suggestions, kept: 6 success responses such as "The post was created.", as decision 4c says, and 3 "is signed with the wrong secret" |

The fixes: "Sign in" for the internal endpoint's summary "Log in", and 6 more uses of "log in" or "login"; "create" for "publish" (4, 1 of which Vale missed); "endpoint" for "operation" (2); the 5 responses with two causes and two bodies now give each cause its own "if" sentence, and follow, unfollow, and like or unlike each got a second example, for an invalid ObjectId, copied from the committed captures; 13 descriptions now start with "The" or "A"; 16 example labels put field names, scopes and a header in code font; `wck_API_KEY`, now explained; JSON Web Token spelled out; the deprecated `userId` names its version, 0.2.0; and 33 suggestions acted on. The overview now says `TESTING.md` lists the known issues, not the test cases.

After the change, `npm run lint:spec` passes and rebuilt the public spec, `npm run test:validate` passes 170 and skips 19, `npm run test:coverage` finds 58 of 58 responses and 221 of 221 fields in a capture, the docs build passes, and `npm run test:docs` passes 30 of 30 steps. `npm run lint:prose` passes on all 6 files: 0 errors, 0 warnings, 16 suggestions.

Still open: the like endpoint's known issue, a crash that any user with a `write` key can cause, may count as a security bug under the style guide's rule once the API is deployed (phase 8).

**Who did what**
- **Me:** asked Claude Code to proceed with the spec.
- **Claude Code:** fixed it, copied the new examples from the captures, and ran the checks above.

### 2026-12-05, later: My review of the spec

- **The new examples, checked against the captures.** A script compared the spec's 8 named `500` examples with `tests/captures/v1/`: the 6 new ones, for an unknown and an invalid ID on follow, unfollow, and like or unlike, and delete a post's 2. All 8 match field for field. Claude Code had typed the new ones from the captures without comparing them afterwards, and `npm run lint:spec` couldn't have caught a typo inside `error`, because `ErrorWithDetail` declares it as a plain `type: object`.
- **The list-keys description, rewritten.** No Vale alert had asked for Claude Code's change, "without the keys themselves", and it wasn't clearer, so Claude Code reverted it. I then found the original unclear too: it says the endpoint returns the keys, then that the keys aren't returned. It now says what comes back, as the create endpoint does: "Returns the current user's API keys, newest first, with only the last four characters of each key." `npm run lint:spec` passes, the public spec is unchanged, and `npm run lint:prose` still gives 0 errors, 0 warnings and 16 suggestions.

**Who did what**
- **Me:** asked whether the new examples had been checked, questioned the list-keys change, and found the original wording unclear.
- **Claude Code:** wrote the comparison script, reverted the change, rewrote the description, and reran the checks.

### 2026-12-05, later: The README's credits

**Decision (mine):** remove the README's History section: "it's not important for hirers to know. It's unnecessary information." Claude Code pointed out that the section also held the README's credits, which were part of my decision of 2026-10-26.

- **Safak Kocaoglu stays credited,** in a new Credits section at the end: "if it might give a bad impression to a hirer, I guess it should be left there." 228 lines of his 2021 code are still in `api/` (`git blame -w`, 2026-10-26), and GitHub lists him as a contributor. My first thought was that his repo was public for anyone to use. Claude Code pointed out that a repo's license decides that, not its being public. His `package.json` says ISC, npm's default.
- **Miracle Onyenma isn't credited in the README any more,** which changes the decision of 2026-10-26: "I paid him to improve the UI." None of that work is left, and the squashed frontend commit's message still credits him. Onyenma is out of Vale's vocabulary.

**Who did what**
- **Me:** removed the History section, and decided on the credits.
- **Claude Code:** pointed out what the section credited and what decides reuse, added the Credits section, and updated Vale's vocabulary.

### 2026-12-05, later: The CI job

Step 7 of step 6's plan: Claude Code added a fourth job to `.github/workflows/spec.yml`, **Lint the prose**, for my review. It installs Vale 3.29.0 from its GitHub release, checks the download against the SHA-256 in the workflow, runs `vale sync`, then runs `npm run lint:prose`. As decided on 2026-12-04, only an error fails it. The SHA-256 matches the release's checksums file, and the binary inside is identical to the Vale installed here (`sha256sum`).

| Local test | Result |
|---|---|
| The install step as written, with the workflow's SHA-256 | Passes, and adds Vale to the job's `PATH` |
| The same step with a wrong SHA-256 | Fails before unpacking anything (exit 1) |
| `vale sync`, then `npm run lint:prose`, in a clean copy of the working tree | Passes: 1 package and 1 grammar synced, then 0 errors, 0 warnings, 16 suggestions |
| The same copy, with "weConnect" added to the README | Fails: 2 errors (exit 1) |

The README lists the four jobs under a new heading after "Prose linting", the style guide's table says GitHub Actions runs the first five checks, and `CLAUDE.md`'s CI rule asks for a SHA-256 check on any downloaded tool.

Still to do: the job runs on GitHub only once this work is in a pull request, and then the ruleset on `main` needs it as a required check.

**Who did what**
- **Me:** asked Claude Code to proceed with the CI job.
- **Claude Code:** wrote the job, checked Vale's SHA-256 against the release, ran the tests above, and updated the README, the style guide, and `CLAUDE.md`.

### 2026-12-05, later: "Match" corrected

I noticed that "set up Vale to match it", in the commit message, implies that Vale checks every rule in the style guide. It checks Google's rules and six of the guide's own. Claude Code reworded the commit message, and the same claim in `.vale.ini`, `CLAUDE.md`, the README, the CI step's name, and the Phases row. The entries of 2026-12-03 and 2026-12-04 keep their wording.

**Who did what**
- **Me:** caught the claim in the commit message.
- **Claude Code:** found the other 5 places and reworded them.

### 2026-12-05, later: Pull request #12, and step 6's post

I force-pushed the amended commit from VS Code's terminal and opened pull request #12. Claude Code had amended the commit without checking that I'd already pushed it, so the push had to be forced, and its own push failed, because its shell has no GitHub sign-in. All four checks passed on the pull request: Lint the spec, Lint the prose, Contract tests, and Docs test, as I reported from GitHub.

Claude Code drafted step 6's post, for hirers, in the format of steps 3 to 5: `~/Documents/weconect-posts/step-6-post.txt`, 370 words (`wc -w`). Its numbers come from this log, `STYLE_GUIDE.md`, the reading list, and `npm run lint:prose`. Its style guide link works once the pull request is merged.

**Who did what**
- **Me:** asked to see the changes before the push, force-pushed, opened the pull request, reported the checks, and asked for the post.
- **Claude Code:** amended the commit, drafted the pull request's title and description, and drafted the post.

### 2026-12-05, later: Step 6's post, rewritten to my outline

I asked for a post that reads like someone learning, and gave Claude Code an outline: what a style guide is for, the guides I read, the rules they repeat, when a rule earns its place in a style guide, Vale and its before and after, and what I gained. Claude Code rewrote the post in that order (`~/Documents/weconect-posts/step-6-post-v2.txt`, 2,444 characters by a Python count) and made its image from the top of `STYLE_GUIDE.md` (`~/Documents/weconect-posts/style-guide-portrait.png`, 2080 × 2400 px, the size of step 5's).

**Decision (mine):** the post names the guides I read myself, not the AI comparison, because my own reading is where I noticed that some guides repeat rules.

**Decision (mine):** Mintlify, not Kubernetes, is the example of a guide that repeats its base guide's rules, because Kubernetes doesn't name a base guide.

Claude Code filled in the two reasons that guides repeat rules, from the reading list, and one weConect example for each point. At my request, the third example became the API key's placeholder, `wck_API_KEY`, instead of JWT. Claude Code also re-ran today's Vale setup on the docs from before step 6 (`f2be671`): 64 errors, 10 warnings and 111 suggestions, as this log records, once "Onyenma" is back in the vocabulary (65 errors without it).

**Who did what**
- **Me:** wrote the outline, read about four of the guides myself, chose Mintlify as the example, and asked for another example and the image.
- **Claude Code:** rewrote the post, checked its numbers and quotes, including Mintlify's guide, ran Vale and two writing scanners on it, and made the image.

### 2026-12-05, later: Two claims about Google's rules corrected

I asked whether Vale really "applies Google's rules", and whether the style guide's "the rules from Google's guide that come up most often here" is true. Neither held:

| Claim | What the repo shows |
|---|---|
| Vale applies Google's rules | Vale's Google package has 36 rules (`.vale/Google/`), for what a text pattern can catch, such as passive voice and punctuation. A test page through the project's Vale setup shows that 6 of the word list's 7 entries fail the check when broken: 5 through the word-list rule, and the product's spelling through the vocabulary. JWT gets only a suggestion |
| The guide repeats the Google rules that come up most often | No count backs "most often". Vale's run on the docs from before step 6 (`f2be671`) shows Google's rules on parentheses (33 alerts), semicolons (15) and colons (5), which the guide doesn't repeat, and no alerts for sentence-case headings, which it does |

The README, `STYLE_GUIDE.md`'s Automated checks table, `.vale.ini` and `CLAUDE.md` now say "some of Google's rules", which also corrects the wording in "Match" corrected. The guide's introduction now says it "contains weConect's own rules and repeats some of Google's rules". The post and its image changed to match. The Automated checks table now says "the word list except JWT": Vale reads files, not the pages the site builds from them, so it can't tell which mention is the first on each page. `npm run lint:prose`: 0 errors, 0 warnings, 16 suggestions, as before.

**Who did what**
- **Me:** asked both questions, and chose the new wording, which gives no reason for the repeated rules.
- **Claude Code:** had written both claims, checked them against the repo and Vale's output, made the changes, and remade the image.

### 2026-12-06: Step 6 finished

Pull request #12 was merged on 2026-12-05, before the branch's last two commits were made (`git log`). They hold this log's three entries from "Pull request #12, and step 6's post" to "Two claims about Google's rules corrected", and that entry's corrections to the README, `STYLE_GUIDE.md`, `.vale.ini` and `CLAUDE.md`. They go to `main` in a second pull request from the same branch, with this entry.

The ruleset on `main` requires all four checks, Lint the prose included (GitHub's rules for `main`, read on 2026-12-06). The step 5 and step 6 posts are published.

**Who did what**
- **Me:** merged pull request #12, added Lint the prose to the ruleset, and published both posts.
- **Claude Code:** found that the two commits weren't on `main`, and read the ruleset's checks from GitHub.

### 2026-12-07: An agent test in step 7, and docs updates with AI in step 8

| Step | Before | Now |
|---|---|---|
| AI readers | 7: build `llms.txt`, Markdown pages and a docs MCP server | 7: score AI agents on developer tasks done from the docs, before and after fixes such as `llms.txt` and Markdown pages |
| Docs updates with AI | 12, "AI automation": AutoDoc flags the docs each pull request affects | 8: find the affected docs and draft the updates, trying different tools and approaches, AutoDoc among them; I review every draft |
| Sandbox, tutorial, 1.1.0, 2.0.0 | 8 to 11 | 9 to 12 |
| Docs MCP server | Step 7 | Step 13 |

Earlier entries use the old numbers; this table and the one of 2026-11-29 map them. `redocly.yaml`'s comment, which still said step 7, now names the Sandbox step instead of a number.

AutoDoc, the agent from my article [Automate Doc Maintenance](https://dev.to/tammibriggs/automate-doc-maintenance-detect-and-update-outdated-docs-using-algolia-mcp-server-n8n-and-llm-5bf7) (July 2025), is one of the tools to try. From step 9 on, the tool or approach being tried drafts the docs update for each change to the API, instead of the Claude Code session that changed the code.

**Decision (mine):** the new order. "The new step order is to fit my positioning, goal and focus."

**Decision (mine):** step 8 isn't named for AutoDoc. "I plan to experiment and explore different tools and approaches. It's part of my niche and focus area, so I'll be trying out different things."

Claude Code suggested the agent test, the order and the MCP server's move. The endpoint pages give step 7 a problem to measure: their parameters, fields and examples aren't in the HTML until JavaScript runs (entry of 2026-11-29, "The docs' addresses and icon"). Step 7 still comes before the sandbox, because code an agent writes can run against `npm run dev`. Step 8 moves up so it's running before steps 9, 11 and 12 change the API, and it starts on deliberate changes: only 3 commits so far change `api/` together with the spec, the docs or the changelog, and each mixes in other work (`git log`). An agent uses a docs MCP server only after a developer adds it to their tools, so it waits.

**Who did what**
- **Me:** asked whether I could try AI-drafted docs updates in weConect before other projects, decided the order, and chose to try different tools in step 8 rather than only AutoDoc.
- **Claude Code:** suggested the agent test, the order and the MCP server's move, checked the commit history, and updated this file and `redocly.yaml`.

### 2026-12-08: A pre-commit hook rebuilds the public spec

**Decision (mine):** rebuild the public spec automatically, "so that someone doesn't have to remember rebuilding it before committing". I'd asked whether CI should rebuild it instead. Of the four ways Claude Code listed, I chose a pre-commit hook, as it suggested: it keeps the public spec's diff in each pull request, and the workflow keeps read-only access. Building the spec in Netlify would lose that diff, and having CI commit it would need write access and fail for pull requests from forks.

**Decision (mine):** the hook never replaces hand edits to the public spec. Claude Code's first version did; I asked whether it's a good idea to replace an edit "which someone might have worked hard on", and whether it would be better to "restrict the commit and inform the person".

**What changed:** `.githooks/pre-commit` rebuilds the public spec when a commit changes the full spec or `redocly.yaml`, and adds it to the commit. It stops the commit, with a message, if the public spec has changes a rebuild would replace (hand edits, or an earlier build that's now stale), or if the full spec or `redocly.yaml` has unstaged changes. `npm install` sets it up (`prepare`, `scripts/install-hooks.mjs`). CI installs with `--ignore-scripts`, so its check that the committed public spec is up to date stays as the backstop.

**Result,** in a throwaway clone:

| Commit | Result |
|---|---|
| A public operation edited in the full spec | Public spec rebuilt and added; the Lint the spec job's commands pass |
| An internal operation edited | Public spec unchanged; the job's commands pass |
| The public spec edited by hand, alone or with the full spec | Commit stopped; the edit kept |
| `npm run build:spec`, then the full spec edited again | Commit stopped; passes after running `build:spec` again |
| Both specs staged after `npm run lint:spec` | Committed as they are |
| The full spec staged, with more unstaged changes to it | Commit stopped |
| A commit that doesn't touch the spec | Hook exits at once (31 ms, one run of the first version) |

`npm run prepare` set `core.hooksPath` to `.githooks`, and the install script did nothing outside a git checkout.

**Who did what**
- **Me:** asked whether CI should rebuild the public spec, chose the hook, and had it stop the commit instead of replacing hand edits.
- **Claude Code:** compared the options, wrote the hook and the install script, tested them, and updated `README.md` and `CLAUDE.md`.

**Checked by me on 2026-12-10,** on a throwaway branch, following Claude Code's steps: 6 of 6 tests behaved as expected. A commit without the spec, and one with an internal change, went through as they were; a public change added the rebuilt public spec; a hand edit and unstaged changes to the full spec stopped the commit; and a commit with `--no-verify` left a stale public spec, which the Lint the spec job's check (`git diff --exit-code`) caught after `npm run lint:spec`.

### 2026-12-11: The overview's second Authentication section removed

I noticed an Authentication section at the end of the overview that isn't in the spec's `info`. Claude Code traced it to `docusaurus-plugin-openapi-docs`, which adds a section built from `components.securitySchemes` after the overview's description. It repeated the overview's own Authentication section in the OpenAPI format's terms, such as "Security Scheme Type: http", and its heading had the same id, `authentication`: 2 on the built page and 2 on the live site (`curl`). The sidebar's link worked only because browsers go to the first.

**Decision (mine):** remove the generated section, because "it doesn't make sense to have two authentication sections on the page."

**What changed:** `docs/docusaurus.config.js` gives the plugin its own `createInfoPageMD` (`markdownGenerators`), which calls the plugin's function without the security schemes. The scheme stays in the spec, for tools that read it.

**Result,** with `cd docs && npm run build`: of the 40 generated reference files, only the overview's changed, losing the section's 50 lines. The built overview has 1 `id="authentication"`, down from 2, and keeps its Export button, version and other headings.

The first build failed: the generated pages were deleted about 35 seconds into webpack's compile, by something outside the build that Claude Code couldn't identify. The second, with the folder checked every 5 seconds, kept all 40 files and passed.

**Who did what**
- **Me:** noticed the section, asked why it was there, and decided to remove it.
- **Claude Code:** traced it to the plugin, found the duplicate id, made the change, and built and checked the site.

### 2026-12-29: Create a post stores only `userId`, `desc` and `img` (1.0.1)

I asked for finding 3 to be fixed. It's the patch planned on 2026-10-28: the reference never said that other fields are stored, so ignoring them breaks nothing it promises.

**What changed**
- `api/routes/posts.js`: create a post builds the post from `userId`, `desc` and `img`, instead of the whole body.
- The spec, now 1.0.1, says other fields are ignored, as register's description does. `CHANGELOG.md` has a 1.0.1 entry under Security, and `TESTING.md` marks finding 3 fixed. The 3 new lines moved two of `TESTING.md`'s links into `posts.js`; a third, to list a user's posts, had been out of date since 2026-11-20. All three now point to the right lines.

**Result,** run on the Dreamshift server with Node 24.24.0:

| Check | Result |
|---|---|
| `npm run test:capture`, before the fix and after | 189 cases, all as expected, 1 restart (the unlike crash), both times |
| Refreshed captures, compared with the old ones after mapping IDs, timestamps and key endings (a script) | 5 changed for the fix: `post_create_preset_likes` now has no likes, and so does that post in `timeline`, `key_timeline`, `timeline_self_follow` and `posts_by_user_with_image`. 9 differ only in stack traces: Node 24.24.0 instead of 24.20.0, and the unlike crash's line in `posts.js`. The other 175 differ only in IDs and timestamps |
| Spec examples remapped to the new captures | 45 replacements, 18 distinct values, none left that isn't in a new capture |
| By hand against `npm run dev` | Before: `likes`, `comments`, `createdAt` and `_id` in the body were stored. After: all ignored |
| `lint:spec`, `test:validate`, `test:coverage` | Pass; 170 passed, 0 failed, 19 skipped; 58 of 58 responses, 221 of 221 fields |
| `lint:prose`, `test:docs`, `cd docs && npm run build` | 0 errors, 16 suggestions, as before; 30 of 30 steps; builds, and the page shows the new sentence |

**Who did what**
- **Me:** asked for the fix, and tested it by hand before the commit, on a test page that sends the same request to the fixed API and to `main`'s.
- **Claude Code:** made the fix, ran the cases before and after, checked the other fields by hand, refreshed the captures, remapped the spec, ran the checks, built the test page, and updated the spec, `TESTING.md`, `CHANGELOG.md`, `CLAUDE.md` and this log.
