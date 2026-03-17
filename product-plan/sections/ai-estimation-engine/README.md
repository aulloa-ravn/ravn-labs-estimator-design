# AI Estimation Engine

## Overview

The AI Estimation Engine generates a comprehensive first-pass estimate from the parsed PRD structure. It produces six types of output — feature breakdown with sizing, project summary, team composition recommendation, risk assessment, comparable projects, and clarification questions — displayed on a single scrollable page with sections that progressively reveal as the AI completes each part.

## User Flows

- AI estimation begins automatically after PRD confirmation
- Sections appear progressively as AI generates them
- User scrolls through completed sections while AI continues
- Project summary shows total hours (L/M/H), complexity, duration, effort distribution
- Feature table with expandable rows for details
- "Start Review" transitions to Human Review Workspace

## Design Decisions

- Progressive reveal keeps users engaged during generation
- Shimmer loading states for each section provide clear feedback
- Feature table uses compact rows with expansion for detail
- Complexity badges use semantic color coding (green → red)
- Monospace font for hour values ensures alignment
- Comparable projects section shows empty state when no historical data exists

## Data Shapes

**Entities:** Estimate, ProjectSummary, EstimateFeature, TeamRecommendation, EstimateRisk, ComparableProject, ClarificationQuestion

## Visual Reference

See `screenshot.png` files in `product/sections/ai-estimation-engine/` for the target UI design.

## Components Provided

- `AIEstimationEngine` — Main page with progressive section reveal
- `ProjectSummaryCard` — Key metrics card (total hours, complexity, duration, effort split)
- `FeatureTable` — Compact table with expandable detail rows
- `TeamRecommendationCard` — Team composition with role mix and reasoning
- `RiskTable` — Risk factors with category, likelihood, impact, mitigation
- `ComparableProjectsSection` — Matched historical projects with similarity scores
- `ClarificationQuestionsSection` — AI-surfaced questions with impact levels
- `SectionShimmer` — Skeleton loading placeholder

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onStartReview` | User clicks "Start Review" |
| `onSaveAndClose` | User clicks "Save & Close" |
| `onExpandFeature` | User expands a feature row |
| `onViewComparable` | User clicks a comparable project |
| `onBack` | User navigates back |
