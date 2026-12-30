# Shadow API

An open-source API mocking and simulation platform that aims to help frontend developers and teams build and test applications without waiting for a production backend.

## Project Status

**Foundation in progress - early development.**

The repository currently contains the initial frontend, backend and shared-package scaffolding, along with basic automated tests.

The complete API mocking product is not implemented yet. Features described below are planned, not currently available.

## Why Shadow API?

Frontend and backend development often happen in parallel. When a real API is unavailable, frontend developers need predictable responses and error scenarios to continue building and testing their applications.

Shadow API aims to provide a reusable platform for creating, configuring and running mock HTTP endpoints.

## Planned MVP

- Create and manage projects.
- Define endpoints using HTTP methods and paths.
- Configure JSON response bodies and HTTP status codes.
- Run mock endpoints and send HTTP requests.
- Import supported OpenAPI documents.
- Simulate response delays and error scenarios.

These are development goals, not completed features.

## Technology Stack

| Area               | Technology                              |
| ------------------ | --------------------------------------- |
| Frontend           | React, TypeScript, Vite                 |
| Styling            | Tailwind CSS                            |
| Backend            | Node.js, Express, TypeScript            |
| Database           | MongoDB, Mongoose (planned integration) |
| Validation         | Zod                                     |
| Testing            | Vitest, Supertest                       |
| Package management | npm workspaces                          |
| CI                 | GitHub Actions                          |

## Repository Structure

```text
ShadowApi/
|-- apps/
|   |-- client/          # React frontend
|   `-- server/          # Express backend
|-- packages/
|   `-- shared/          # Shared schemas and types
|-- docs/
|   |-- architecture.md
|   |-- getting-started.md
|   `-- project-scope.md
|-- .github/
|   `-- pull_request_template.md
|-- CONTRIBUTING.md
|-- README.md
|-- package.json
`-- tsconfig.base.json
```

## Getting Started

### Prerequisites

- Node.js 26.15.1
- npm 12.2.3
- Git

Use the versions specified in `.nvmrc` and `package.json`.

### Installation

```bash
git clone https://github.com/Swayam-TheCoder/Shadow-Api.git
cd Shadow-Api
npm install
```

### Run in development

```bash
npm run dev
```

The frontend and backend development servers are configured to run through the root workspace command.

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

### Verify the backend

The initial backend health endpoint is:

```http
GET http://localhost:4000/api/health
```

### Available commands

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start workspace development servers      |
| `npm run build`        | Build shared, server and client packages |
| `npm test`             | Run workspace tests                      |
| `npm run typecheck`    | Run TypeScript checks                    |
| `npm run format`       | Format repository files                  |
| `npm run format:check` | Check formatting                         |

## Contributing

Contributions are welcome!

Before starting work:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md).
2. Check existing issues and pull requests.
3. Discuss substantial changes with a maintainer.
4. Choose an issue with clear acceptance criteria.

Please keep contributions focused, documented and tested.

## Documentation

- [Architecture](docs/architecture.md)
- [Getting Started](docs/getting-started.md)
- [Project Scope](docs/project-scope.md)
- [Contribution Guidelines](CONTRIBUTING.md)

## Security

Do not commit credentials, API keys, passwords, private keys or production data.

Please report security vulnerabilities privately. See [SECURITY.md](SECURITY.md) for the vulnerability reporting policy.

## License

This project is intended to be released under the MIT License. See [LICENSE](LICENSE) for the license terms.
