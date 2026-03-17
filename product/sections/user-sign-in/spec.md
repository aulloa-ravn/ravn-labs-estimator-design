# User Sign In Specification

## Overview
The User Sign In screen is a standalone full-page authentication entry point for The Estimator. It uses a split layout with a branded panel on the left (illustration, tagline, and product branding) and a sign-in form on the right with a single "Sign in with SSO" button that redirects to WorkOS AuthKit. The page includes inline error handling for failed or unauthorized sign-in attempts.

## User Flows
- User arrives at the sign-in page (unauthenticated or session expired)
- User sees a split layout: left panel with Estimator branding and tagline, right panel with sign-in
- User clicks "Sign in with SSO" button, which initiates the WorkOS AuthKit SSO flow
- If SSO fails or the user is not authorized, an inline error message appears on the sign-in page with a description and a "Try Again" action
- After successful authentication, user is redirected to the Estimates list (main app view)
- If user is already authenticated, they are redirected away from the sign-in page automatically

## UI Requirements
- Standalone full-page layout — no app shell or sidebar navigation
- Split layout: left brand panel (~45-50% width) and right sign-in panel (~50-55% width)
- Left panel: indigo gradient or deep indigo background, Estimator logo (Zap icon + name), product tagline, and a subtle decorative element or abstract illustration
- Right panel: clean white (light) / slate-950 (dark) background with centered sign-in card
- Sign-in card: Estimator logo at top, "Sign in to The Estimator" heading, brief subtitle, and a prominent "Sign in with SSO" button styled in indigo-600
- Error state: dismissible error banner above the SSO button showing error message and "Try Again" action
- "by Ravn" branding subtly placed in the left panel or footer
- Responsive: on mobile/tablet (<768px), left brand panel is hidden and the sign-in card fills the screen with a compact brand header
- Light and dark mode support using the product design tokens (indigo primary, slate neutral)

## Configuration
- shell: false
