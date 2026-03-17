# Test Specs: User Sign In

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The User Sign In page provides SSO authentication via WorkOS AuthKit. Key flows: signing in, handling errors, and responsive behavior. This is a standalone page without the app shell.

---

## User Flow Tests

### Flow 1: Sign In via SSO

**Scenario:** User signs in with their organization's SSO

#### Success Path

**Setup:**
- User is unauthenticated
- State is idle (no error)

**Steps:**
1. User sees the split layout with branding on left and sign-in on right
2. User sees heading "Sign in to The Estimator"
3. User sees subtitle about signing in with Ravn account
4. User clicks "Sign in with SSO" button

**Expected Results:**
- [ ] onSignIn callback fires
- [ ] Button shows loading state: spinner + "Redirecting to SSO…"
- [ ] Button is disabled during loading

### Flow 2: Handle SSO Error

**Scenario:** SSO authentication fails

**Setup:**
- State is error with code "sso_failed"

**Steps:**
1. Error banner appears above the SSO button
2. Banner shows "Sign-in failed" heading
3. Banner shows description: "We couldn't complete the SSO authentication..."
4. User clicks "Try again" link in the error banner

**Expected Results:**
- [ ] Error banner is visible with red styling
- [ ] Error message and description match the error object
- [ ] "Try again" link triggers onRetry callback
- [ ] Dismiss (X) button triggers onDismissError callback

### Flow 3: Handle Unauthorized Access

**Setup:**
- State is error with code "unauthorized"

**Expected Results:**
- [ ] Error banner shows "Access denied"
- [ ] Description mentions contacting a Ravn partner
- [ ] SSO button is still visible below the error

### Flow 4: Handle Session Expired

**Setup:**
- State is error with code "session_expired"

**Expected Results:**
- [ ] Error banner shows "Session expired"
- [ ] Description prompts user to sign in again

---

## Empty State Tests

### Default Idle State

**Setup:** State is `{ status: "idle", error: null }`

**Expected Results:**
- [ ] No error banner visible
- [ ] SSO button shows "Sign in with SSO" with arrow icon
- [ ] Button is enabled and clickable

### Loading State

**Setup:** State is `{ status: "loading", error: null }`

**Expected Results:**
- [ ] Button shows spinner animation and "Redirecting to SSO…"
- [ ] Button is disabled (not clickable)

---

## Component Interaction Tests

### UserSignIn

**Renders correctly:**
- [ ] Left brand panel shows product name "The Estimator"
- [ ] Left brand panel shows tagline text
- [ ] Left brand panel shows "by Ravn" footer
- [ ] Left brand panel shows "ESTIMATE SMARTER" accent text
- [ ] Right panel shows Estimator logo and name
- [ ] Right panel shows "Sign in to The Estimator" heading
- [ ] Right panel shows subtitle text
- [ ] Right panel shows SSO button
- [ ] Footer shows copyright with current year

**Error banner interactions:**
- [ ] Clicking X button calls onDismissError
- [ ] Clicking "Try again" calls onRetry
- [ ] Error banner shows AlertCircle icon

---

## Edge Cases

- [ ] Very long error description wraps properly in the error banner
- [ ] Network error state shows appropriate message about connectivity
- [ ] Rapid clicking SSO button doesn't fire multiple onSignIn calls when loading
- [ ] All 4 error codes render correctly (sso_failed, unauthorized, session_expired, network_error)

---

## Accessibility Checks

- [ ] SSO button is keyboard accessible (Tab + Enter/Space)
- [ ] Error banner dismiss button is keyboard accessible
- [ ] Error messages have appropriate ARIA roles for screen readers
- [ ] Loading state button has aria-disabled or disabled attribute
- [ ] Focus is visible on all interactive elements

---

## Sample Test Data

```typescript
const idleState = {
  status: "idle" as const,
  error: null,
};

const loadingState = {
  status: "loading" as const,
  error: null,
};

const errorState = {
  status: "error" as const,
  error: {
    code: "sso_failed" as const,
    message: "Sign-in failed",
    description: "We couldn't complete the SSO authentication. Please try again or contact your administrator.",
  },
};

const unauthorizedState = {
  status: "error" as const,
  error: {
    code: "unauthorized" as const,
    message: "Access denied",
    description: "Your account is not authorized to access The Estimator. Contact a Ravn partner to request access.",
  },
};

const mockBranding = {
  productName: "The Estimator",
  byLine: "by Ravn",
  tagline: "AI-powered project estimation that learns from every engagement.",
  subtitle: "Sign in with your Ravn account to access project estimates, historical data, and calibration insights.",
};
```
