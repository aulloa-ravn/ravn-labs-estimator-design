# Milestone 5: AI Estimation Engine

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-4 complete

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

Implement the AI Estimation Engine — a dedicated processing screen followed by a comprehensive estimate detail view with progressive loading.

## Overview

When the user clicks "Proceed to Estimation" in PRD Ingestion, a dedicated processing screen appears with animated status messages while the AI generates the estimate. Once complete, the estimate detail view displays six sections on a single scrollable page with progressive data loading via skeleton shimmers.

**Key Functionality:**
- Dedicated processing screen with animated status messages matching PRD Ingestion style
- Generation order: features -> team -> risks -> comparables -> questions -> summary
- Project summary card with total hours (L/M/H), complexity, duration, effort distribution
- Feature table with expandable rows showing complexity, hours, confidence, assumptions, dependencies
- Team composition recommendation with role mix visualization and reasoning
- Risk assessment table with category, likelihood, impact, mitigation
- Comparable historical projects with similarity scores (or empty state)
- Clarification questions with question text and context (no impact level)

## Components Provided

Copy from `product-plan/sections/ai-estimation-engine/components/`:

- `AIEstimationEngine.tsx` — Main detail page with progressive section reveal
- `EstimationProcessingView.tsx` — Dedicated processing screen with animated status messages and progress bar
- `ProjectSummaryCard.tsx` — Summary metrics card (hours, complexity, duration, effort split)
- `FeatureTable.tsx` — Compact feature table with expandable detail rows
- `TeamRecommendationCard.tsx` — Team size, role mix visualization, and reasoning
- `RiskTable.tsx` — Risk factors with category, likelihood, impact, mitigation
- `ComparableProjectsSection.tsx` — Matched historical projects with similarity scores
- `ClarificationQuestionsSection.tsx` — Numbered question list with context
- `SectionShimmer.tsx` — Skeleton loading placeholder for progressive reveal

## Props Reference

Key interfaces from `types.ts`:

- `Estimate` — The estimate being generated (id, title, status, aiModelVersion)
- `ProjectSummary` — Total hours (L/M/H), complexity, duration, effort distribution
- `EstimateFeature` — Feature with complexity, hours (L/M/H), confidence, assumptions, dependencies
- `TeamRecommendation` — Team size, role mix, seniority notes, specialist needs, reasoning
- `EstimateRisk` — Risk with category, description, likelihood, impact, mitigation
- `ComparableProject` — Historical match with similarity score, hours comparison, key learning
- `ClarificationQuestion` — Question with context (no impact level)

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onStartReview` | User clicks "Start Review" to begin human review |
| `onSaveAndClose` | User clicks "Save & Close" to return to estimates list |
| `onExpandFeature` | User clicks a feature row to expand details |
| `onViewComparable` | User clicks a comparable project |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Processing Screen

1. User arrives from PRD Ingestion after clicking "Proceed to Estimation"
2. Dedicated processing screen displays with animated status messages
3. Messages progress: "Generating feature estimates...", "Recommending team composition...", etc.
4. Progress bar fills as steps complete
5. **Outcome:** Processing completes, detail view loads

### Flow 2: Progressive Section Loading

1. Detail view loads with sections in shimmer/loading state
2. Sections reveal progressively as data becomes available
3. User can scroll and read completed sections while others load
4. **Outcome:** Full estimate visible with all 6 sections

### Flow 3: Review Feature Details

1. User clicks a feature row in the feature table
2. Row expands to show description, assumptions, and dependencies
3. User clicks again to collapse
4. **Outcome:** Feature details toggle open/closed

### Flow 4: Start Human Review

1. User reviews the full AI estimate
2. User clicks "Start Review" at the bottom
3. **Outcome:** Estimate transitions to in_review status, navigates to Human Review Workspace

## Empty States

- **No comparable projects:** Message encouraging adding historical projects to improve future estimates
- **Loading sections:** Shimmer/skeleton placeholder for each section until ready

## Testing

See `product-plan/sections/ai-estimation-engine/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/ai-estimation-engine/README.md` — Feature overview
- `product-plan/sections/ai-estimation-engine/tests.md` — UI behavior test specs
- `product-plan/sections/ai-estimation-engine/components/` — React components
- `product-plan/sections/ai-estimation-engine/types.ts` — TypeScript interfaces
- `product-plan/sections/ai-estimation-engine/sample-data.json` — Test data
- `product-plan/sections/ai-estimation-engine/*.png` — Visual references

## Done When

- [ ] Dedicated processing screen displays with animated status messages during generation
- [ ] Processing screen matches PRD Ingestion style (Sparkles icon, progress bar, step indicators)
- [ ] Progressive loading reveals sections as AI generates them
- [ ] Project summary shows total hours, complexity, duration, effort split
- [ ] Feature table renders with expandable rows
- [ ] Complexity badges use correct color coding (simple=green, moderate=amber, complex=orange, very_complex=red)
- [ ] Team recommendation displays with role mix visualization
- [ ] Risk table shows all risk factors with severity indicators
- [ ] Comparable projects display (or empty state if none)
- [ ] Clarification questions listed with question text and context (no impact level)
- [ ] "Start Review" disabled during generation, enabled when complete
- [ ] "Save & Close" works
- [ ] Responsive: tables collapse to cards on mobile
