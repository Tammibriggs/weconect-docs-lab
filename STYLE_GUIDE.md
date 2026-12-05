# weConect documentation style guide

This guide is for anyone who writes or reviews weConect's documentation. It covers the following:

- The quickstart and the how-to guides on the [docs site](https://we-conect-docs.netlify.app/).
- The API reference: the text in [`openapi/weconect-v1.yaml`](openapi/weconect-v1.yaml), including the overview. The docs site generates its reference pages from it.
- [`README.md`](README.md) and [`CHANGELOG.md`](CHANGELOG.md).

## Base style guides

The weConect docs follow the [Google developer documentation style guide](https://developers.google.com/style). This guide contains weConect's own rules, and the rules from Google's guide that come up most often here. If this guide and Google's disagree, follow this guide. For anything neither covers, follow Google's [reference hierarchy](https://developers.google.com/style#reference-hierarchy).

For `CHANGELOG.md`, [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) fills the gaps that Google leaves. See [Changelog and README](#changelog-and-readme).

### Exceptions to Google

- **The sample usernames.** Google says not to use the [Alice and Bob characters](https://developers.google.com/style/examples#further-notes-about-example-people). The docs keep the `alice` and `bob` usernames: the API's tests and all their recorded responses use them, so renaming them would change all of those.
- **First person in the README's introduction.** Google's guide uses [second person](https://developers.google.com/style/person), and its Vale package flags first person. The README's opening paragraphs use first person, because they say who did the work. A Vale comment turns the first-person rule off for them. The rest of the README uses second person.

## Audience

The docs are for developers who already know how APIs work, and who automate their own weConect account: their code uses weConect as them.

- Don't explain what they already know, such as using a terminal and curl, HTTP methods, headers, status codes, JSON, or keeping a secret in an environment variable.
- Explain what's specific to weConect: where API keys come from and what their scopes allow, which value the next call needs, and weConect's own errors and quirks.

## Voice and tone

Follow Google's [voice and tone](https://developers.google.com/style/tone). In particular, use plain words, short sentences, [second person](https://developers.google.com/style/person), and [active voice](https://developers.google.com/style/voice). Passive voice is fine where Google allows it, such as when readers don't need to know who did something: "The post was created."

## Word list

| Use | Not | Notes |
|---|---|---|
| access token | login token | The token the weConect app gets when you sign in. "Access token" is the more common term, and it matches the `accessToken` field. |
| create a post | publish a post | "Publish" can mean something else, and the endpoint is **Create a post**. |
| deprecated | obsolete | For an endpoint or field that's going away. Google and Keep a Changelog use it. Microsoft's guide says to use "obsolete" instead. |
| endpoint | operation | One method on one path, such as `POST /api/posts`. Two endpoints can share a path, such as `GET` and `DELETE` on `/api/posts/{id}`. Developers know the word better. |
| JSON Web Token (JWT) | JWT alone, the first time on a page | Google says to [spell out](https://developers.google.com/style/abbreviations#spelling-out) an abbreviation that readers might not know. |
| sign in | log in | Google's [word list](https://developers.google.com/style/word-list#sign-in) prefers it, and the app's button says **Sign in**. The endpoint is **Sign in**. Its path, `/api/auth/login`, is code, so it doesn't change. |
| weConect | WeConect, weConnect | The product's name. Keep the lowercase w even at the start of a sentence, but rephrase so that the sentence doesn't start with it, as Google's [product names](https://developers.google.com/style/product-names) page says. |

## Formatting

### Headings

Write headings in sentence case, as Google's [headings](https://developers.google.com/style/headings) page says.

### Code font

Put code in code font, such as field and parameter names, their values, status codes, paths, and file names. Also put the following in code font:

- **Usernames,** such as `alice`. Code font separates them from the words around them, as Google's [code in text](https://developers.google.com/style/code-in-text) page says.
- **Text that readers send,** such as a post's text: `My first post from the API`.
- **Strings that the API returns,** such as error messages. Keep the double quotation marks inside the code font: `"Token is invalid"`. That's Google's rule for [string literals](https://developers.google.com/style/api-reference-comments#documentation_basics) in API reference.

Don't use a code-font word as if it were an ordinary noun or verb, and don't make it plural or possessive. Put a noun after it, and inflect that noun instead, as [Google](https://developers.google.com/style/code-in-text) says:

| Use | Not |
|---|---|
| the `alice` user's ID | `alice`'s ID |
| Your key acts as the `alice` user. | Your key acts as `alice`. |

### Placeholders

- Write placeholders in uppercase with underscores, without `YOUR` or `MY`: `USER_ID`, not `YOUR_USER_ID`. That's Google's [placeholder](https://developers.google.com/style/placeholders) format.
- Keep the key's prefix in the API key's placeholder: `wck_API_KEY`. The prefix helps readers recognize a weConect API key.
- Explain each placeholder the first time you use it, as Google says: "Replace `wck_API_KEY` with your key."

## Code samples and examples

- **Language:** the guides' code is JavaScript for Node.js, using its built-in `fetch`, so it needs no packages. JavaScript is common in social media APIs' docs, and one language is enough for now. The quickstart uses curl.
- **No titles** on code blocks.
- **Code lines of 80 characters or fewer,** as Google's [code samples](https://developers.google.com/style/code-samples) page says. Show a program's output as it prints it, even when a line is longer.
- **Shell variables with braces:** write `${WECONECT_USER_ID}`, not `$WECONECT_USER_ID`, so that the docs test runs each command as readers' terminals do. The test replaces each `$NAME` with its value itself, before it hands the command to the shell, but it leaves `${NAME}` for the shell. That matters when a page has a quoting mistake. For example, curl examples often put a JSON body in single quotes: `-d '{"userId": "$WECONECT_USER_ID", ...}'`.
  - In readers' terminals, the shell doesn't replace a variable inside single quotes. The API gets the text `$WECONECT_USER_ID` instead of an ID, and returns `403`.
  - In the test, the ID is already in the command when the shell runs it, so the API creates the post and the test passes.

  With `${WECONECT_USER_ID}`, the test leaves the variable to the shell, so the test fails, as the command does for readers.
- **Real responses.** Every example shows a real response. Don't make one up.
- **No secrets.** Never show a real API key, access token, or password.
- **The sample data.** Examples use the sample data that `npm run dev` creates: the `alice`, `bob`, and `carol` users, each with a post. The API key acts as the `alice` user, who follows the `bob` user but not the `carol` user. These usernames are one of the [exceptions to Google](#exceptions-to-google).
- **Formatted JSON.** Show JSON responses with line breaks and indentation, without a note that the API returns compact JSON. Readers expect formatted examples.

## What to document

- **The API as it behaves.** Describe what the API does today, including its known issues, not what it should do.
- **Only what the tests show.** Every status code, example, and behavior in the reference must come from a test. If no test covers something, say so.
- **The API, not how you made the docs.** Don't describe how you wrote or checked them, such as "Every example comes from a captured response." That doesn't help readers call the API.
- **No known security bugs in the reference.** Describing one invites abuse, and makes the bug part of the API's contract, so fixing it later would be a breaking change. When you remove such text, don't mention the removal in the changelog, because the entry would point to the bug too.
- **API keys, not the app's access tokens.** The public reference doesn't document the access tokens that the weConect app uses: they expire, and they can change without notice. The overview has one sentence that points readers to API keys instead.
- **No deprecated endpoints in the quickstart and guides.** Readers copy that code into their own projects, where it would depend on something that's going away.

## Content types

### Quickstart

- The quickstart has its own page, and uses curl only.
- Its "Before you begin" section lists the prerequisites, and its steps give every command that readers run.
- It has these steps: start the API, save your API key, check that the key works by getting the current user, create a post, and see the post on your timeline.

### How-to guides

- **One goal per guide.**
- **Titles start with a bare infinitive,** as Google's [headings](https://developers.google.com/style/headings#heading-and-title-text) do for tasks: "Find people and follow them", not "How to find people and follow them".
- **"Before you begin" links to the quickstart's setup sections,** such as the ones for starting the API and saving your API key, instead of repeating them.
- **Split the code into steps,** each one part of the goal, instead of one long script. Short steps are easier to read and follow, and readers can copy only the part they need. A step can use functions from earlier steps.
- **No setup step or request helper.** Each function that makes a request calls `fetch` directly, with the full URL and `process.env.WECONECT_API_KEY`, so that readers can copy it alone. Readers have their own code, and they skim the page for a direct answer.
- **The steps add up to the goal.** Copied in order into one file, the steps' code blocks must make a program that does what the guide's title says.
- **"Run the code"** names that file once, runs it, and shows the output. The file's extension is `.mjs`, so that `await` works outside a function.

### API reference

- **Summaries** are imperative, and keep their articles: "Create a post", not "Create post". They have no period.
- **Endpoint descriptions** start with what the endpoint does, in the present tense: "Creates a post as the current user." See Google's [reference verbs](https://developers.google.com/style/reference-verbs).
- **Field and parameter descriptions** start with "The" or "A" where possible, except for booleans: "The user's ID, as returned in `_id`." See Google's [API reference comments](https://developers.google.com/style/api-reference-comments#methods).
- **Success responses** start with "The", and name what comes back, such as "The matching users.", or say what changed, such as "The post was created."
- **Conditions** go in an "if" clause that says exactly when they apply: "`data` is an empty list if no username contains the term." Not "possibly empty".
- **One sentence per cause.** When a response has two causes, describe each one in its own sentence, and give each its own example: "If no user has this ID, the error is `{}`. If `userId` isn't a valid ObjectId, the error is the raw database error."
- **Refer to other endpoints** by their summaries, in bold, not by anchor links: "The key's `id`, as returned by **List API keys**." Anchor links depend on the tool that renders the reference.
- **Every endpoint has a summary, and every tag has a description.**
- **Deprecations** say what to use instead, and the version that deprecated it, as Google's [deprecations](https://developers.google.com/style/api-reference-comments#deprecations) rule says.

### Changelog and README

`CHANGELOG.md` follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) wherever Google has no rule.

- **Headings:** each version gets a heading with its number and date, newest first: `## [1.0.0] - 2026-10-30`. A correction to the reference between versions gets a dated heading: `## Documentation update - 2026-11-05`. Don't add an `[Unreleased]` section.
- **Sections:** use Added, Changed, Deprecated, Removed, Fixed, and Security, as needed. Use Documentation for corrections to the reference that ship with a version.
- **What goes in:** changes to the API, and corrections to the reference that change what it says the API does, such as a status code that it didn't list. Code written from the old reference may need to change. Leave out wording fixes and changes that affect only the docs site, such as new guides, sidebar headings, or the sample data. They don't change anyone's code.
- **Entries** start with a bold lead-in, in the present tense, with the endpoint or page as the subject: "**Search users no longer returns passwords.**" Not "**Passwords are no longer returned.**"
- **Describe the change, not its evidence.** In the changelog and the README, don't cite findings, such as "(finding 12)", or tests, such as "3 test cases show it". Readers don't know what a finding is, and the docs describe the API, not the tests behind them.

## Automated checks

These commands check some of this guide's rules. GitHub Actions runs the first five on every pull request.

| Command | What it checks |
|---|---|
| `npm run lint:spec` | The full spec and the public spec, with Redocly's `recommended-strict` rules: that each is valid OpenAPI, and follows conventions such as unique operation IDs and examples that match their schemas. Any warning fails it. Two of Redocly's rules are also in this guide: every endpoint has a summary, and every tag has a description. It also rebuilds the public spec. |
| `npm run test:validate` | That each tested response matches the reference, with no field that the reference doesn't list. |
| `npm run test:coverage` | That every response and field in the reference appears in a tested response. |
| `npm run test:docs` | That the commands and code on the quickstart and guides work: it starts the API, runs them, and checks the key parts of their output. |
| `npm run lint:prose` | The text of the files this guide covers, with Vale. It checks Google's rules, through Vale's Google package, and these rules from this guide: the word list, the product's spelling, usernames in code font, placeholders without `YOUR` or `MY`, shell variables with braces, and no finding or test citations. Any error fails it. |
| `cd docs && npm run build` | That every link and anchor on the docs site works. |

Nothing checks the other rules automatically, so reviewers check them.
