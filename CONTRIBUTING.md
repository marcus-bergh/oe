# Contributing

Thanks for taking a look at `oe`.

This project is new, so small, focused contributions are preferred until the direction settles.

## Local Setup

```sh
npm install
npm run check
```

## Pull Requests

- Keep each pull request focused on one change.
- Add or update tests for behavior changes.
- Run `npm run check` before opening a pull request.
- Avoid adding release or publish automation without a separate discussion.

## Development Notes

- The package is intentionally marked `"private": true`.
- Public package contents are constrained by the `files` allowlist in `package.json`.
- CI uses read-only repository permissions.
