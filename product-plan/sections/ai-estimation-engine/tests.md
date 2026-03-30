# Test Specs: AI Estimation Engine

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The AI Estimation Engine has two phases: a dedicated processing screen during generation, and a detail view with progressive section loading. Key areas: processing animation, project summary, feature breakdown with expandable rows, team recommendation, risk assessment, comparable projects, and clarification questions (with no impact level — just question + context).

---

## User Flow Tests

### Flow 1: Processing Screen

**Scenario:** AI estimate generation begins after PRD confirmation

**Setup:**
- User has confirmed parsed PRD and clicked "Proceed to Estimation"

**Steps:**
1. Dedicated processing screen appears with "Generating estimate" heading
2. Animated status messages progress through stages:
   - "Generating feature estimates..."
   - "Recommending team composition..."
   - "Assessing risks..."
   - "Finding comparable projects..."
   - "Surfacing clarification questions..."
   - "Calculating project summary..."
3. Progress bar fills as steps complete
4. Processing completes, user is navigated to detail view

**Expected Results:**
- [ ] Processing screen displays full-screen with centered content
- [ ] Animated Sparkles icon with pulse effect
- [ ] Progress bar updates progressively
- [ ] Step indicators show completed (filled), current (pulsing), and pending (dim)
- [ ] Each status message displays for ~1.8 seconds before advancing

### Flow 2: Progressive Section Loading on Detail View

**Scenario:** Detail view loads with progressive section reveals

**Setup:**
- Estimate exists with status "ai_generated"
- isGenerating is true initially
- Sections complete one by one

**Steps:**
1. Page loads with all sections in shimmer/loading state
2. Sections complete progressively — shimmer replaced with data
3. All 6 sections eventually render with data

**Expected Results:**
- [ ] Each section shows shimmer loading placeholder initially
- [ ] Sections fade in as they complete
- [ ] User can scroll and read completed sections while others load
- [ ] All 6 sections eventually render with data

### Flow 3: Expand Feature Details

**Scenario:** User clicks a feature row to see details

**Steps:**
1. User sees compact feature table with name, complexity, hours, confidence
2. User clicks on "User Authentication" row
3. Row expands showing description, assumptions, and dependencies
4. User clicks again to collapse

**Expected Results:**
- [ ] Feature row expands on click
- [ ] Expanded view shows description, assumptions text, and dependency list
- [ ] Row collapses on second click
- [ ] Only one row expanded at a time

### Flow 4: Start Human Review

**Steps:**
1. All sections have loaded (isGenerating = false)
2. User clicks "Start Review" button
3. onStartReview callback fires

**Expected Results:**
- [ ] "Start Review" button is visible in the bottom action bar
- [ ] Button is disabled while isGenerating is true
- [ ] Button triggers onStartReview callback when clicked
- [ ] "Save & Close" button also visible as secondary action

### Flow 5: Save and Close

**Steps:**
1. User clicks "Save & Close" button

**Expected Results:**
- [ ] onSaveAndClose callback fires
- [ ] Button is always available (not disabled during generation)

---

## Empty State Tests

### No Comparable Projects

**Setup:** comparableProjects is an empty array `[]`

**Expected Results:**
- [ ] Comparable projects section shows empty state with archive icon
- [ ] Message: "No comparable projects found"
- [ ] Sub-message encourages adding historical projects

---

## Component Interaction Tests

### EstimationProcessingView
- [ ] Shows animated Sparkles icon with pulse effect
- [ ] Displays "Generating estimate" heading
- [ ] Current processing message updates progressively
- [ ] Progress bar fills as steps complete
- [ ] Step indicators transition correctly through states

### ProjectSummaryCard
- [ ] Displays totalHoursLow, totalHoursLikely, totalHoursHigh
- [ ] Shows overallComplexity badge with correct color
- [ ] Shows suggestedDuration
- [ ] Shows effort distribution percentages (frontend, backend, infrastructure, testing)

### FeatureTable
- [ ] Renders all features as compact rows
- [ ] Complexity badges: Simple=green, Moderate=amber, Complex=orange, Very Complex=red
- [ ] Hours displayed in monospace font as L / M / H
- [ ] Confidence indicator: High=filled circle, Medium=half circle, Low=empty circle
- [ ] Category tag shown for each feature
- [ ] Totals row at the bottom shows sum of all features

### RiskTable
- [ ] Renders risk rows with category tag, description
- [ ] Likelihood and impact indicators with colored dots
- [ ] Mitigation text visible with shield icon
- [ ] Summary footer shows count of high-impact risks

### TeamRecommendationCard
- [ ] Shows team size number prominently
- [ ] Displays role mix as colored bar with legend
- [ ] Shows seniority notes and specialist needs in cards
- [ ] Reasoning text visible in italic

### ClarificationQuestionsSection
- [ ] Renders as a numbered list
- [ ] Each question shows question text prominently
- [ ] Each question shows context text (no impact level)
- [ ] Context prefixed with MessageCircleQuestion icon

---

## Edge Cases

- [ ] Estimate with a single feature renders correctly
- [ ] Estimate with 20+ features scrolls properly in the table
- [ ] Very long feature names truncate in the compact view
- [ ] All sections empty (just generated) still shows valid layout
- [ ] Rapid clicking on feature rows doesn't break expand/collapse
- [ ] Processing screen handles completion callback correctly

---

## Accessibility Checks

- [ ] Feature rows are keyboard accessible (Enter/Space to expand)
- [ ] Action buttons are keyboard accessible
- [ ] Shimmer loading states have appropriate aria labels
- [ ] Color coding is supplemented with text labels (not color-only)

---

## Sample Test Data

```typescript
const mockEstimate = {
  id: "est-001",
  title: "Mobile Banking App",
  clientName: "FinCo",
  status: "ai_generated" as const,
  aiModelVersion: "claude-3.5-sonnet",
  aiEstimateGeneratedAt: "2025-01-15T10:30:00Z",
  createdAt: "2025-01-15T10:00:00Z",
};

const mockProcessingSteps = [
  { step: 1, message: "Generating feature estimates...", progress: 15 },
  { step: 2, message: "Recommending team composition...", progress: 30 },
  { step: 3, message: "Assessing risks...", progress: 50 },
  { step: 4, message: "Finding comparable projects...", progress: 65 },
  { step: 5, message: "Surfacing clarification questions...", progress: 80 },
  { step: 6, message: "Calculating project summary...", progress: 100 },
];

const mockClarificationQuestion = {
  id: "q1",
  question: "What third-party payment processor should be integrated?",
  context: "The payment processor choice affects complexity estimates for the checkout flow. Stripe integration is straightforward, while custom bank integrations could double the effort.",
};
```
