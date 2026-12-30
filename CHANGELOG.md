# weConect API changelog

Changes to the weConect API, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [semantic versioning](https://semver.org/): a minor version adds features without breaking existing clients, and a major version can break them.

Versions before 1.0.0 weren't published. Semantic versioning reserves `0.x` versions for development before a first release, when anything can change. Until 2026-10-30, they had the numbers 1.0.0, 1.1.0, and 1.1.1, so older commits and `PROCESS.md` entries use those numbers.

## [1.0.1] - 2026-12-29

### Security

- **Create a post stores only `userId`, `desc`, and `img`.** It stored every field in the request body, so a client could set fields such as `likes` or `createdAt`, and make a new post look liked by other users, or date it in the past or future. It now ignores other fields.

## Fix to an undocumented endpoint - 2026-11-20

The public API is unchanged at 1.0.0.

- **Get a single post returns `404` and `400`.** `GET /api/posts/{postId}/single` accepts only the app's access tokens and isn't in the reference. For an unknown post, it returned `200` with `data: null`, and now returns `404`. For an invalid ID, including any 12-character string, it returned `500`, and now returns `400`.

## Documentation update - 2026-11-05

The API is unchanged at 1.0.0.

- **Unfollow a user documents its `500`.** It returns `500` when no user has the ID, or when the ID isn't a valid ObjectId, as follow does. The reference didn't list it.
- **Like or unlike a post's `500` covers invalid IDs.** Its description said the error is always `{}`. For an ID that isn't a valid ObjectId, the error is the raw database error.

## Documentation update - 2026-11-04

The API is unchanged at 1.0.0.

- **The authentication errors table says when a key without `Bearer` gets `401`.** It said that any key with no `Bearer` in front returns `401`. That's true only when the header holds nothing but the key.

## [1.0.0] - 2026-10-30

This is the first published version, with the public reference for 10 endpoints on the weConect docs site. The API behaves as it did in 0.2.1.

### Documentation

- **The `403` for a missing scope now shows the right message.** Get the current user, get a user, search users, list a user's posts, and get the timeline showed `"This API key doesn't have the 'write' scope"`, which they never return. They now show the `'read'` message, and the authentication errors table lists both. The API behaves as before.
- **Only the `403` responses list `expired`.** It was in the shared error schema, so every error response showed it, including `401`. It's now in a new `ForbiddenError` schema, and only in the full spec. API keys don't expire, so the public reference doesn't show it.
- **The reference explains `bio` and the pictures' `url` and `filename`.** They appear only once a user has saved their profile in the app. **Get a user**'s example now shows a saved profile.
- **The `500` errors of get a user, follow, and like no longer list `message`,** which they never return. Register's `409` still has it.
- **Get a user's `404` says when it applies:** the ID is a valid ObjectId, but no user has it. An ID that isn't a valid ObjectId returns `500`.
- **List a user's posts, search users, and get the timeline say when `data` is an empty list.** List a user's posts also returns an empty list when no user has the ID.
- **A new IDs section explains 12-character IDs.** The API accepts any 12-character string as an ObjectId, and treats it as an ID that doesn't exist, not as an invalid one.
- **Every endpoint that takes a request body documents the `400` for invalid JSON.** Follow, unfollow, create a post, and like return `400` with Express's HTML error page, as register already documented. The Errors section now gives the status code. The API behaves as before.
- **The public reference says to use an API key.** The access tokens the app uses work on the public endpoints, but they expire and aren't supported for other code.

## [0.2.1] - 2026-10-27

### Fixed

- **A value that isn't an API key returns `401`, not `500`.** A key without its `wck_` prefix, a key without `Bearer` in front, or anything else that's neither an API key nor an access token now returns `401` with `"Invalid API key"`, like any other wrong key. Before, it returned `500` with an HTML error page that included a stack trace. The internal endpoints return `403` with `"Token is invalid"` for it, as for any other bad token.

### Documentation

- **Get the current user and get a user no longer show `updatedAt`.** They never return it. **Search users** returns it, so its results now use a new `UserWithUpdatedAt` schema, which requires `updatedAt`. These endpoints behave as before.

## [0.2.0] - 2026-10-26

### Added

- **The API accepts API keys.** Developers can call the API with an API key instead of an access token. Send it as `Authorization: Bearer wck_...`. Create and delete keys on the new **API keys** page in the app: open your profile and select **API keys**.
- **Each key has the `read` scope, the `write` scope, or both.** Read endpoints need `read`. Follow, unfollow, create a post, delete a post, and like need `write`. A key without the scope gets `403`.
- **Keys have their own authentication errors:** `401` with `"Invalid API key"` for a wrong or deleted key, and `403` for a missing scope.

### Changed

- **Like or unlike a post's request body is now optional.**

### Fixed

- **A like without `userId` no longer adds `null` to `likes`.**

### Security

- **Search users no longer returns passwords.** Each user in the results used to include their encrypted password. Removing a response field is normally a breaking change. This one leaked secrets, so it ships as a fix.
- **Likes are always the caller's own.** Like or unlike a post used the `userId` in the body, so a client could like posts on behalf of any user. It now ignores `userId`, which is deprecated.

### Documentation

- **The public reference covers the 10 endpoints that accept API keys.** Register, sign in, and managing API keys are internal: they're in the full spec, marked `x-internal: true`, but not in the public one.
- **List followers, list followed users, and get a post are no longer in the docs.** They still work as before.

Access tokens work on every endpoint as before, so the app's existing features needed no changes. A client that still sends `userId` when liking gets the same response, but the like is now always its own.

## [0.1.0] - 2026-10-22

This is the first documented version, with 15 endpoints documented as they behaved.
