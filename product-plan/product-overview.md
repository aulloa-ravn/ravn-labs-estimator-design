# The Estimator — Product Overview

## Summary

The Estimator is an AI-augmented project scoping tool for Ravn where Claude generates a structured first-pass estimate from a PRD, a senior engineer validates and adjusts it with documented reasoning, and the system captures the delta to build organizational estimation intelligence over time.

## Planned Sections

1. **User Sign In** — Standalone authentication page with branded split layout, WorkOS AuthKit SSO integration, loading states during redirect, and inline error handling for failed or unauthorized sign-in attempts.
2. **PRD Ingestion** — Upload or paste a PRD and have Claude parse it into a structured estimation request — extracting project overview, feature list, technical constraints, and ambiguities for review before estimation.
3. **AI Estimation Engine** — Generate a comprehensive first-pass estimate including per-feature complexity ratings, hour ranges, confidence levels, project summary, team composition recommendation, and risk assessment.
4. **Human Review Workspace** — Review and adjust the AI estimate feature-by-feature with mandatory reasoning capture, modify risks and team composition, set overall confidence, and add context notes.
5. **Estimate Output** — View and export finalized estimates as internal (full detail with AI-vs-human deltas) or client-ready (clean, no internal notes) versions via web view and PDF.
6. **Historical Project Database** — Searchable archive of past Ravn projects with estimated-vs-actual hours, tech stack, lessons learned, and tags — powering comparable project recommendations for new estimates.
7. **Calibration Dashboard** — Track estimation accuracy over time across AI, individual estimators, and the organization — surfacing common miss patterns, bias trends, and category benchmarks to improve future estimates.

## Product Entities

- **User** — A Ravn employee who uses the system, authenticated via WorkOS AuthKit with role-based permissions
- **Estimate** — A project estimation created from a PRD, tracking the full lifecycle from draft through AI generation, human review, and finalization
- **EstimateFeature** — A discrete feature identified within an estimate, holding both AI sizing and human reviewer adjustments with reasoning
- **EstimateRisk** — A risk factor identified for an estimate with category, likelihood, impact, and mitigation strategy
- **EstimateTeamRecommendation** — Recommended team composition including team size, role mix, seniority needs, and specialist requirements
- **EstimateQuestion** — A clarification question surfaced by the AI that would significantly affect the estimate
- **EstimateComparable** — A link between a new estimate and a similar historical project with similarity score and reasoning
- **HistoricalProject** — A past Ravn project record with estimated-vs-actual hours, tech stack, team composition, features, challenges, and lessons learned
- **CalibrationEntry** — A record comparing predicted hours to actual hours after project completion
- **AILearning** — A captured insight derived from adjustment patterns and calibration data for improving future AI prompts

## Design System

**Colors:**
- Primary: indigo
- Secondary: amber
- Neutral: slate

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: JetBrains Mono

## Implementation Sequence

Build this product in milestones:

1. **Shell** — Set up design tokens and application shell (collapsible sidebar with navigation)
2. **User Sign In** — Standalone authentication page with WorkOS AuthKit SSO
3. **PRD Ingestion** — Step wizard for uploading/pasting PRDs with AI parsing and review
4. **AI Estimation Engine** — Progressive AI estimate generation with feature breakdown, team, risks, and comparables
5. **Human Review Workspace** — Feature-by-feature review with mandatory reasoning for adjustments
6. **Estimate Output** — Internal and client-facing estimate views with PDF export
7. **Historical Project Database** — Searchable archive of past projects with add/edit capabilities
8. **Calibration Dashboard** — Accuracy tracking with AI, human, and org insights plus AI learnings

Each milestone has a dedicated instruction document in `product-plan/instructions/`.
