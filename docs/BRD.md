# Shadow API
## Backend Development Documentation

### 1. Overview

The backend is responsible for authentication, project management, endpoint configuration and mock API execution.

It consists of two logical systems:

1. Management API.
2. Mock Runtime Engine.

The Management API handles dashboard operations, while the Mock Runtime Engine processes incoming requests to user-created mock endpoints.

### 2. Technology Requirements

- Node.js.
- Express.js.
- TypeScript.
- MongoDB.
- Mongoose.
- JWT or an agreed secure session mechanism.
- Ajv / JSON Schema.
- Vitest / Supertest.

### 3. Backend Architecture

#### Management API

Responsibilities:
- Authentication.
- User management.
- Project management.
- Endpoint CRUD.
- Project settings.
- Request history retrieval.
- Analytics.

#### Mock Runtime Engine

Responsibilities:
- Receive incoming HTTP requests.
- Identify projects.
- Match endpoint configurations.
- Validate request matching.
- Apply configured response delays.
- Return mock responses.
- Record request information.

Both systems can initially operate within the same Express application.

### 4. Authentication Module

Required APIs:

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Current user |
| POST | /api/auth/refresh | Refresh access token |

Responsibilities:
- Validate credentials.
- Hash passwords.
- Authenticate users.
- Manage secure authentication tokens or sessions.
- Protect private routes.
- Handle authentication errors.

### 5. Project Management Module

Required APIs:

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/projects | Create project |
| GET | /api/projects | List projects |
| GET | /api/projects/:id | Get project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |

Project model:

```typescript
interface Project {
  name: string;
  description?: string;
  basePath: string;
  owner: string;
  createdAt: Date;
  updatedAt: Date;
}
```

Responsibilities:
- Create projects.
- Retrieve projects.
- Update project information.
- Delete projects.
- Verify ownership.
- Prevent unauthorized access.

### 6. Endpoint Management Module

Required APIs:

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/projects/:id/endpoints | Create endpoint |
| GET | /api/projects/:id/endpoints | List endpoints |
| GET | /api/endpoints/:id | Get endpoint |
| PUT | /api/endpoints/:id | Update endpoint |
| DELETE | /api/endpoints/:id | Delete endpoint |
| PATCH | /api/endpoints/:id/toggle | Toggle endpoint |

Endpoint model:

```typescript
interface Endpoint {
  projectId: string;
  name: string;
  method: string;
  path: string;
  statusCode: number;
  delay: number;
  headers: Record<string, string>;
  responseBody: unknown;
  enabled: boolean;
}
```

Responsibilities:
- Create endpoint configurations.
- Validate HTTP methods.
- Validate endpoint paths.
- Validate response JSON.
- Configure status codes.
- Configure headers.
- Configure response delays.
- Enable and disable endpoints.
- Prevent conflicting endpoint definitions.

### 7. Mock Runtime Engine

**Priority: Critical**

This is the main execution component of Shadow API.

The engine must dynamically process requests using endpoint configurations stored in the database.

Example:

```http
GET /mock/ecommerce/products
```

Configured response:

```json
{
  "success": true,
  "products": [
    {
      "id": 1,
      "name": "Laptop"
    }
  ]
}
```

Example external request:

```javascript
const response = await fetch(
  "https://mock.shadowapi.com/ecommerce/products"
);

const data = await response.json();
```

Runtime execution flow:

1. Receive incoming HTTP request.
2. Extract project identifier and endpoint path.
3. Find the matching project.
4. Match the HTTP method and endpoint path.
5. Check endpoint availability.
6. Apply configured delay.
7. Prepare response headers.
8. Send configured status code and response body.
9. Record request information.

Important implementation requirements:

- Do not manually create an Express route for every user endpoint.
- Implement a dynamic route resolver.
- Handle route conflicts.
- Support HTTP method matching.
- Support configurable response delays.
- Return proper 404 responses.
- Prevent disabled endpoints from executing.
- Handle unexpected runtime errors.

### 8. Advanced Runtime Capabilities

These features can be developed after the basic runtime.

#### 8.1 Path Parameters

Support endpoint patterns such as:

```text
/users/:id
```

#### 8.2 Query Parameters

Support requests such as:

```text
/products?category=electronics
```

#### 8.3 Dynamic Data Generation

Support configurable:
- Random IDs.
- Names.
- Email addresses.
- Dates.
- Numbers.
- Boolean values.

#### 8.4 Response Scenarios

Allow multiple predefined responses for one endpoint.

Example:
- Success: 200.
- Unauthorized: 401.
- Not found: 404.
- Server error: 500.

#### 8.5 Conditional Responses

Allow response selection based on configured request conditions such as:
- Query parameters.
- Path parameters.
- Request body.
- Request headers.

#### 8.6 OpenAPI Import

Allow users to import OpenAPI specifications and generate endpoint configurations.

### 9. Request History Module

Required APIs:

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/projects/:id/requests | Project request history |
| GET | /api/requests/:id | Request details |
| DELETE | /api/projects/:id/requests | Clear request history |
| GET | /api/projects/:id/analytics | Request statistics |

Request log model:

```typescript
interface RequestLog {
  projectId: string;
  endpointId?: string;
  method: string;
  path: string;
  statusCode: number;
  responseTime: number;
  timestamp: Date;
}
```

Responsibilities:
- Record incoming requests.
- Store response information.
- Retrieve request history.
- Support pagination.
- Provide basic analytics.
- Redact sensitive request data.

### 10. Database Collections

Use MongoDB collections:

**Users**
- Name.
- Email.
- Password hash.
- Account information.
- Timestamps.

**Projects**
- Project name.
- Description.
- Base path.
- Owner reference.
- Timestamps.

**Endpoints**
- Project reference.
- Endpoint name.
- HTTP method.
- Path.
- Status code.
- Delay.
- Headers.
- Response body.
- Enabled status.

**RequestLogs**
- Project reference.
- Endpoint reference.
- Method.
- Path.
- Status code.
- Response time.
- Timestamp.

Recommended indexes:
- User email.
- Project owner.
- Project ID.
- Endpoint project and method.
- Request log project and timestamp.

### 11. Backend Folder Structure

Suggested structure:

```text
src/
├── config/
│   ├── database.ts
│   └── environment.ts
├── modules/
│   ├── auth/
│   ├── users/
│   ├── projects/
│   ├── endpoints/
│   ├── mock-runtime/
│   ├── request-history/
│   └── analytics/
├── middleware/
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   └── rate-limit.middleware.ts
├── services/
├── utils/
├── routes/
└── server.ts
```

Each module should separate:
- Routes.
- Controllers.
- Services.
- Models.
- Validation.

### 12. Standard API Response Format

Successful response:

```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "id": "project123",
    "name": "E-commerce API"
  }
}
```

Error response:

```json
{
  "success": false,
  "message": "Project not found",
  "error": {
    "code": "PROJECT_NOT_FOUND"
  }
}
```

All Management APIs should follow consistent response conventions.

### 13. Security Requirements

- Hash passwords securely.
- Validate all user inputs.
- Protect management routes.
- Verify project ownership.
- Prevent unauthorized endpoint modification.
- Apply request rate limiting.
- Restrict unsafe CORS configurations.
- Limit response body size.
- Avoid exposing credentials in logs.
- Prevent users from accessing other users' project information.

### 14. Backend Development Priorities

**Phase 1 — Foundation**
- Database configuration.
- Authentication.
- User management.
- Project CRUD.

**Phase 2 — Endpoint Management**
- Endpoint CRUD.
- Endpoint validation.
- Response configuration.

**Phase 3 — Mock Runtime**
- Dynamic route resolution.
- Method matching.
- Response generation.
- Status codes.
- Response delays.

**Phase 4 — Monitoring**
- Request logging.
- Request history APIs.
- Basic analytics.

**Phase 5 — Advanced Capabilities**
- Path parameters.
- Query parameters.
- Dynamic data.
- Response scenarios.
- OpenAPI import.

### 15. Backend Acceptance Criteria

- APIs follow consistent response structures.
- Inputs are validated.
- Authentication and authorization work correctly.
- Project ownership is enforced.
- Endpoint configurations are stored correctly.
- Mock runtime dynamically matches configured endpoints.
- Correct status codes and response bodies are returned.
- Request history is recorded appropriately.
- Relevant automated tests pass.

### 16. Contributor Guidelines

- Review the existing code before implementation.
- Follow existing architecture.
- Do not duplicate functionality.
- Keep modules independent.
- Validate inputs and handle errors.
- Write tests for new functionality.
- Avoid unnecessary dependencies.
- Discuss architectural changes with the project admin.
