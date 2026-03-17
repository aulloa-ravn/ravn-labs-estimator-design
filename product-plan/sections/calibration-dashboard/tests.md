# Test Specs: Calibration Dashboard

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Calibration Dashboard tracks estimation accuracy with KPI cards, four tabbed views (AI, Human, Org, Learnings), and an Enter Actuals modal. Key areas: metrics display, tab navigation, chart data rendering, and actuals entry.

---

## User Flow Tests

### Flow 1: View KPI Summary

**Scenario:** User views top-level calibration metrics

**Steps:**
1. User navigates to Calibration from sidebar
2. KPI cards render at the top

**Expected Results:**
- [ ] Total Estimates card shows count
- [ ] Average Accuracy card shows percentage
- [ ] Average Adjustment Rate card shows percentage
- [ ] AI Trend card shows direction (improving/stable/declining) with delta

### Flow 2: Navigate Between Tabs

**Steps:**
1. AI Calibration tab is active by default
2. User clicks "Human Calibration" tab
3. Human calibration data loads
4. User clicks "Org Insights" tab
5. User clicks "AI Learnings" tab

**Expected Results:**
- [ ] Tab indicator moves to active tab
- [ ] Content switches to the selected tab's data
- [ ] onTabChange callback fires with tab identifier

### Flow 3: Enter Actual Hours

**Scenario:** User enters actual hours for a completed estimate

**Steps:**
1. User sees pending actuals indicator
2. User clicks "Enter Actuals" on a pending estimate
3. Modal opens with estimate title and total hours input
4. User enters 920 in total actual hours
5. User optionally enters per-feature breakdown
6. User types variance notes: "Stripe integration took 1.5x"
7. User clicks "Save"

**Expected Results:**
- [ ] Modal shows estimate title and estimated hours for reference
- [ ] Total hours input accepts numeric value
- [ ] Per-feature inputs are optional, pre-populated with feature names
- [ ] Variance notes textarea accepts text
- [ ] "Save" triggers onEnterActuals with estimateId, actualHoursTotal, featureActuals, varianceNotes
- [ ] Modal closes after save

#### Failure Path: No Total Hours

**Steps:**
1. User opens Enter Actuals modal
2. User leaves total hours empty
3. User clicks "Save"

**Expected Results:**
- [ ] Validation: total hours is required
- [ ] Form not submitted

### Flow 4: Explore AI Learnings

**Steps:**
1. User clicks "AI Learnings" tab
2. List of active learnings displayed

**Expected Results:**
- [ ] Each learning shows: category tag, learning text, confidence score, source estimate count
- [ ] Learnings are read-only (no edit actions)
- [ ] Active/inactive status visible

---

## Empty State Tests

### No Calibration Data

**Setup:** summary has 0 completed estimates, all data arrays empty

**Expected Results:**
- [ ] KPI cards show 0/0%/empty values
- [ ] Charts show empty state message
- [ ] Message explains data appears after estimates are completed

### No Pending Actuals

**Setup:** pendingActuals is empty `[]`

**Expected Results:**
- [ ] No pending actuals banner or section
- [ ] Dashboard focuses on existing calibration data

### No AI Learnings

**Setup:** aiLearnings is empty `[]`

**Expected Results:**
- [ ] AI Learnings tab shows message explaining learnings generate after sufficient data

---

## Component Interaction Tests

### KPICards
- [ ] Renders 4 cards with correct values
- [ ] AI trend shows arrow icon (up for improving, flat for stable, down for declining)
- [ ] Trend delta shown as percentage

### AICalibrationTab
- [ ] Accuracy over time data rendered (chart area)
- [ ] Adjustment rate by category displayed
- [ ] Top adjustment patterns listed with frequency and direction

### HumanCalibrationTab
- [ ] Overall accuracy metric displayed
- [ ] Bias distribution: optimistic vs neutral vs pessimistic percentages
- [ ] Category accuracy breakdown (frontend, backend, integrations, etc.)

### OrgInsightsTab
- [ ] Org-wide accuracy card
- [ ] Miss patterns with multiplier (e.g., "React features: 1.3x")
- [ ] Risk materialization rate
- [ ] Category benchmark table with trends

### EnterActualsModal
- [ ] Shows estimate title for reference
- [ ] Total hours input with validation
- [ ] Optional per-feature breakdown
- [ ] Variance notes textarea
- [ ] Save and Cancel buttons

---

## Edge Cases

- [ ] Dashboard with only 1 completed estimate renders without chart issues
- [ ] Very high accuracy (100%) displays correctly
- [ ] Very low accuracy (< 50%) displays with red styling
- [ ] Trend delta of 0 shows "stable"
- [ ] Per-feature actuals with some features null handles gracefully
- [ ] Date range filter with no data in range shows empty state

---

## Accessibility Checks

- [ ] Tab navigation is keyboard accessible
- [ ] KPI cards have appropriate aria labels
- [ ] Modal has focus trap and Escape key closes it
- [ ] Chart areas have text alternatives
- [ ] Form fields have associated labels

---

## Sample Test Data

```typescript
const mockSummary = {
  totalEstimates: 47,
  completedEstimates: 23,
  averageAccuracy: 84.2,
  averageAdjustmentRate: 31.5,
  aiTrend: "improving" as const,
  aiTrendDelta: 4.2,
  periodStart: "2024-01-01",
  periodEnd: "2025-01-15",
};

const mockPendingActual = {
  id: "pa-001",
  estimateId: "est-015",
  estimateTitle: "CRM Dashboard Rebuild",
  clientName: "SalesCo",
  estimatedHours: 640,
  finalizedAt: "2024-11-01T10:00:00Z",
  dueForActuals: true,
};

const mockAILearning = {
  id: "learn-001",
  category: "integration" as const,
  learning: "Third-party payment integrations (Stripe, PayPal) consistently take 1.4x initial estimates due to PCI compliance testing",
  confidence: 0.87,
  active: true,
  sourceEstimateCount: 8,
  createdAt: "2024-06-15T10:00:00Z",
  updatedAt: "2025-01-10T10:00:00Z",
};
```
