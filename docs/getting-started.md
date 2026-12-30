# Getting started

## Current status

This guide describes the intended local setup. The repository is in its foundation stage, so exact scripts and environment variable names must be aligned with the implementation when the first scaffolding PR is merged. Do not invent `.env` values; use `.env.example` as the source of truth.

## Prerequisites

- Git
- Node.js LTS (use the version specified in `.nvmrc` or `package.json` once added)
- npm
- MongoDB local instance or an approved development database
- VS Code or another editor

## Clone the repository

```bash
git clone https://github.com/<organization>/shadow-api.git
cd shadow-api
```

## Install dependencies

Run the command documented by the root `package.json` after the workspace is created. For an npm-workspaces monorepo, this will usually be:

```bash
npm install
```

## Environment setup

When `.env.example` is available:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `.env` with local development values. Never commit `.env`.

## Run and test

Use the actual scripts from `package.json`. Common conventions may be:

```bash
npm run dev
npm test
npm run lint
npm run typecheck
```

These commands become valid only when the corresponding scripts are added. Check `package.json` first.

## Troubleshooting

- Check Node.js version with `node -v`.
- Check npm version with `npm -v`.
- Confirm MongoDB is running and the connection string is correct.
- If dependencies are inconsistent, share the exact error and lockfile state before deleting files or changing package versions.
- Never post environment files, tokens or credentials in Issues.

## First contribution

Start with an issue labelled `good first issue`. Confirm scope with a maintainer, create a branch, implement the smallest complete change, run available checks and open a PR using the repository template.
