# Milestone 7: Estimate Output

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1–6 complete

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

Implement the Estimate Output section — internal and client-facing views of finalized estimates with PDF export.

## Overview

Displays a finalized estimate in two formats via tab toggle. The internal view shows full detail including AI-vs-human deltas and reasoning. The client view shows a clean presentation suitable for proposals — no internal notes or AI comparisons. Both can be exported as PDF.

**Key Functionality:**

- Tab toggle between Internal and Client views
- Internal: feature table with hours, complexity, confidence, and human adjustment deltas
- Internal: risks, team composition, comparable projects, "Changes from AI" summary
- Client: clean feature list with descriptions and hour ranges
- Client: total hours, timeline, assumptions, exclusions, risk factors
- PDF export for either view
- Hours only — no dollar amounts

## Components Provided

Copy from `product-plan/sections/estimate-output/components/`:

- `EstimateOutput.tsx` — Tab container with header and export button
- `InternalView.tsx` — Full internal estimate with AI-vs-human comparisons
- `ClientView.tsx` — Clean client-facing estimate presentation

## Props Reference

Key interfaces from `types.ts`:

- `FinalizedEstimate` — Finalized estimate with total hours, confidence, reviewer name
- `OutputFeature` — Feature with both AI and final hours, wasAdjusted flag, adjustment reasoning
- `RemovedFeature` — Feature removed during review with reasoning
- `OutputRisk` — Risk with clientFacing description for the client view
- `OutputTimeline` — Timeline phases with weeks
- `OutputAssumption` / `OutputExclusion` — Assumptions and explicit exclusions

**Callback props:**

| Callback       | Triggered When                                 |
| -------------- | ---------------------------------------------- |
| `onToggleView` | User switches between Internal and Client tabs |
| `onExportPdf`  | User clicks Export PDF                         |
| `onBack`       | User navigates back                            |

## Expected User Flows

### Flow 1: Review Internal Estimate

1. User arrives from Human Review Workspace after finalizing
2. Internal tab is active by default
3. User scrolls through feature breakdown, adjustment deltas, risks, team, comparables
4. **Outcome:** Full internal estimate visible with all review changes documented

### Flow 2: Switch to Client View

1. User clicks "Client" tab
2. View switches to clean presentation without internal notes
3. Features show descriptions and final hour ranges only
4. **Outcome:** Client-ready estimate displayed

### Flow 3: Export PDF

1. User is viewing either Internal or Client tab
2. User clicks "Export PDF"
3. **Outcome:** PDF download of the currently active view

## Testing

See `product-plan/sections/estimate-output/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/estimate-output/README.md` — Feature overview
- `product-plan/sections/estimate-output/tests.md` — UI behavior test specs
- `product-plan/sections/estimate-output/components/` — React components
- `product-plan/sections/estimate-output/types.ts` — TypeScript interfaces
- `product-plan/sections/estimate-output/sample-data.json` — Test data

## Done When

- [ ] Tab toggle switches between Internal and Client views
- [ ] Internal view shows full feature table with AI-vs-human deltas
- [ ] Internal view shows risks, team, comparables, and changes summary
- [ ] Client view shows clean feature list without internal data
- [ ] Client view shows timeline, assumptions, and exclusions
- [ ] Export PDF works for both views
- [ ] No dollar amounts anywhere — hours only
- [ ] Responsive: readable on tablet, stacks on mobile
