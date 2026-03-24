# Test Specs: Human Review Workspace

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Human Review Workspace enables feature-by-feature review of AI estimates with mandatory reasoning for changes. Key flows: accepting features, adjusting estimates, splitting features, removing features, finalizing with confirmation modal, and estimate-level editing (risks, team, confidence, notes).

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
- [ ] onAcceptFeature callback fires with the feature ID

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
- [ ] Human values displayed below AI values in amber highlight

#### Failure Path: No Reasoning

**Steps:**
1. Reviewer opens Adjust form
2. Reviewer changes hours but leaves reasoning empty
3. Reviewer tries to click "Save Adjustment"

**Expected Results:**
- [ ] "Save Adjustment" button is disabled
- [ ] Reasoning field indicated as required (red asterisk)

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
- [ ] onRemoveFeature callback fires with feature ID and reasoning

### Flow 4: Finalize the Review with Confirmation Modal

**Scenario:** All features reviewed, reviewer finalizes

**Setup:**
- All features have been reviewed (reviewedCount === features.length)

**Steps:**
1. All features reviewed — estimate-level section appears with delta summary
2. Reviewer sets overall confidence to "Medium"
3. Reviewer adds context notes
4. Reviewer clicks "Finalize" button
5. Confirmation modal appears showing:
   - "Finalize Estimate" heading
   - Warning that the estimate will be locked and cannot be edited
   - Delta summary: AI Total, Your Total, Delta
6. Reviewer clicks "Confirm & Finalize"

**Expected Results:**
- [ ] Estimate-level section visible only after all features reviewed
- [ ] Delta summary shows correct hour difference (AI total vs. human total)
- [ ] "Finalize" button opens a confirmation modal (does NOT immediately finalize)
- [ ] Modal shows AI Total, Your Total, and Delta with correct values
- [ ] Modal has "Cancel" button to dismiss without finalizing
- [ ] Modal has "Confirm & Finalize" button to proceed
- [ ] Clicking "Confirm & Finalize" triggers onFinalize callback
- [ ] Clicking "Cancel" or the X button closes the modal without finalizing
- [ ] Clicking the backdrop overlay closes the modal

#### Failure Path: Incomplete Review

**Setup:** Not all features have been reviewed

**Expected Results:**
- [ ] "Finalize" button is disabled (grayed out, opacity reduced)
- [ ] Button shows disabled cursor

### Flow 5: Save Progress

**Scenario:** Reviewer saves partial work

**Steps:**
1. Reviewer has reviewed some but not all features
2. Reviewer clicks "Save Progress"

**Expected Results:**
- [ ] onSaveProgress callback fires
- [ ] "Save Progress" button is always available regardless of review state

---

## Empty State Tests

### First Feature

**Setup:** currentFeatureIndex = 0, reviewedCount = 0

**Expected Results:**
- [ ] Progress bar shows "0 of N reviewed"
- [ ] Previous button is disabled
- [ ] Next button is enabled (if more than 1 feature)
- [ ] No features show review badges yet

---

## Component Interaction Tests

### ReviewProgressBar
- [ ] Shows correct count (e.g., "3 of 8 reviewed")
- [ ] Visual progress bar updates proportionally
- [ ] Percentage displayed (e.g., "38%")
- [ ] Feature dots are clickable for navigation
- [ ] Reviewed features show action-specific colors (accept=green, adjust=amber, split=violet, remove=red)
- [ ] Current feature has ring highlight with scale effect

### FeatureReviewCard
- [ ] Displays feature name, description, category
- [ ] Shows AI values: complexity badge, hours L/M/H, confidence
- [ ] Prev/Next navigation buttons work
- [ ] Shows "X / N" feature counter
- [ ] Action buttons: Accept, Adjust, Split, Remove
- [ ] Only one action form open at a time (toggling one closes others)
- [ ] Collapsible "Assumptions & Dependencies" section

### Finalize Modal
- [ ] Appears as a centered modal with backdrop overlay
- [ ] Shows indigo CheckCircle2 icon and "Finalize Estimate" heading
- [ ] Warning text explains the estimate will be locked
- [ ] Grid shows AI Total, Your Total, and Delta values
- [ ] Delta is color-coded (amber for positive, green for negative)
- [ ] "Cancel" and "Confirm & Finalize" buttons in the footer
- [ ] X button in top-right corner to dismiss

---

## Edge Cases

- [ ] Single feature estimate (1/1) — prev and next both disabled
- [ ] Navigating back to an already-reviewed feature shows its status and review data
- [ ] Very long reasoning text wraps properly
- [ ] Rapid clicking Accept doesn't skip features
- [ ] Delta summary handles negative deltas (human < AI) with green color
- [ ] Delta of zero shows neutral color
- [ ] Modal can be dismissed by clicking backdrop, X button, or Cancel button

---

## Accessibility Checks

- [ ] Action buttons are keyboard accessible
- [ ] Form fields have associated labels
- [ ] Required fields are marked with red asterisk
- [ ] Focus moves to the form when an action is selected
- [ ] Modal traps focus when open
- [ ] Escape key closes the modal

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
