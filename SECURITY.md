# Security Policy

## Supported Versions

`oe` has not published a stable release yet. Security fixes apply to the default branch until versioned releases exist.

## Reporting a Vulnerability

Please report suspected vulnerabilities privately through GitHub's private vulnerability reporting if it is enabled for this repository. If that is unavailable, contact the maintainer directly instead of opening a public issue.

Please include:

- A description of the issue and impact.
- Steps to reproduce.
- Any affected versions, commits, or configuration.
- Whether the issue is already public.

## Security Baseline

- Do not commit secrets or local credentials.
- Keep GitHub Actions permissions read-only unless a workflow has a specific release need.
- Keep package publishing disabled until the project has an intentional release process.
