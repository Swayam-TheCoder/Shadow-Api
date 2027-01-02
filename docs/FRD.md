# Shadow API
## Frontend Development Documentation

### 1. Overview

The frontend is responsible for providing the user interface through which developers interact with Shadow API.

It should allow users to manage projects, create mock endpoints, configure responses and inspect API activity.

The interface should be modern, responsive, intuitive and developer-focused.

### 2. Technology Requirements

- React
- TypeScript
- Tailwind CSS
- React Router
- Axios or Fetch API
- A suitable JSON editor
- Reusable component architecture

Use the existing repository configuration wherever available.

### 3. Design Guidelines

- Modern developer-dashboard design.
- Dark theme as the primary theme.
- Purple/blue accent colors.
- Responsive layouts.
- Consistent typography.
- Reusable UI components.
- Proper loading and error states.
- Accessible forms and controls.

Avoid unnecessary animations and excessive decorative elements.

### 4. Required Pages

#### 4.1 Landing Page

Sections:
- Navigation bar.
- Hero section.
- Project introduction.
- Features overview.
- How it works.
- Usage example.
- Call-to-action.
- Footer.

Actions:
- Get Started.
- Login.
- Register.

#### 4.2 Authentication Pages

Required pages:
- Login.
- Registration.
- Forgot Password (if supported).

Responsibilities:
- Form validation.
- API integration.
- Authentication state management.
- Error handling.
- Session management.

#### 4.3 Dashboard

The dashboard should display:
- Total projects.
- Total endpoints.
- Active projects or servers.
- Total requests.
- Recent projects.
- Recent activity.

Required components:
- Sidebar.
- Navbar.
- Statistics cards.
- Project cards.
- Quick actions.

#### 4.4 Projects Page

Users should be able to:

- Create projects.
- View projects.
- Edit project details.
- Delete projects.
- Search projects.
- Open project workspaces.

Project fields:
- Project name.
- Description.
- Base path or identifier.

#### 4.5 Project Workspace

This page should display all endpoints belonging to a selected project.

Features:
- Endpoint listing.
- Create endpoint.
- Edit endpoint.
- Delete endpoint.
- Enable/disable endpoint.
- View mock API base URL.

Each endpoint should display:
- Name.
- HTTP method.
- Endpoint path.
- Enabled/disabled status.

#### 4.6 Endpoint Editor

This is the most important frontend module.

Users should be able to configure endpoints without writing backend code.

Required fields:

| Field | Description |
|---|---|
| Endpoint Name | Name of the endpoint |
| HTTP Method | GET, POST, PUT, PATCH, DELETE |
| Endpoint Path | Custom API path |
| Status Code | HTTP response status |
| Response Delay | Delay in milliseconds |
| Headers | Custom response headers |
| Response Body | JSON response |
| Enabled | Endpoint availability |

#### JSON Editor Requirements

- JSON syntax highlighting.
- JSON formatting.
- JSON validation.
- Error highlighting.
- Editable response body.
- Clear/reset functionality.

#### Response Preview

Display:
- Mock URL.
- HTTP method.
- Status code.
- Response headers.
- Response body.

Provide:
- Copy URL action.
- Test endpoint action.

#### 4.7 Mock Server Page

Features:
- Display mock API base URL.
- Copy base URL.
- View endpoint availability.
- Test endpoints.
- Display server information.

Explicit start/stop controls should only be included if supported by the backend architecture.

#### 4.8 Request History Page

Display incoming requests with:

- HTTP method.
- Requested URL.
- Response status.
- Response time.
- Timestamp.

Users should be able to inspect individual request details and clear request history.

#### 4.9 Settings Page

Possible settings:
- User profile.
- Account settings.
- Theme preferences.
- Project settings.
- CORS configuration.

### 5. Component Structure

Suggested structure:

```text
src/
├── components/
│   ├── common/
│   ├── layout/
│   ├── dashboard/
│   ├── projects/
│   ├── endpoints/
│   └── history/
├── pages/
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProjectsPage.tsx
│   ├── ProjectWorkspacePage.tsx
│   ├── EndpointEditorPage.tsx
│   ├── RequestHistoryPage.tsx
│   └── SettingsPage.tsx
├── services/
├── hooks/
├── context/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

This is a suggested structure. Follow the existing project architecture if it differs.

### 6. API Integration

Suggested environment variable:

```env
VITE_API_URL=http://localhost:5000
```

Example API request:

```typescript
const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/projects`
);

const data = await response.json();
```

The frontend must communicate with the backend through the documented API contracts.

### 7. Frontend Development Tasks

**Dashboard**
- Create dashboard layout.
- Implement sidebar and navigation.
- Create statistics cards.
- Display recent projects.

**Authentication**
- Build login page.
- Build registration page.
- Integrate authentication APIs.
- Handle authentication state.

**Project Management**
- Create project form.
- Implement project listing.
- Integrate project CRUD APIs.

**Endpoint Editor**
- Build endpoint configuration form.
- Integrate JSON editor.
- Implement client-side JSON validation.
- Build response preview.
- Integrate endpoint APIs.

**Request History**
- Create request listing.
- Create request detail view.
- Integrate history APIs.

### 8. Frontend Acceptance Criteria

- All pages are responsive.
- Navigation works correctly.
- Forms have proper validation.
- API integration works with the backend.
- Loading and error states are handled.
- Components are reusable.
- No unnecessary duplicate components.
- Relevant frontend tests pass.

### 9. Contributor Guidelines

- Check existing components before creating new ones.
- Follow TypeScript conventions.
- Avoid hardcoding API response data in production UI.
- Keep components focused.
- Use shared components where possible.
- Do not modify unrelated modules.
- Test changes before submitting a pull request.