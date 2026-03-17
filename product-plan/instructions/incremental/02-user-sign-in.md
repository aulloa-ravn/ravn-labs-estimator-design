# Milestone 2: User Sign In

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement the User Sign In page — the standalone authentication entry point for the application.

## Overview

The sign-in page is a standalone full-page layout (no app shell) with a branded split design. Users authenticate via WorkOS AuthKit SSO with a single button click. The page handles loading states during SSO redirect and displays inline error messages for failed or unauthorized sign-in attempts.

**Key Functionality:**
- Split layout: branded left panel with product tagline, clean right panel with sign-in form
- Single "Sign in with SSO" button that initiates WorkOS AuthKit flow
- Loading state while redirecting to SSO provider
- Inline error handling with dismissible error banner and "Try Again" action
- Responsive: brand panel hidden on mobile, compact header shown instead
- Light and dark mode support

## Components Provided

Copy from `product-plan/sections/user-sign-in/components/`:

- `UserSignIn.tsx` — Full sign-in page with split layout, branding, SSO button, error handling, and responsive design

## Props Reference

See `types.ts` for full definitions. Key interfaces:

- `SignInState` — Current page state with status (idle/loading/error) and optional error
- `SignInError` — Error with code (sso_failed/unauthorized/session_expired/network_error), message, and description
- `Branding` — Product name, byline, tagline, and subtitle text

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSignIn` | User clicks "Sign in with SSO" button |
| `onDismissError` | User clicks X to dismiss the error banner |
| `onRetry` | User clicks "Try again" link in the error banner |

## Expected User Flows

### Flow 1: Sign In via SSO

1. User arrives at the sign-in page (unauthenticated)
2. User sees branded split layout with "Sign in to The Estimator" heading
3. User clicks "Sign in with SSO" button
4. Button shows loading spinner with "Redirecting to SSO…"
5. **Outcome:** User redirected to WorkOS AuthKit, then back to app after auth

### Flow 2: Handle Authentication Error

1. SSO flow fails or user is not authorized
2. User is redirected back to sign-in page with error state
3. Error banner appears showing specific error message and description
4. User clicks "Try again" to retry or dismisses the error
5. **Outcome:** User can attempt sign-in again

### Flow 3: Session Expired

1. User's session expires while using the app
2. User is redirected to sign-in page with session_expired error
3. Error banner shows "Session expired — please sign in again"
4. User clicks "Sign in with SSO" to re-authenticate
5. **Outcome:** User re-authenticated and returned to the app

## Empty States

- **Idle state (default):** Clean sign-in page with no error banner, SSO button enabled
- **Loading state:** SSO button shows spinner, button disabled to prevent double-clicks

## Testing

See `product-plan/sections/user-sign-in/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/user-sign-in/README.md` — Feature overview and design intent
- `product-plan/sections/user-sign-in/tests.md` — UI behavior test specs
- `product-plan/sections/user-sign-in/components/` — React component
- `product-plan/sections/user-sign-in/types.ts` — TypeScript interfaces
- `product-plan/sections/user-sign-in/sample-data.json` — Test data with error scenarios
- `product-plan/sections/user-sign-in/user-sign-in.png` — Visual reference

## Done When

- [ ] Standalone sign-in page renders without app shell
- [ ] Split layout: branded left panel, sign-in form right panel
- [ ] "Sign in with SSO" button triggers WorkOS AuthKit flow
- [ ] Loading state shows spinner in button during redirect
- [ ] Error states display correctly for all error codes (sso_failed, unauthorized, session_expired, network_error)
- [ ] Error banner is dismissible
- [ ] "Try Again" action works
- [ ] Responsive: brand panel hidden on mobile (<768px)
- [ ] Dark mode supported
