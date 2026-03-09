# Application Shell Specification

## Overview
The Estimator uses a sidebar navigation pattern inspired by Linear and Notion — clean, information-dense, and keyboard-friendly. The sidebar provides persistent access to the four main areas of the app, with the estimation workflow (PRD → AI → Review → Output) consolidated under a single "Estimates" list view.

## Navigation Structure
- **New Estimate** → Starts the PRD ingestion workflow (prominent CTA button)
- **Estimates** → List of all estimates with status, date, and filters (default view)
- **Projects** → Historical project database for comparables
- **Calibration** → Accuracy tracking dashboard
- ---
- **Settings** → App settings (bottom of sidebar)

## User Menu
Located at the bottom of the sidebar, above the Settings link. Shows:
- User avatar (initials fallback)
- User name
- User role (partner, senior engineer, engineer, viewer)
- Dropdown with: Profile, Logout

## Layout Pattern
- **Sidebar:** Fixed 240px width on desktop, contains logo/product name at top, main nav items, and user menu + settings at bottom
- **Content area:** Fills remaining viewport width, scrollable independently
- **No top header bar** — the sidebar handles all navigation chrome

## Responsive Behavior
- **Desktop (1024px+):** Full sidebar (240px) with labels and icons
- **Tablet (768px–1023px):** Collapsed sidebar (64px) showing icons only, expandable on hover/click
- **Mobile (<768px):** Hidden sidebar, hamburger menu button in a slim top bar, sidebar slides in as an overlay

## Design Notes
- Active nav item uses indigo-500 background tint with indigo-600 text
- Hover states use slate-100 (light) / slate-800 (dark) backgrounds
- "New Estimate" button uses indigo-600 fill, positioned prominently at top of nav
- Sidebar background: white (light) / slate-900 (dark) with a subtle right border
- Typography: Inter for all nav labels, JetBrains Mono for any counts/badges
- Transition: sidebar collapse/expand animates over 200ms
