# Application Shell Specification

## Overview
The Estimator uses a collapsible sidebar navigation pattern inspired by Linear's clean, information-dense UI. The sidebar provides access to the three main areas (Estimates, Projects, Calibration) plus a prominent "New Estimate" action. The shell uses the indigo/amber/slate design token palette with Inter typography.

## Navigation Structure
- New Estimate → Create new estimate (primary CTA button)
- Estimates → Estimate list (all estimates by status: draft, in review, finalized)
- Projects → Historical project database
- Calibration → Calibration dashboard (accuracy metrics)

## User Menu
Located at the bottom of the sidebar. Shows user avatar (initials fallback), name, and role badge. Dropdown provides access to logout. No settings page — user/role management handled via WorkOS admin.

## Layout Pattern
Collapsible left sidebar (240px expanded, 64px collapsed) with content area filling the remaining width. Sidebar has a subtle border-right separator. Content area has its own scroll context — sidebar remains fixed. The sidebar collapses to icon-only view on narrow screens or via a toggle button.

## Responsive Behavior
- **Desktop (1024px+):** Full sidebar expanded with labels, content area fills remaining space
- **Tablet (768px–1023px):** Sidebar collapsed to icon-only (64px), expandable on hover or click
- **Mobile (<768px):** Sidebar hidden, accessible via hamburger menu in a top bar. Top bar shows logo and user avatar. Sidebar opens as an overlay sheet from the left.

## Design Notes
- Active nav item uses indigo-500 background tint with indigo-600 text
- Hover state uses slate-100 (light) / slate-800 (dark) background
- "New Estimate" button uses indigo-600 fill, always visible at top of sidebar
- Status counts (draft, in review) shown as subtle badges next to Estimates nav item
- Sidebar background: white (light) / slate-950 (dark) with right border
- Content area background: slate-50 (light) / slate-900 (dark)
