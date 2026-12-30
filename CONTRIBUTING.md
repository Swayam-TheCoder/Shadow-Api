# Contributing to Shadow API

Thank you for considering a contribution! Shadow API is being built in the open. We value clear communication, small reviewable changes, tests and respectful collaboration.

## Before you start

1. Read the README and `docs/architecture.md`.
2. Check existing Issues and Pull Requests to avoid duplicate work.
3. Comment on an issue and wait for maintainer confirmation before starting a substantial task.
4. Ask questions when acceptance criteria or design details are unclear.

A maintainer assigning an issue does not guarantee that a PR will be merged; changes must meet the acceptance criteria and pass review.

## Ways to contribute

- Code: dashboard, control-plane API, mock runtime, validation.
- Tests: unit, integration and regression tests.
- Documentation: setup guides, examples and explanations.
- UX/accessibility: improve usability and keyboard access.
- Bug reports: provide reproducible steps and expected vs actual behaviour.

## Development workflow

1. Fork the repository.
2. Clone your fork.
3. Create a focused branch from the default branch.
4. Make a small, relevant change.
5. Add or update tests and documentation.
6. Run the checks available in the repository.
7. Commit with a clear message.
8. Push your branch and open a PR against the upstream default branch.
9. Respond constructively to review feedback.

Example commands (replace the URL and branch name with the real repository values):

```bash
git clone https://github.com/<your-username>/shadow-api.git
cd shadow-api
git remote add upstream https://github.com/<organization>/shadow-api.git
git switch -c feat/short-description
```

If you already cloned the upstream repository, fork it first and set `origin` to your fork; keep `upstream` pointing to the original repository.

## Branch naming

- `feat/short-description`
- `fix/short-description`
- `docs/short-description`
- `test/short-description`
- `chore/short-description`

## Commit messages

Use concise messages with a type prefix:

- `feat: add endpoint response configuration`
- `fix: handle unmatched mock routes`
- `docs: explain local setup`
- `test: cover route matching`
- `chore: configure linting`

## Pull request expectations

A PR should:

- Explain the problem and the approach.
- Link the relevant issue (for example, `Closes #12`).
- Be limited to one logical change where practical.
- Include tests for changed behaviour.
- Update documentation when setup, API behaviour or user-facing features change.
- Avoid unrelated formatting or dependency changes.
- Include screenshots or a short recording for meaningful UI changes.

Do not merge your own PR unless repository policy explicitly permits it. Maintainers make the final merge decision.

## Code quality and safety

- Validate all untrusted input at system boundaries.
- Never execute arbitrary JavaScript supplied in a mock response or imported specification.
- Do not commit `.env` files, tokens, passwords, private keys or real user data.
- Avoid logging secrets or sensitive request bodies.
- Keep error responses predictable and do not expose stack traces to API clients.
- Add tests for path matching, HTTP methods, invalid specifications and access control as relevant.
- Do not add a dependency without explaining why it is needed.

## Review process

Automated tools, including linters, tests and AI review tools, are helpers—not substitutes for human review. A green bot check does not guarantee correctness or security. Address reviewer comments or explain respectfully why a suggestion is not applicable.

## Need help?

Open a GitHub Discussion or comment on the relevant issue. Include the command you ran, the relevant error output, your environment and what you expected to happen. Remove secrets and personal information before sharing logs.
