# oe

A small TypeScript starter for OE experiments.

`oe` is brand new. The current shape is intentionally modest: a strict TypeScript package, a tiny CLI, tests, formatting, linting, build output, and repository health files. It is private to npm for now so the package cannot be published accidentally while the idea is still forming.

## Status

- Package: `@marcus-bergh/oe`
- Runtime: Node.js 24 or newer
- Package manager: npm
- License: MIT
- Publish state: disabled with `"private": true`

## Quickstart

```sh
npm install
npm test
npm run check
```

Run the CLI after building:

```sh
npm run build
node dist/cli.js --help
node dist/cli.js --json
```

Use the library API:

```ts
import { createProjectSummary, project } from "@marcus-bergh/oe";

console.log(createProjectSummary(project));
```

## Scripts

| Command                | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `npm test`             | Run the Vitest test suite.                            |
| `npm run typecheck`    | Type-check without emitting files.                    |
| `npm run lint`         | Run ESLint with typed TypeScript rules.               |
| `npm run format:check` | Check formatting with Prettier.                       |
| `npm run build`        | Bundle ESM output and declaration files into `dist/`. |
| `npm run check`        | Run format, lint, typecheck, tests, and build.        |

## Roadmap

- Decide what `oe` should become: CLI, library, app, or docs-led project.
- Replace the starter metadata with the first real feature.
- Add release automation only after the package has a real public contract.
- Add examples once there is behavior worth demonstrating.

## Contributing

Contributions are welcome once the project direction is clearer. For now, small issues, questions, and focused patches are easiest to review. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Please do not open public issues for suspected vulnerabilities. See [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
