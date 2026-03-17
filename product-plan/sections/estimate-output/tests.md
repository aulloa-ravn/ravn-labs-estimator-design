# Test Specs: Estimate Output

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Estimate Output displays finalized estimates in Internal (full detail) and Client (clean) views with PDF export. Key areas: tab toggle, internal feature table with deltas, client feature list, timeline, and export.

---

## User Flow Tests

### Flow 1: View Internal Estimate

**Scenario:** User reviews the internal estimate after finalizing

**Steps:**
1. User arrives at Estimate Output after finalization
2. Internal tab is active by default
3. User scrolls through feature breakdown, risks, team, comparables, changes summary

**Expected Results:**
- [ ] Internal tab is active by default
- [ ] Header shows project name, client, finalized date, reviewer
- [ ] Feature table shows hours L/M/H, complexity, confidence
- [ ] Adjusted features show human deltas and reasoning
- [ ] Removed features listed separately
- [ ] Risk table, team recommendation, and comparable projects displayed
- [ ] Total hours prominently displayed

### Flow 2: Switch to Client View

**Steps:**
1. User clicks "Client" tab
2. View switches to clean presentation

**Expected Results:**
- [ ] Tab indicator moves to "Client"
- [ ] Features show descriptions and final hour ranges only
- [ ] No AI values, no adjustment reasoning, no internal notes
- [ ] Timeline section displayed
- [ ] Assumptions and exclusions listed
- [ ] Risks shown with client-facing descriptions
- [ ] Total hours displayed

### Flow 3: Export PDF

**Steps:**
1. User is on either Internal or Client tab
2. User clicks "Export PDF"

**Expected Results:**
- [ ] onExportPdf callback fires with the currently active view ("internal" or "client")
- [ ] Button is accessible from both views

---

## Component Interaction Tests

### EstimateOutput
- [ ] Tab toggle switches between Internal and Client
- [ ] Header displays estimate metadata
- [ ] Export PDF button visible

### InternalView
- [ ] Feature table with all columns (name, hours, complexity, confidence, delta)
- [ ] Adjusted features highlighted with change indicator
- [ ] "Changes from AI" summary section
- [ ] Overall confidence badge

### ClientView
- [ ] Clean feature list with descriptions and hours
- [ ] No internal data visible (no AI values, no reasoning, no comparables)
- [ ] Timeline phases displayed
- [ ] Assumptions as bullet list
- [ ] Exclusions as bullet list

---

## Edge Cases

- [ ] Estimate with no adjusted features — internal view shows no deltas
- [ ] Estimate with all features adjusted — every row shows changes
- [ ] No removed features — removed section hidden
- [ ] No comparable projects — section hidden or empty state
- [ ] Very long feature descriptions wrap properly
- [ ] Hours display — no dollar amounts anywhere

---

## Accessibility Checks

- [ ] Tab toggle is keyboard accessible
- [ ] Tables have proper headers
- [ ] Export button is keyboard accessible

---

## Sample Test Data

```typescript
const mockEstimate = {
  id: "est-001",
  title: "Mobile Banking App",
  clientName: "FinCo",
  status: "finalized" as const,
  aiModelVersion: "claude-3.5-sonnet",
  finalizedAt: "2025-01-16T14:00:00Z",
  reviewerName: "Sarah Chen",
  overallConfidence: "medium" as const,
  contextNotes: "Client may add push notifications in phase 2",
  totalHoursLow: 520,
  totalHoursLikely: 740,
  totalHoursHigh: 1020,
};

const mockOutputFeature = {
  id: "f1",
  name: "User Authentication",
  description: "OAuth 2.0 authentication with social login and biometric support",
  category: "core" as const,
  aiHoursLow: 40,
  aiHoursLikely: 60,
  aiHoursHigh: 80,
  aiComplexity: "moderate" as const,
  aiConfidence: "high" as const,
  finalHoursLow: 50,
  finalHoursLikely: 80,
  finalHoursHigh: 110,
  finalComplexity: "complex" as const,
  wasAdjusted: true,
  adjustmentReasoning: "Stripe integration adds complexity",
};
```
