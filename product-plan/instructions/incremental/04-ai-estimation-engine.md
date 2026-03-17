# Milestone 4: AI Estimation Engine

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1–3 complete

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

Implement the AI Estimation Engine — generating a comprehensive first-pass estimate with progressive loading.

## Overview

After the user confirms the parsed PRD, the AI generates a full estimate displayed on a single scrollable page. Sections appear progressively as the AI completes each part: project summary, feature breakdown, team recommendation, risk assessment, comparable projects, and clarification questions.

**Key Functionality:**
- Progressive section reveal as AI generates each part
- Project summary card with total hours (L/M/H), complexity, duration, effort distribution
- Feature table with expandable rows showing complexity, hours, confidence, assumptions, dependencies
- Team composition recommendation with role mix and reasoning
- Risk assessment table with category, likelihood, impact, mitigation
- Comparable historical projects with similarity scores
- Clarification questions with impact levels

## Components Provided

Copy from `product-plan/sections/ai-estimation-engine/components/`:

- `AIEstimationEngine.tsx` — Main page orchestrator with progressive reveal
- `ProjectSummaryCard.tsx` — Summary metrics card (hours, complexity, duration, effort split)
- `FeatureTable.tsx` — Compact feature table with expandable detail rows
- `TeamRecommendationCard.tsx` — Team size, role mix, and reasoning
- `RiskTable.tsx` — Risk factors with category, likelihood, impact, mitigation
- `ComparableProjectsSection.tsx` — Matched historical projects with similarity scores
- `ClarificationQuestionsSection.tsx` — AI-surfaced questions with impact levels
- `SectionShimmer.tsx` — Skeleton loading placeholder for progressive reveal

## Props Reference

Key interfaces from `types.ts`:

- `Estimate` — The estimate being generated
- `ProjectSummary` — Total hours (L/M/H), complexity, duration, effort distribution
- `EstimateFeature` — Feature with complexity, hours (L/M/H), confidence, assumptions, dependencies
- `TeamRecommendation` — Team size, role mix, seniority notes, specialist needs, reasoning
- `EstimateRisk` — Risk with category, description, likelihood, impact, mitigation
- `ComparableProject` — Historical match with similarity score, hours, key learning
- `ClarificationQuestion` — Question with context and impact level

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onStartReview` | User clicks "Start Review" to begin human review |
| `onSaveAndClose` | User clicks "Save & Close" to return to estimates list |
| `onExpandFeature` | User clicks a feature row to expand details |
| `onViewComparable` | User clicks a comparable project |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Watch AI Generate Estimate

1. User arrives from PRD Ingestion after confirming extraction
2. Sections appear progressively with shimmer loading states
3. User scrolls through completed sections while AI continues generating
4. All sections complete, "Start Review" button becomes prominent
5. **Outcome:** Full estimate visible with all 6 sections

### Flow 2: Review Feature Details

1. User clicks a feature row in the feature table
2. Row expands to show description, assumptions, and dependencies
3. User clicks again to collapse
4. **Outcome:** Feature details toggle open/closed

### Flow 3: Start Human Review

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

## Done When

- [ ] Progressive loading reveals sections as AI generates them
- [ ] Project summary shows total hours, complexity, duration, effort split
- [ ] Feature table renders with expandable rows
- [ ] Complexity badges use correct color coding (simple=green, moderate=amber, complex=orange, very_complex=red)
- [ ] Team recommendation displays with role mix
- [ ] Risk table shows all risk factors with severity indicators
- [ ] Comparable projects display (or empty state if none)
- [ ] Clarification questions listed with impact levels
- [ ] "Start Review" and "Save & Close" actions work
- [ ] Responsive: tables collapse to cards on mobile
