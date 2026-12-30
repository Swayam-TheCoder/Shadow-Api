# Shadow API

> An open-source API mocking and simulation platform for frontend developers and teams.

Shadow API aims to help developers build and test frontend applications without waiting for a production backend. Users will be able to create mock endpoints manually or import an OpenAPI document, configure responses, and run a mock API.

## Project status

**Early planning / foundation stage.** This repository is a proposed project foundation. Features described as planned are not necessarily implemented yet. Check GitHub Issues and the project board for the current source of truth.

## Why Shadow API?

Frontend and backend development often happen in parallel. When a real endpoint is unavailable, frontend developers need reliable sample data and predictable error scenarios. Shadow API aims to provide a reusable mock backend instead of requiring every team to create one-off mocks.

## Planned MVP

1. Create and manage a project.
2. Create an endpoint by HTTP method and path.
3. Configure a JSON response and HTTP status code.
4. Run a mock endpoint and make requests to it.
5. Import a valid OpenAPI document (after the manual flow is stable).
6. Configure response delay and simulated error cases.

Later ideas include fake data generation, request history, environments, sharing and collaboration. These are not MVP commitments.

## Proposed technology

- Frontend: React, TypeScript, Tailwind CSS
- Backend/control plane: Node.js, Express, TypeScript
- Database: MongoDB, Mongoose
- OpenAPI parsing: an OpenAPI parser compatible with the supported specification version
- Validation: Ajv / JSON Schema
- Testing: Vitest and Supertest
- CI: GitHub Actions

The final versions and package choices will be recorded in the package manifests and architecture decisions.

## High-level architecture

- **Dashboard:** user interface for projects and endpoint configuration.
- **Control-plane API:** validates requests and manages users, projects, endpoints and mock-response configuration.
- **Mock runtime:** matches incoming requests to enabled endpoint definitions and returns configured responses.
- **Database:** persists project and endpoint configuration.

The initial implementation should favour a modular monolith. Do not introduce separate deployable services unless an accepted design decision explains the need.

## Repository layout (target)

```text
shadow-api/
├── apps/
│   ├── dashboard/          # React client
│   └── server/             # Express control plane and mock runtime
├── packages/
│   └── shared/             # Shared types and validation contracts, if needed
├── docs/
│   ├── architecture.md
│   ├── getting-started.md
│   └── decisions/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── README.md
```

This is a target layout, not a claim that every directory already exists.

## Getting started

The detailed setup guide is in [`docs/getting-started.md`](docs/getting-started.md). Until the app scaffolding is merged, there may be no runnable application yet.

## Contributing

Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening an issue or pull request. Start with an issue marked `good first issue` or discuss a proposed change before doing substantial work.

## Security

Do not submit real credentials, private API keys, personal data, or production secrets. See [SECURITY.md](SECURITY.md) for vulnerability reporting instructions once that policy is established.

## License

License selection is pending project-owner / organization approval. Do not assume the project is licensed until a LICENSE file is added.
