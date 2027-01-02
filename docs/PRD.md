# Shadow API
## Project Documentation

### 1. Introduction

Shadow API is a developer-focused API mocking and simulation platform that allows developers to create, configure and run mock REST APIs without implementing an actual backend.

The platform is designed to help frontend developers work independently while backend development is still in progress.

Users can create projects, configure API endpoints, define JSON responses, customize HTTP status codes and simulate response delays through an intuitive dashboard.

### 2. Problem Statement

During application development, frontend developers often depend on backend APIs to retrieve and submit data.

However, backend development may take time, and APIs might not be available when frontend development begins.

This creates dependencies between frontend and backend teams and can slow down the overall development process.

Developers often create temporary mock data or manually configure local servers to overcome this problem.

Shadow API aims to simplify this process by providing a centralized platform for creating and managing mock REST APIs.

### 3. Project Objectives

- Enable developers to create mock REST APIs without writing backend route code.
- Reduce frontend dependency on backend availability.
- Provide configurable JSON responses.
- Support multiple HTTP methods and status codes.
- Simulate realistic API response delays.
- Provide reusable mock API URLs.
- Allow developers to manage multiple API projects.
- Make API mocking accessible through a simple dashboard.

### 4. Target Users

- Frontend developers.
- Full-stack developers.
- Backend developers testing API consumers.
- Students learning REST API integration.
- Development teams working on parallel frontend and backend development.

### 5. Core Features

#### 5.1 User Authentication
Users can register, log in and manage their accounts.

#### 5.2 Project Management
Users can create, view, update and delete their mock API projects.

#### 5.3 Endpoint Management
Users can create and configure endpoints using different HTTP methods.

Supported methods:
- GET
- POST
- PUT
- PATCH
- DELETE

#### 5.4 Custom Response Configuration
Users can define their own JSON response bodies, HTTP status codes and response headers.

#### 5.5 Response Delay Simulation
Users can configure delays to simulate real-world API response times.

#### 5.6 Dynamic Mock API URLs
Every configured endpoint receives a URL that can be consumed by external frontend applications.

#### 5.7 Request History
Users can inspect incoming mock API requests and their response information.

#### 5.8 Advanced Features
Planned advanced capabilities include:
- Query parameter support.
- Path parameter support.
- Dynamic data generation.
- Multiple response scenarios.
- Error simulation.
- OpenAPI specification import.
- Request analytics.

### 6. System Architecture

Shadow API consists of two major backend components.

**Management API**

Responsible for:
- Authentication.
- User management.
- Project management.
- Endpoint configuration.
- Request history retrieval.
- Project settings.

**Mock Runtime Engine**

Responsible for:
- Receiving external HTTP requests.
- Identifying the requested project and endpoint.
- Matching HTTP methods and paths.
- Applying response configurations.
- Returning mock responses.
- Recording request information.

### 7. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Specification | OpenAPI |
| Validation | Ajv / JSON Schema |
| Testing | Vitest / Supertest |
| Version Control | Git / GitHub |

### 8. User Workflow

1. User registers or logs in.
2. User opens the dashboard.
3. User creates a new project.
4. User creates an API endpoint.
5. User selects the HTTP method.
6. User configures the endpoint path.
7. User defines the response body and status code.
8. User saves the endpoint.
9. Shadow API generates an accessible mock endpoint URL.
10. User integrates that URL into their frontend application.
11. Incoming requests receive the configured mock responses.

### 9. Example Use Case

Suppose a developer is building an e-commerce application.

They need an endpoint:

`GET /products`

They create the endpoint in Shadow API and configure this response:

```json
{
  "success": true,
  "products": [
    {
      "id": 1,
      "name": "Laptop",
      "price": 50000
    },
    {
      "id": 2,
      "name": "Keyboard",
      "price": 2000
    }
  ]
}
```

Shadow API provides a mock URL that the developer can use in their React application.

The developer can continue frontend development without waiting for the actual product API.

### 10. Development Roadmap

**Phase 1 — Foundation**
- Project setup.
- Authentication.
- Dashboard.
- Project management.

**Phase 2 — Core API Mocking**
- Endpoint creation.
- Endpoint configuration.
- JSON response editor.
- Dynamic mock runtime.
- Status code and delay configuration.

**Phase 3 — Monitoring**
- Request history.
- Request details.
- Basic analytics.

**Phase 4 — Advanced Features**
- Dynamic data generation.
- Query and path parameters.
- Multiple response scenarios.
- OpenAPI import.

### 11. Expected Outcome

Shadow API should provide developers with a simple and reliable platform to create, manage and consume mock REST APIs.

The primary objective is to make frontend development independent of backend API availability.
