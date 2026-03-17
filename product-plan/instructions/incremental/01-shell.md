# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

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

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Colors:** indigo (primary), amber (secondary), slate (neutral)
**Fonts:** Inter (heading + body), JetBrains Mono (mono)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper with collapsible sidebar
- `MainNav.tsx` — Navigation component with "New Estimate" CTA and nav items
- `UserMenu.tsx` — User menu with avatar, role badge, and sign-out

**Wire Up Navigation:**

| Nav Item | Route | Icon |
|----------|-------|------|
| New Estimate | /estimates/new | Plus |
| Estimates | /estimates | FileText |
| Projects | /projects | Database |
| Calibration | /calibration | BarChart3 |

**User Menu:**

The user menu expects:
- User name
- Email (optional)
- Role: partner, senior_engineer, engineer, or viewer
- Avatar URL (optional, falls back to initials)
- Logout callback

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (indigo/amber/slate colors, Inter/JetBrains Mono fonts)
- [ ] Shell renders with collapsible sidebar navigation
- [ ] Navigation links to correct routes
- [ ] "New Estimate" CTA button works
- [ ] User menu shows user info with role badge
- [ ] Sign-out action works
- [ ] Responsive: sidebar collapses on tablet, hamburger menu on mobile
