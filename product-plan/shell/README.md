# Application Shell

## Overview

The Estimator uses a collapsible sidebar navigation pattern inspired by Linear's clean, information-dense UI. The sidebar provides access to the three main areas (Estimates, Projects, Calibration) plus a prominent "New Estimate" action.

## Components

- `AppShell.tsx` — Main layout wrapper with sidebar, mobile top bar, and content area
- `MainNav.tsx` — Navigation component with "New Estimate" CTA, nav items with icons/badges, and collapse toggle
- `UserMenu.tsx` — User menu with avatar (initials fallback), role badge, and sign-out dropdown

## Navigation Structure

- **New Estimate** → Create new estimate (primary CTA button, indigo-600)
- **Estimates** → Estimate list (all estimates by status: draft, in review, finalized)
- **Projects** → Historical project database
- **Calibration** → Calibration dashboard (accuracy metrics)

## Layout

- Collapsible left sidebar: 240px expanded, 64px collapsed
- Content area fills remaining width with its own scroll context
- Sidebar remains fixed during content scroll

## Responsive Behavior

- **Desktop (1024px+):** Full sidebar expanded with labels
- **Tablet (768px–1023px):** Sidebar collapsed to icon-only (64px)
- **Mobile (<768px):** Sidebar hidden, hamburger menu in top bar, sidebar opens as overlay

## User Menu

Located at the bottom of the sidebar:
- User avatar (initials fallback) with name and role badge
- Dropdown with sign-out action
- Roles: partner, senior_engineer, engineer, viewer

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onNavigate` | User clicks a navigation item |
| `onNewEstimate` | User clicks "New Estimate" button |
| `onLogout` | User clicks "Sign out" in user menu |

## Dependencies

- `lucide-react` for icons (Menu, X, Zap, FileText, Database, BarChart3, Plus, PanelLeftClose, PanelLeft, LogOut, ChevronUp)
- React (useState, useRef, useEffect)
