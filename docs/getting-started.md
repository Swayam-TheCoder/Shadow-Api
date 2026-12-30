# Getting Started

This guide explains how to set up and run Shadow API locally.

## Prerequisites

- Git
- Node.js 26.15.1
- npm 12.2.3
- A code editor such as VS Code

Use the versions specified in `.nvmrc`.

## Clone the repository

```bash
git clone https://github.com/Swayam-TheCoder/Shadow-Api.git
cd Shadow-Api
```

## Install dependencies

```bash
npm ci
```

## Run the development servers

```bash
npm run dev
```

The workspace starts the frontend and backend development servers.

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## Verify the backend

The initial health endpoint is:

`GET http://localhost:4000/api/health`

You can test it using PowerShell:

```powershell
Invoke-RestMethod http://localhost:4000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "shadow-api-server"
}
```

## Available commands

| Command                | Purpose                   |
| ---------------------- | ------------------------- |
| `npm run dev`          | Start development servers |
| `npm run build`        | Build all workspaces      |
| `npm test`             | Run tests                 |
| `npm run typecheck`    | Run TypeScript checks     |
| `npm run format`       | Format repository files   |
| `npm run format:check` | Check formatting          |

## Project structure

- `apps/client`: React frontend.
- `apps/server`: Express backend.
- `packages/shared`: Shared schemas and types.

## Troubleshooting

- Check Node.js with `node -v`.
- Check npm with `npm -v`.
- Run `npm ci` if dependencies need to be restored.
- Check the terminal output if a development server fails to start.
- Do not share `.env` files, credentials or access tokens in public issues.

## First contribution

1. Read [CONTRIBUTING.md](../CONTRIBUTING.md).
2. Check open issues.
3. Confirm the task with a maintainer.
4. Create a focused branch.
5. Implement and test your changes.
6. Submit a Pull Request.
