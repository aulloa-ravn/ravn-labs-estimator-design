# Milestone 9: Calibration Dashboard

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-8 complete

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

Implement the Calibration Dashboard — tracking estimation accuracy across AI, human estimators, and the organization.

## Overview

The dashboard shows top-level KPI cards and four tabs of calibration data. Users can enter actual hours for completed estimates, view accuracy trends, explore bias patterns, and review AI learnings that improve future estimates.

**Key Functionality:**
- KPI summary cards: total estimates, average accuracy, adjustment rate, AI trend
- AI Calibration tab: accuracy over time chart, adjustment rate by category, top adjustment patterns
- Human Calibration tab: aggregate accuracy, bias distribution, accuracy by category
- Org Insights tab: org-wide accuracy, common miss patterns with multipliers, category benchmarks
- AI Learnings tab: read-only list of active learnings with category, confidence, source count
- Enter Actuals modal: total hours, optional per-feature breakdown, variance notes
- Date range filter for scoping dashboard data

## Components Provided

Copy from `product-plan/sections/calibration-dashboard/components/`:

- `CalibrationDashboard.tsx` — Main dashboard with KPI cards and tab navigation
- `KPICards.tsx` — Top-level summary metric cards
- `AICalibrationTab.tsx` — AI accuracy and adjustment pattern charts
- `HumanCalibrationTab.tsx` — Human estimator accuracy and bias
- `OrgInsightsTab.tsx` — Organization-wide insights and benchmarks
- `AILearningsTab.tsx` — Read-only AI learnings list
- `EnterActualsModal.tsx` — Modal for entering actual hours after project completion

## Props Reference

Key interfaces from `types.ts`:

- `CalibrationSummary` — Top-level KPIs (total estimates, accuracy, adjustment rate, AI trend)
- `AICalibrationData` — Accuracy over time, adjustment rates, patterns
- `HumanCalibrationData` — Overall accuracy, bias distribution, category accuracy
- `OrgInsights` — Org accuracy, miss patterns, category benchmarks
- `AILearning` — Learning with category, confidence, source count
- `PendingActual` — Estimate awaiting actual hours entry
- `CalibrationEntry` — Completed calibration record

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onEnterActuals` | User submits actual hours for an estimate |
| `onTabChange` | User switches between dashboard tabs |
| `onDateRangeChange` | User changes the date range filter |
| `onExport` | User clicks export button |

## Expected User Flows

### Flow 1: Review AI Calibration

1. User navigates to Calibration from the sidebar
2. User sees KPI summary cards at the top
3. AI Calibration tab is active by default
4. User views accuracy trend chart and adjustment patterns
5. **Outcome:** AI performance metrics visible

### Flow 2: Enter Actual Hours

1. User sees a pending actuals indicator on the dashboard
2. User clicks "Enter Actuals" on a completed estimate
3. Modal opens with total hours input and per-feature breakdown
4. User enters actual hours and variance notes
5. User clicks "Save"
6. **Outcome:** Calibration entry recorded, accuracy metrics update

### Flow 3: Explore Organizational Insights

1. User clicks the "Org Insights" tab
2. User sees common miss patterns (e.g., "React features take 1.3x estimates")
3. User reviews category benchmarks and risk materialization rate
4. **Outcome:** Organization-wide estimation patterns visible

### Flow 4: Review AI Learnings

1. User clicks the "AI Learnings" tab
2. User sees list of active learnings derived from past corrections
3. Each learning shows category, confidence score, and source estimate count
4. **Outcome:** Transparency into what the AI has learned

## Empty States

- **No calibration data:** Message explaining that data appears after estimates are completed and actuals entered
- **No pending actuals:** Clean state, no banner needed
- **No AI learnings:** Message explaining learnings generate after sufficient calibration data

## Testing

See `product-plan/sections/calibration-dashboard/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/calibration-dashboard/README.md` — Feature overview
- `product-plan/sections/calibration-dashboard/tests.md` — UI behavior test specs
- `product-plan/sections/calibration-dashboard/components/` — React components
- `product-plan/sections/calibration-dashboard/types.ts` — TypeScript interfaces
- `product-plan/sections/calibration-dashboard/sample-data.json` — Test data

## Done When

- [ ] KPI cards display with correct metrics and trend indicators
- [ ] Tab navigation works between all 4 tabs
- [ ] AI Calibration tab shows accuracy charts and adjustment patterns
- [ ] Human Calibration tab shows aggregate accuracy and bias distribution
- [ ] Org Insights tab shows miss patterns with multipliers and benchmarks
- [ ] AI Learnings tab lists active learnings with metadata
- [ ] Enter Actuals modal opens, validates, and saves
- [ ] Date range filter scopes all dashboard data
- [ ] Empty states display when no data exists
- [ ] Responsive: charts stack on mobile, tabs scroll horizontally
