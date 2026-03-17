# User Sign In

## Overview

The User Sign In screen is a standalone full-page authentication entry point for The Estimator. It uses a split layout with a branded panel on the left (indigo gradient, tagline, and product branding) and a sign-in form on the right with a single "Sign in with SSO" button that redirects to WorkOS AuthKit. The page includes inline error handling for failed or unauthorized sign-in attempts.

## User Flows

- User arrives at the sign-in page (unauthenticated or session expired)
- User sees split layout: left brand panel, right sign-in panel
- User clicks "Sign in with SSO" to initiate WorkOS AuthKit SSO flow
- If SSO fails or user is unauthorized, inline error message appears with "Try Again"
- After successful auth, user is redirected to the Estimates list
- Already authenticated users are redirected away automatically

## Design Decisions

- Split layout (left brand, right form) creates a polished, professional first impression
- Deep indigo gradient with decorative orbs and grid pattern on the brand panel
- Single SSO button keeps the interface clean — no email/password complexity
- Inline error banner is dismissible and includes specific error context
- Mobile responsive: brand panel hidden, compact header replaces it
- Loading state shows spinner with "Redirecting to SSO…" text in the button
- Standalone page — no app shell/sidebar navigation

## Data Shapes

**Entities:** SignInState, SignInError, Branding

## Visual Reference

See `user-sign-in.png` for the target UI design.

## Components Provided

- `UserSignIn` — Full sign-in page with split layout, branding, SSO button, and error handling

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSignIn` | User clicks "Sign in with SSO" |
| `onDismissError` | User dismisses the error banner |
| `onRetry` | User clicks "Try Again" after an error |
