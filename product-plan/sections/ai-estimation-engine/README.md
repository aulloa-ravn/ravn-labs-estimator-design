# AI Estimation Engine

## Overview

The AI Estimation Engine generates a comprehensive first-pass estimate from the parsed PRD structure. When the user clicks "Proceed to Estimation" in PRD Ingestion, a dedicated processing screen runs the AI generation with animated status messages. Once complete, the estimate detail view displays six sections of output on a single scrollable page with progressive data loading.

## User Flows

- After the user confirms the parsed PRD and clicks "Proceed to Estimation", a dedicated processing screen appears with animated status messages
- Processing messages progress through stages: "Generating feature estimates...", "Recommending team composition...", "Assessing risks...", "Finding comparable projects...", "Surfacing clarification questions...", "Calculating project summary..."
- Once generation completes, the estimate transitions from draft to ai_generated and the user sees the detail view
- The detail view shows six sections with progressive skeleton shimmer reveals:
  1. Project Summary (total hours, complexity, duration, effort distribution)
  2. Feature Breakdown (table with name, complexity, hours L/M/H, confidence)
  3. Team Recommendation (team size, role mix, seniority, specialists)
  4. Risk Assessment (category, description, likelihood, impact, mitigation)
  5. Comparable Projects (similarity score, estimated vs. actual hours, key learning)
  6. Clarification Questions (question + context about why it matters)
- Primary action: "Start Review" transitions to Human Review Workspace
- Secondary action: "Save & Close" returns to estimates list

## Design Decisions

- Dedicated processing screen matches PRD Ingestion style for consistency
- Generation order: features -> team -> risks -> comparables -> questions -> summary
- Progressive section reveals via skeleton shimmer create a sense of real-time generation
- Clarification questions have no impact level — just question text and context
- Comparable projects show an empty state encouraging historical project additions
- Complexity badges use color coding (Simple=green, Moderate=amber, Complex=orange, Very Complex=red)
- Confidence indicators use filled/half/empty circle icons

## Data Shapes

**Entities:** Estimate, ProjectSummary, EstimateFeature, TeamRecommendation, EstimateRisk, ComparableProject, ClarificationQuestion

## Visual Reference

Screenshots:
- `ai-estimation-processing.png` — Processing screen during AI generation
- `ai-estimation-engine.png` — Estimate detail view with all sections

## Components Provided

- `AIEstimationEngine` — Main detail page with sticky header, progressive sections, and bottom action bar
- `EstimationProcessingView` — Animated processing screen with progress bar and step indicators
- `ProjectSummaryCard` — Key metrics grid (total hours, complexity, duration, effort split)
- `FeatureTable` — Compact expandable feature table with hours and confidence
- `TeamRecommendationCard` — Team size, role mix visualization, seniority and specialist notes
- `RiskTable` — Risk list with category badges, likelihood/impact indicators, and mitigation
- `ComparableProjectsSection` — Comparable project cards with similarity scores and hours comparison
- `ClarificationQuestionsSection` — Numbered question list with context
- `SectionShimmer` — Skeleton loading placeholder for progressive reveals

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onStartReview` | User clicks "Start Review" to begin human review |
| `onSaveAndClose` | User clicks "Save & Close" to return to estimates list |
| `onExpandFeature` | User expands a feature row to see details |
| `onViewComparable` | User clicks on a comparable project |
| `onBack` | User navigates back |
