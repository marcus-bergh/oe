# Bootstrap Research

Research date: 2026-06-01

This repository started empty, so the first commit sets a conservative baseline rather than guessing a product.

## Decision

Bootstrap `oe` as a single-package TypeScript library with a tiny CLI.

This gives the repo a tested package surface, runnable command, CI, docs, and safety defaults while preserving room to become a web app, larger CLI, library, or monorepo later.

## Sources Checked

- GitHub README guidance: <https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes>
- GitHub licensing guidance: <https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository>
- Choose a License: <https://choosealicense.com/>
- GitHub community profile guidance: <https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/about-community-profiles-for-public-repositories>
- GitHub security and analysis settings: <https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository>
- GitHub Actions security hardening: <https://docs.github.com/en/actions/how-tos/security-for-github-actions/security-guides/security-hardening-for-github-actions>
- GitHub workflow syntax and permissions: <https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax>
- Dependabot options reference: <https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference>
- Node.js release schedule: <https://github.com/nodejs/release>
- Vitest documentation: <https://vitest.dev/guide/>
- typescript-eslint typed linting: <https://typescript-eslint.io/getting-started/typed-linting>
- tsup documentation: <https://tsup.egoist.dev/>
- Prettier installation guidance: <https://prettier.io/docs/install>

## Tradeoffs

| Option             | Why not first                                                          |
| ------------------ | ---------------------------------------------------------------------- |
| Vite app           | Overfits the repo around a browser UI before a product exists.         |
| Docs site          | Adds site machinery before there is much to document.                  |
| Monorepo           | Adds orchestration before there are multiple packages or apps.         |
| Release automation | Creates accidental publishing risk before the package contract exists. |

## Safety Defaults

- Package is scoped and private.
- npm package contents use a restrictive `files` allowlist.
- CI uses `permissions: contents: read`.
- `.gitignore` covers local env files, logs, and known credential paths.
- Dependabot is grouped and weekly to avoid day-one notification noise.
