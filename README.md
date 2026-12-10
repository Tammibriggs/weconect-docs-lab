# weConect

<!-- vale Google.FirstPerson = NO -->
I documented the API of weConect, a small social app with accounts, follows, posts, and a timeline, as an end-to-end API documentation project. I tested the API, wrote its OpenAPI spec from the captured responses, and published a docs site with a quickstart and how-to guides. Linting and tests check the spec and the docs on every pull request.

I worked with Claude Code. I made the decisions and reviewed the work, and [`PROCESS.md`](PROCESS.md) records who did what.
<!-- vale Google.FirstPerson = YES -->

The docs are live at https://we-conect-docs.netlify.app/.

| Path | What it is |
|---|---|
| `api/` | The Express backend, with MongoDB, JSON Web Token authentication, and Socket.io for chat |
| `web/` | The React frontend |
| `openapi/weconect-v1.yaml` | The full OpenAPI 3.1 spec: 15 endpoints, written from captured responses. Endpoints only the app uses are marked `x-internal: true` |
| `openapi/weconect-public.yaml` | The public spec: the 10 endpoints developers call with API keys. Built from the full spec by `npm run build:spec`. Don't edit it by hand |
| `docs/` | The docs site, built with Docusaurus: the overview and reference, generated from the public spec, the quickstart, and the how-to guides |
| `redocly.yaml` | Redocly settings: the two versions of the spec and the lint rules |
| `.vale.ini`, `.vale/` | Vale settings, and weConect's own rules and vocabulary, for `npm run lint:prose` |
| `.github/workflows/spec.yml` | CI: lints the spec and the docs' text, runs the contract tests, and tests the quickstart and guides, on every pull request and every push to `main` |
| `tests/` | Live test cases, the capture runner, the spec validator, and the docs test, in `tests/docs/` |
| `scripts/` | `npm run dev`, and the code that starts the API for both the tests and `npm run dev` |
| `TESTING.md` | Test results, findings, and what's out of scope |
| `CHANGELOG.md` | Changes to the API in each version |
| `STYLE_GUIDE.md` | The docs' writing rules, on top of Google's developer documentation style guide |
| `PROCESS.md` | The process log: decisions, numbers, problems, and who did what |
| `CLAUDE.md` | Instructions for Claude Code when working in this repo |

## Test the API and check the spec

You need only Node.js 20.19 or later. The tests run the API against a temporary in-memory MongoDB with random secrets, so they never use a real database.

```bash
npm install            # test tooling
(cd api && npm ci)     # the API's dependencies
npm run test:capture   # run every case; captures go to tests/runs/<timestamp>/
npm run test:validate  # check the committed captures against the spec
npm run test:coverage  # check that captures cover what the spec documents
npm run lint:spec      # lint the full spec, rebuild the public one, and lint it
npm run build:spec     # rebuild only the public spec
```

The first `test:capture` downloads MongoDB 6.0, which is about 55 MB, to `~/.cache/mongodb-binaries`.

`npm install` also sets up a Git pre-commit hook from `.githooks/`. When a commit changes the full spec or `redocly.yaml`, the hook rebuilds the public spec and adds it to the commit. If either file has changes that you haven't staged, the hook stops the commit, because the rebuilt spec would include them. It also stops the commit if the public spec has changes that a rebuild would replace, such as edits by hand, so they aren't lost.

`test:validate` fails if a response has a field the spec doesn't list. A field whose schema is a plain `type: object`, such as a raw database error, can hold anything.

To refresh the committed evidence after an API change, run `npm run test:capture -- --out tests/captures/v1`, review the diff, and update the spec to match.

The tests use port 8800. If something else is using it, such as `npm run start:real`, pick another port: `PORT=8810 npm run test:capture`. `npm run dev` takes `PORT` too.

### Generated requests

The cases check what someone thought to test. To look for problems nobody thought of, run [Schemathesis](https://schemathesis.readthedocs.io/) by hand, for example after an API change. It sends hundreds of requests generated from the public spec. It needs [uv](https://docs.astral.sh/uv/) for `uvx`, and it isn't part of CI.

1. Start the API with `npm run dev`, and copy the API key it prints for the `alice` user.
2. In another terminal, run the following command:

   ```bash
   uvx schemathesis run openapi/weconect-public.yaml \
     --url http://localhost:8800 \
     -H "Authorization: Bearer wck_API_KEY" \
     --workers 1 --continue-on-failure --exclude-checks unsupported_method
   ```

   Replace `wck_API_KEY` with the key that you copied.

Expect server errors from the endpoints whose `500` is documented, and "Network Error" or "Server Unavailable" when unliking a post crashes the API. `TESTING.md` lists both problems. `npm run dev` restarts the API after a crash. Anything else is new: check it, then add a case for it.

### The docs' commands

[Doc Detective](https://doc-detective.com/) checks that the docs' [quickstart](docs/content/quickstart.md) and [guides](docs/content/guides/) still work. For each page, it starts the API with `npm run dev`, runs each `bash` block, puts the page's `javascript` blocks together in the file the page names, and checks the output. Doc Detective has its own folder, `tests/docs/`, so that `npm install` in the root doesn't download it.

```bash
(cd tests/docs && npm ci --ignore-scripts)   # once
npm run test:docs
```

The `--ignore-scripts` flag skips browser downloads that the test doesn't need. The test uses port 8800, so stop `npm run dev` first. Each run's report goes to `tests/runs/docs/`.

### Prose linting

[Vale](https://vale.sh/) checks the text of the quickstart, the guides, the full spec, this README, and the changelog for some of the rules in [`STYLE_GUIDE.md`](STYLE_GUIDE.md). It applies some of Google's rules, through Vale's Google package, and six of the guide's own, through the rules and vocabulary in `.vale/`. Install Vale 3.29.0, then run the following commands:

```bash
vale sync            # once: downloads the Google package and a YAML grammar
npm run lint:prose
```

Any error fails the check, but warnings and suggestions don't.

### Checks on every pull request

On every pull request and every push to `main`, GitHub Actions runs four jobs:

- **Lint the spec** runs `npm run lint:spec` and fails if the committed public spec is out of date. The pre-commit hook keeps it up to date, so this check catches commits made without the hook, such as edits on GitHub. Any lint warning fails the check: `redocly.yaml` extends `recommended-strict`, and turns off the two rules that don't apply yet.
- **Lint the prose** installs Vale 3.29.0, then runs `vale sync` and `npm run lint:prose`.
- **Contract tests** runs every case against the API with `test:capture`, then checks those new captures with `test:validate` and `test:coverage`.
- **Docs test** runs `npm run test:docs`.

## Try the API locally

You need Node.js 20.19 or later. Install the dependencies once:

```bash
npm install            # the scripts' dependencies, with an in-memory MongoDB
(cd api && npm ci)     # the API's dependencies
```

Then start the API:

```bash
npm run dev            # with sample data and an API key
npm run dev -- --empty # an empty database instead
```

The API runs at `http://localhost:8800` with an in-memory database, so it never uses a real MongoDB, and pressing Ctrl+C deletes the data. The first run downloads MongoDB 6.0, which is about 55 MB.

The sample data has three users, `alice`, `bob`, and `carol`, each with a post, and the `alice` user follows the `bob` user. The command prints the sample passwords and the `web/.env.local` lines for the frontend. It also prints two credentials for the `alice` user: an API key for the public endpoints, for example in Postman, and an access token for the internal ones. If the API crashes, as it does when you unlike a post, it restarts and keeps the data.

To use the frontend, add the printed lines to `web/.env.local`, then run `npm ci --legacy-peer-deps` and `npm start` in `web/`. You need the flag because `web/` lists `@material-ui/icons` v4, which expects React 16 or 17. The app uses React 18 and doesn't import that package.

## Build the docs site

The docs site in `docs/` uses Docusaurus and needs Node.js 20 or later. Starting or building the site generates its reference pages from `openapi/weconect-public.yaml`, so they always match the spec.

```bash
cd docs
npm ci                      # the site's dependencies
npm start                   # preview at http://localhost:3000
npm run build               # build the site into docs/build/
npm run serve               # serve the build, to check it before deploying
```

After you change the full spec, run `npm run build:spec` in the repo root, then restart `npm start`. Don't edit `docs/content/reference/`: it's generated and isn't committed.

When you install the site's dependencies, npm 12 warns that it blocked install scripts for three packages. The site doesn't need them.

Netlify builds the live site from `main`, and a deploy preview for pull requests. In Netlify, the site's base directory is `docs`, and [`docs/netlify.toml`](docs/netlify.toml) holds the rest of the build settings. Netlify rebuilds only when `docs/` or the public spec changes, so if the site starts using another file outside `docs/`, add it to the `ignore` command in that file. To deploy your own copy, connect the repo to a new Netlify site, with the same base directory.

## Run the app with your own database

```bash
npm run start:real
```

This starts the API on port 8800 and the frontend on port 3000 together, using your settings: `api/.env`, with your MongoDB URL and secrets, and `web/.env.local`. Unlike `npm run dev`, it saves changes to your real database. The command first checks that both files exist, that `api/` and `web/` have their dependencies installed, and that both ports are free, and it prints what to fix.

`api/.env` needs `ALLOWED_HOST=http://localhost:3000`, or the browser blocks the frontend's requests. The API restarts when you edit files in `api/`, and after a crash. Ctrl+C stops both.

## Credits

The backend in `api/` started from Safak Kocaoglu's code in 2021, and part of that code is still there.
