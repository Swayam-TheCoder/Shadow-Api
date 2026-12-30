# Shadow API – Architecture (proposed)

## 1. Product goal

Shadow API provides configurable mock HTTP endpoints so frontend and integration developers can work before a production backend is ready.

## 2. Core concepts

- **User:** an account that can own or access projects.
- **Project:** a namespace containing endpoint definitions and settings.
- **Endpoint:** a request matcher, initially an HTTP method plus a path.
- **Mock response:** the response configuration associated with an endpoint: status code, JSON body and optional delay.
- **Runtime:** the HTTP request handler that matches an incoming request and returns a configured response.
- **OpenAPI import:** a workflow that converts supported OpenAPI operations into endpoint definitions. Import must validate and report unsupported constructs instead of silently misrepresenting them.

## 3. Logical components

### Dashboard

React + TypeScript UI. It calls the control-plane API; it should not connect directly to MongoDB.

### Control plane

Express + TypeScript application responsible for authentication, authorization, project management, endpoint configuration and specification import.

### Mock runtime

A controlled request-serving component. For the first version it may run in the same Node.js process as the control plane, but its routing and response logic should be isolated in modules so it can be separated later if justified.

### Persistence

MongoDB stores durable configuration. Avoid storing executable user-provided code. Store JSON data and validated configuration.

## 4. Request lifecycle

1. Client sends an HTTP request to a project-specific mock base URL.
2. Runtime normalizes and matches the HTTP method and path.
3. Runtime loads or retrieves the matching enabled endpoint configuration.
4. Runtime applies configured behaviour, such as a bounded response delay.
5. Runtime returns the configured status and JSON body.
6. Runtime records safe request metadata if request history is enabled.

Unknown routes should return a documented 404 response. Invalid runtime configuration should fail safely and must not crash the process.

## 5. Initial data model (draft)

### User

- `_id`
- `email` (unique, normalized)
- `passwordHash` (only if password authentication is selected)
- timestamps

### Project

- `_id`
- `ownerId`
- `name`
- `slug`
- timestamps

### Endpoint

- `_id`
- `projectId`
- `method`
- `path`
- `enabled`
- timestamps

### MockResponse

- `_id`
- `endpointId`
- `statusCode`
- `body` (JSON)
- `delayMs` (bounded integer)
- timestamps

This model is intentionally a starting point. Before implementation, decide whether an endpoint has one response or multiple scenarios, and define uniqueness rules for project + method + path. Add indexes to support lookup and enforce intended uniqueness.

## 6. Important design constraints

- Never execute arbitrary JavaScript from users, imported files or response bodies.
- Validate imported OpenAPI documents and impose file-size / complexity limits.
- Restrict allowed HTTP methods and validate paths.
- Bound response delays and response-body sizes.
- Enforce project-level authorization on every control-plane operation.
- Prevent path traversal and ambiguous route matching.
- Avoid leaking secrets in request logs.
- Define deterministic precedence when static and parameterized paths overlap.
- Do not promise production-grade availability or isolation until tested.

## 7. Testing strategy

- Unit tests: path normalization, route matching, validation and response configuration.
- Integration tests: create project, create endpoint, call mock endpoint, update configuration.
- Security tests: cross-project access denial, malformed input, oversized payloads and unsupported OpenAPI documents.
- Regression tests: every fixed bug should have a test where practical.

## 8. Decisions still required

Record decisions in `docs/decisions/` before they become hard-to-reverse implementation assumptions:

- Mock URL format and project slug strategy.
- Authentication approach.
- Single vs multiple response scenarios per endpoint.
- Supported OpenAPI versions and import behaviour.
- Request-history retention and privacy.
- Deployment and isolation strategy for public mock runtimes.
