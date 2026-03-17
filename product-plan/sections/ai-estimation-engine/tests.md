# Test Specs: AI Estimation Engine

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The AI Estimation Engine generates a first-pass estimate with progressive section loading. Key areas: project summary, feature breakdown with expandable rows, team recommendation, risk assessment, comparable projects, and clarification questions.

---

## User Flow Tests

### Flow 1: Progressive Section Loading

**Scenario:** AI generates estimate sections progressively

**Setup:**
- Estimate exists with status "ai_generated"
- isGenerating is true initially
- Sections complete one by one

**Steps:**
1. Page loads with all sections in shimmer/loading state
2. Project summary section completes first — shimmer replaced with data
3. Features section completes next
4. Remaining sections complete progressively

**Expected Results:**
- [ ] Each section shows shimmer loading placeholder initially
- [ ] Sections fade in as they complete
- [ ] User can scroll and read completed sections while others load
- [ ] All 6 sections eventually render with data

### Flow 2: Expand Feature Details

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
- [ ] Only one row expanded at a time (or multiple — match UI behavior)

### Flow 3: Start Human Review

**Steps:**
1. All sections have loaded (isGenerating = false)
2. User clicks "Start Review" button
3. onStartReview callback fires

**Expected Results:**
- [ ] "Start Review" button is visible in the action bar
- [ ] Button triggers onStartReview callback
- [ ] "Save & Close" button also visible as secondary action

---

## Empty State Tests

### No Comparable Projects

**Setup:** comparableProjects is an empty array `[]`

**Expected Results:**
- [ ] Comparable projects section shows empty state message
- [ ] Message encourages adding historical projects
- [ ] Section does not show shimmer if it's in completedSections

---

## Component Interaction Tests

### ProjectSummaryCard
- [ ] Displays totalHoursLow, totalHoursLikely, totalHoursHigh
- [ ] Shows overallComplexity badge with correct color
- [ ] Shows suggestedDuration
- [ ] Shows effort distribution percentages (frontend, backend, infrastructure, testing)

### FeatureTable
- [ ] Renders all features as compact rows
- [ ] Complexity badges: Simple=green, Moderate=amber, Complex=orange, Very Complex=red
- [ ] Hours displayed in monospace font as L/M/H
- [ ] Confidence indicator: High=filled, Medium=half, Low=empty
- [ ] Category shown for each feature

### RiskTable
- [ ] Renders risk rows with category tag, description
- [ ] Likelihood and impact badges displayed
- [ ] Mitigation text visible

### TeamRecommendationCard
- [ ] Shows team size number
- [ ] Displays role mix breakdown
- [ ] Shows seniority notes and specialist needs
- [ ] Reasoning text visible

---

## Edge Cases

- [ ] Estimate with a single feature renders correctly
- [ ] Estimate with 20+ features scrolls properly in the table
- [ ] Very long feature names truncate in the compact view
- [ ] All sections empty (just generated) still shows valid layout
- [ ] Rapid clicking on feature rows doesn't break expand/collapse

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

const mockProjectSummary = {
  totalHoursLow: 480,
  totalHoursLikely: 680,
  totalHoursHigh: 920,
  overallComplexity: "complex" as const,
  suggestedDuration: "12-16 weeks",
  effortDistribution: { frontend: 35, backend: 40, infrastructure: 10, testing: 15 },
};

const mockFeature = {
  id: "f1",
  name: "User Authentication",
  description: "OAuth 2.0 authentication with social login support",
  category: "core" as const,
  complexity: "moderate" as const,
  hoursLow: 40,
  hoursLikely: 60,
  hoursHigh: 80,
  confidence: "high" as const,
  assumptions: "Using existing OAuth provider, no custom auth server",
  dependencies: ["f2"],
};
```
