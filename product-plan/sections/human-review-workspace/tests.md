# Test Specs: Human Review Workspace

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Human Review Workspace enables feature-by-feature review of AI estimates with mandatory reasoning for changes. Key flows: accepting features, adjusting estimates, splitting features, removing features, and finalizing the review.

---

## User Flow Tests

### Flow 1: Accept a Feature

**Scenario:** Reviewer agrees with the AI estimate

**Steps:**
1. Current feature displayed with AI values (complexity, hours L/M/H, confidence)
2. Reviewer clicks "Accept" button

**Expected Results:**
- [ ] Feature marked as accepted (green badge shows "Accepted")
- [ ] No reasoning required for acceptance
- [ ] Progress bar updates (e.g., "1/8 reviewed")
- [ ] Auto-advances to next feature

### Flow 2: Adjust a Feature

**Scenario:** Reviewer changes hours and complexity

**Steps:**
1. Reviewer clicks "Adjust" button
2. Adjustment form appears with complexity selector and hour inputs
3. AI values shown alongside for comparison (e.g., "AI: 60h")
4. Reviewer changes complexity from "Moderate" to "Complex"
5. Reviewer changes likely hours from 60 to 80
6. Reviewer types reasoning: "Stripe integration adds complexity based on past experience"
7. Reviewer clicks "Save Adjustment"

**Expected Results:**
- [ ] Adjust form shows AI values alongside input fields
- [ ] Complexity selector allows changing between Simple/Moderate/Complex/Very Complex
- [ ] Hour inputs accept numeric values
- [ ] "Save Adjustment" is disabled until reasoning is provided
- [ ] Feature shows "Adjusted" badge after saving
- [ ] Human values displayed below AI values

#### Failure Path: No Reasoning

**Steps:**
1. Reviewer opens Adjust form
2. Reviewer changes hours but leaves reasoning empty
3. Reviewer tries to click "Save Adjustment"

**Expected Results:**
- [ ] "Save Adjustment" button is disabled
- [ ] Reasoning field indicated as required

### Flow 3: Remove a Feature

**Scenario:** Reviewer marks a feature as out of scope

**Steps:**
1. Reviewer clicks "Remove" button
2. Remove form appears with reasoning textarea
3. Reviewer types: "Client confirmed this is phase 2"
4. Reviewer clicks "Remove Feature"

**Expected Results:**
- [ ] Remove form shows feature name being removed
- [ ] Reasoning is mandatory
- [ ] Feature marked as "Removed" with red badge
- [ ] Feature hours excluded from total

### Flow 4: Finalize the Review

**Scenario:** All features reviewed, reviewer finalizes

**Setup:**
- All features have been reviewed (reviewedCount === features.length)

**Steps:**
1. All features reviewed — estimate-level section appears
2. Reviewer sees delta summary (AI total vs. human total)
3. Reviewer sets overall confidence to "Medium"
4. Reviewer adds context notes
5. Reviewer clicks "Finalize"

**Expected Results:**
- [ ] Estimate-level section visible only after all features reviewed
- [ ] Delta summary shows correct hour difference
- [ ] Confidence selector highlights selected level
- [ ] Context notes textarea saves input
- [ ] "Finalize" button triggers onFinalize callback

#### Failure Path: Incomplete Review

**Setup:** Not all features have been reviewed

**Expected Results:**
- [ ] "Finalize" button is disabled (grayed out)
- [ ] Estimate-level section may not be visible

---

## Empty State Tests

### First Feature

**Setup:** currentFeatureIndex = 0, reviewedCount = 0

**Expected Results:**
- [ ] Progress bar shows "0/N reviewed"
- [ ] Previous button is disabled
- [ ] Next button is enabled (if more than 1 feature)
- [ ] No features show review badges yet

---

## Component Interaction Tests

### ReviewProgressBar
- [ ] Shows correct count (e.g., "3/8 reviewed")
- [ ] Visual progress updates proportionally
- [ ] Clickable feature indicators for navigation
- [ ] Reviewed features show different styling

### FeatureReviewCard
- [ ] Displays feature name, description, category
- [ ] Shows AI values: complexity badge, hours L/M/H, confidence
- [ ] Prev/Next navigation buttons work
- [ ] Shows "X / N" feature counter
- [ ] Action buttons: Accept, Adjust, Split, Remove
- [ ] Only one action form open at a time

---

## Edge Cases

- [ ] Single feature estimate (1/1) — prev and next both disabled
- [ ] Navigating back to an already-reviewed feature shows its status
- [ ] Very long reasoning text wraps properly
- [ ] Rapid clicking Accept doesn't skip features
- [ ] Delta summary handles negative deltas (human < AI)
- [ ] Split feature with 0 sub-features is prevented

---

## Accessibility Checks

- [ ] Action buttons are keyboard accessible
- [ ] Form fields have associated labels
- [ ] Required fields are marked with aria-required
- [ ] Focus moves to the form when an action is selected
- [ ] Error states are announced to screen readers

---

## Sample Test Data

```typescript
const mockReviewFeature = {
  id: "f1",
  name: "User Authentication",
  description: "OAuth 2.0 login",
  category: "core" as const,
  aiComplexity: "moderate" as const,
  aiHoursLow: 40,
  aiHoursLikely: 60,
  aiHoursHigh: 80,
  aiConfidence: "high" as const,
  aiAssumptions: "Using existing OAuth provider",
  aiDependencies: [],
  reviewAction: null,
  humanComplexity: null,
  humanHoursLow: null,
  humanHoursLikely: null,
  humanHoursHigh: null,
  humanReasoning: null,
};

const mockReviewedFeature = {
  ...mockReviewFeature,
  reviewAction: "adjust" as const,
  humanComplexity: "complex" as const,
  humanHoursLow: 50,
  humanHoursLikely: 80,
  humanHoursHigh: 110,
  humanReasoning: "Stripe integration adds complexity",
};
```
