# Contributing to Shadow API



Thank you for considering contributing to Shadow API! We welcome code, tests, documentation, bug reports and accessibility improvements.



\## Before you start



1\. Read the \[README](README.md) and \[architecture guide](docs/architecture.md).

2\. Check existing GitHub Issues and Pull Requests.

3\. Discuss substantial changes with a maintainer before implementation.

4\. Confirm the issue's acceptance criteria before starting.



\## Development setup



Prerequisites:

\- Git

\- Node.js 26.15.1

\- npm 12.2.3



Clone the repository:



```bash

git clone https://github.com/Swayam-TheCoder/Shadow-Api.git

cd Shadow-Api

npm ci

```



Start development servers:



```bash

npm run dev

```



\## Project structure



\- `apps/client`: React, Vite and TypeScript frontend.

\- `apps/server`: Express and TypeScript backend.

\- `packages/shared`: Shared schemas and types.



\## Development workflow



1\. Fork the repository.

2\. Clone your fork.

3\. Create a focused branch from `main`.

4\. Implement your change.

5\. Add or update tests and documentation.

6\. Run the relevant checks.

7\. Commit and push your changes.

8\. Open a Pull Request against the upstream `main` branch.



Example branch commands:



```bash

git switch -c feat/short-description

git add .

git commit -m "feat: describe your change"

git push -u origin feat/short-description

```



\## Available checks



```bash

npm run build

npm test

npm run typecheck

npm run format:check

```



\## Branch naming



\- `feat/short-description`

\- `fix/short-description`

\- `docs/short-description`

\- `test/short-description`

\- `chore/short-description`



\## Commit messages



Use clear prefixes such as `feat:`, `fix:`, `docs:`, `test:` and `chore:`.



\## Pull Request expectations



\- Explain the problem and your implementation.

\- Link the relevant issue when applicable.

\- Keep changes focused.

\- Include tests for changed behaviour.

\- Update documentation when necessary.

\- Include screenshots for meaningful UI changes.

\- Respond constructively to review feedback.



All PRs require maintainer review. Automated and AI reviews do not replace human review.



\## Code quality and security



\- Validate untrusted input at system boundaries.

\- Never execute arbitrary JavaScript supplied through mock definitions.

\- Never commit `.env` files, credentials, tokens or private keys.

\- Avoid logging secrets or sensitive request bodies.

\- Do not expose stack traces to API clients.

\- Explain the need before adding dependencies.



\## Need help?



Open an issue or GitHub Discussion. Include relevant commands, errors and environment details. Remove secrets before sharing logs.
