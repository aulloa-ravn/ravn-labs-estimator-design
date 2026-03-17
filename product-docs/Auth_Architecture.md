# Authentication Architecture

## Overview

The Estimator uses **WorkOS AuthKit** for authentication, restricted to Ravn employees only (no external/client access for MVP). WorkOS handles identity management, SSO, and session handling via its hosted auth flow (AuthKit), while the NestJS API validates sessions and manages app-level authorization.

### Key Decisions

| Decision            | Choice                                     | Rationale                                                                 |
| ------------------- | ------------------------------------------ | ------------------------------------------------------------------------- |
| Auth provider       | WorkOS AuthKit                             | Enterprise SSO support, managed UI, simple integration                    |
| Session strategy    | Cookie-based sessions (WorkOS-managed)     | Secure by default, no client-side token storage                           |
| Authorization model | Role-based (RBAC)                          | Matches org structure: partner, senior_engineer, engineer, viewer         |
| Token validation    | Server-side via WorkOS SDK                 | API never trusts the client; every request validated                      |
| Frontend auth state | Zustand store (`useAuthStore`)             | Lightweight, no provider wrapper, backed by `GET /auth/me`                |
| SSO initiation      | Server-side redirect via `GET /auth/login` | No frontend SDK needed, browser redirects to WorkOS via API endpoint      |
| Backend SDK         | `@workos-inc/node`                         | Official WorkOS Node.js SDK, works with any Node backend including NestJS |

---

## Architecture Overview

```mermaid
graph TB
    subgraph Client ["React Frontend (Vercel)"]
        SPA[React App]
        AuthStore[Zustand Auth Store]
        SignInPage[Sign-In Page]
        ProtectedRoutes[Protected Routes]
    end

    subgraph Auth ["WorkOS AuthKit (Hosted)"]
        AuthUI[Hosted Login UI]
        SessionMgmt[Session Management]
        UserDir[User Directory]
    end

    subgraph API ["NestJS API (Railway/Render)"]
        LoginEndpoint[GET /auth/login]
        CallbackEndpoint[GET /auth/callback]
        AuthGuard[Auth Guard]
        RolesGuard[Roles Guard]
        AuthModule[Auth Module]
        UserService[User Service]
        Controllers[Protected Controllers]
    end

    subgraph DB ["PostgreSQL (Supabase)"]
        UsersTable[(users table)]
    end

    SPA --> AuthStore
    SignInPage -->|window.location.href| LoginEndpoint
    LoginEndpoint -->|302 redirect| AuthUI
    AuthUI -->|Redirect with auth code| CallbackEndpoint
    CallbackEndpoint -->|Set cookie + redirect| SPA
    AuthStore -->|GET /auth/me| AuthGuard

    SPA -->|API requests with session cookie| AuthGuard
    AuthGuard -->|Validate session via WorkOS SDK| SessionMgmt
    AuthGuard --> RolesGuard
    RolesGuard --> Controllers
    AuthModule --> UserService
    UserService --> UsersTable
```

---

## Authentication Flows

### 1. Login Flow

The user visits the sign-in page and clicks "Sign in with SSO". The browser navigates to `GET /auth/login`, which 302-redirects to WorkOS AuthKit. After successful authentication, WorkOS redirects to the callback endpoint which exchanges the code for a session.

```mermaid
sequenceDiagram
    actor User
    participant React as React App
    participant API as NestJS API
    participant AuthKit as WorkOS AuthKit
    participant DB as PostgreSQL

    User->>React: Visits app (unauthenticated)
    React->>React: Zustand auth store calls GET /auth/me
    API-->>React: 401 Unauthorized
    React->>React: Redirect to /sign-in
    User->>React: Clicks "Sign in with SSO"
    React->>API: window.location.href → GET /auth/login
    API->>AuthKit: 302 redirect to AuthKit login page
    User->>AuthKit: Enters credentials (email/SSO)
    AuthKit->>AuthKit: Authenticates user
    AuthKit->>API: Redirect to GET /auth/callback?code=...
    API->>AuthKit: Exchange code for user profile + session
    AuthKit-->>API: { user, sealedSession }
    API->>DB: Upsert user by workos_user_id
    DB-->>API: User record
    API->>API: Create HTTP-only session cookie
    API-->>React: Set-Cookie + redirect to frontend
    React->>React: Zustand fetches /auth/me, renders dashboard
```

### 2. Authenticated API Request

Every API request includes the session cookie. The NestJS auth guard validates it server-side before the request reaches any controller.

```mermaid
sequenceDiagram
    actor User
    participant React as React App
    participant Guard as NestJS Auth Guard
    participant WorkOS as WorkOS SDK
    participant Controller as NestJS Controller
    participant DB as PostgreSQL

    User->>React: Performs action (e.g., create estimate)
    React->>Guard: API request with session cookie
    Guard->>WorkOS: Validate session / verify access token
    WorkOS-->>Guard: { valid, user }

    alt Session valid
        Guard->>Guard: Attach user to request context
        Guard->>Controller: Forward request
        Controller->>DB: Execute business logic
        DB-->>Controller: Result
        Controller-->>React: 200 OK + data
    else Session expired / invalid
        Guard-->>React: 401 Unauthorized
        React->>React: Redirect to /sign-in
    end
```

### 3. Token Refresh Flow

WorkOS AuthKit handles token refresh transparently. When an access token expires, the refresh token is used to obtain a new one without user interaction.

```mermaid
sequenceDiagram
    participant React as React App
    participant API as NestJS API
    participant WorkOS as WorkOS SDK

    React->>API: API request with session cookie
    API->>WorkOS: Validate access token
    WorkOS-->>API: Token expired

    API->>WorkOS: Refresh session (refresh token)
    WorkOS-->>API: New access token + refresh token
    API->>API: Update session cookie
    API-->>React: Set-Cookie (updated) + response data
```

### 4. Logout Flow

```mermaid
sequenceDiagram
    actor User
    participant React as React App
    participant API as NestJS API
    participant WorkOS as WorkOS SDK

    User->>React: Clicks logout
    React->>API: POST /auth/logout
    API->>WorkOS: Revoke session
    API->>API: Clear session cookie
    API-->>React: 200 OK
    React->>React: Zustand clears state, redirect to /sign-in
```

---

## Authorization (RBAC)

### Roles

Roles are stored in the `users` table and mapped from WorkOS user metadata on first login / sync.

| Role              | Permissions                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `partner`         | Full access: create, review, finalize, export, manage projects, view calibration, manage users    |
| `senior_engineer` | Create estimates, review & adjust, finalize, export, manage historical projects, view calibration |
| `engineer`        | Create estimates, view estimates, limited review (no finalize), view calibration                  |
| `viewer`          | Read-only access to finalized estimates and calibration dashboard                                 |

### Role Enforcement

```mermaid
flowchart LR
    Request([Incoming Request]) --> AuthGuard{Auth Guard}
    AuthGuard -->|Invalid session| Reject401[401 Unauthorized]
    AuthGuard -->|Valid session| RolesGuard{Roles Guard}
    RolesGuard -->|Missing role| Reject403[403 Forbidden]
    RolesGuard -->|Authorized| Controller[Controller Handler]
```

Roles are enforced via a custom NestJS decorator and guard:

```typescript
// Usage on controllers/routes
@Roles('partner', 'senior_engineer')
@UseGuards(AuthGuard, RolesGuard)
@Post('estimates/:id/finalize')
async finalizeEstimate(@Param('id') id: string) { ... }
```

---

## Implementation Components

### Frontend (React)

| Component                | Responsibility                                                               |
| ------------------------ | ---------------------------------------------------------------------------- |
| `useAuthStore` (Zustand) | Manages auth state (`user`, `status`), exposes `fetchUser()` and `logout()`  |
| `SignInScreen` page      | Standalone sign-in page at `/sign-in`, initiates SSO via `GET /auth/login`   |
| `UserSignIn` component   | Presentational sign-in UI with branding, SSO button, error banner            |
| `DashboardLayout`        | Calls `fetchUser()` on mount, redirects unauthenticated users to `/sign-in`  |
| `apiClient`              | Fetch wrapper with `credentials: 'include'` for cross-origin session cookies |

### Backend (NestJS)

| Component        | Responsibility                                                          |
| ---------------- | ----------------------------------------------------------------------- |
| `AuthModule`     | Registers auth guard, WorkOS SDK, and user service                      |
| `AuthController` | Handles `/auth/login`, `/auth/callback`, `/auth/logout`, `/auth/me`     |
| `AuthGuard`      | Global guard — validates session cookie via WorkOS SDK on every request |
| `RolesGuard`     | Route-level guard — checks user role against `@Roles()` decorator       |
| `@CurrentUser()` | Parameter decorator to inject authenticated user into handlers          |
| `UserService`    | Upserts user on login, syncs role from WorkOS metadata                  |

### API Endpoints

| Method | Path             | Description                                          | Auth          |
| ------ | ---------------- | ---------------------------------------------------- | ------------- |
| `GET`  | `/auth/login`    | 302 redirect to WorkOS AuthKit for SSO               | Public        |
| `GET`  | `/auth/callback` | Handles WorkOS redirect, exchanges code, sets cookie | Public        |
| `POST` | `/auth/logout`   | Revokes session, clears cookie                       | Authenticated |
| `GET`  | `/auth/me`       | Returns current user profile and role                | Authenticated |

---

## Environment Variables

| Variable                 | Description                                                                     |
| ------------------------ | ------------------------------------------------------------------------------- |
| `WORKOS_CLIENT_ID`       | WorkOS Client ID (`client_...`)                                                 |
| `WORKOS_API_KEY`         | WorkOS API Secret Key (`sk_test_...` for dev)                                   |
| `WORKOS_REDIRECT_URI`    | Callback URL (e.g. `http://localhost:3000/auth/callback`)                       |
| `WORKOS_COOKIE_PASSWORD` | Password for cookie encryption (min 32 characters)                              |
| `VITE_API_URL`           | Frontend env var pointing to API base URL (defaults to `http://localhost:3000`) |

---

## Security Considerations

- **Cookies**: `HttpOnly`, `Secure`, `SameSite=Lax`, scoped to API domain
- **CORS**: Configured to allow only the frontend origin with credentials
- **CSRF**: `SameSite=Lax` cookies mitigate CSRF for state-changing requests; consider adding a CSRF token for additional protection if needed
- **No client-side tokens**: Access tokens are never exposed to JavaScript — stored server-side or in HTTP-only cookies only
- **Rate limiting**: Apply rate limits on `/auth/*` endpoints to prevent brute force
- **Ravn-only access**: WorkOS organization configured to allow only `@ravn.co` domain emails
