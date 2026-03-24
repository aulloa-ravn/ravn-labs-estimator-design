# The Estimator — Product Overview

## Summary

The Estimator is an AI-augmented project scoping tool for Ravn where Claude generates a structured first-pass estimate from a PRD, a senior engineer validates and adjusts it with documented reasoning, and the system captures the delta to build organizational estimation intelligence over time.

## Planned Sections

1. **User Sign In** — Standalone authentication page with branded split layout, WorkOS AuthKit SSO integration, loading states during redirect, and inline error handling for failed or unauthorized sign-in attempts.
2. **Estimate List** — Central hub for all estimation projects — a dense, filterable table showing every estimate with status, hours, confidence, and assigned estimator, plus summary metrics and management actions (assign, archive, delete).
3. **PRD Ingestion** — Upload or paste a PRD and have Claude parse it into a structured estimation request — extracting project overview, feature list, technical constraints, and ambiguities for review before estimation. Includes a dedicated processing screen during AI parsing.
4. **AI Estimation Engine** — Generate a comprehensive first-pass estimate via a dedicated processing screen, then display feature breakdown with sizing, project summary, team composition, risk assessment, comparable projects, and clarification questions with progressive loading.
5. **Human Review Workspace** — Review and adjust the AI estimate feature-by-feature with mandatory reasoning capture, modify risks and team composition, set overall confidence, and add context notes. Finalize shows a confirmation modal before locking.
6. **Estimate Output** — View and export finalized estimates as internal (full detail with AI-vs-human deltas) or client-ready (clean, no internal notes) versions via web view and PDF.
7. **Historical Project Database** — Searchable archive of past Ravn projects with estimated-vs-actual hours, tech stack, lessons learned, and tags — powering comparable project recommendations for new estimates.
8. **Calibration Dashboard** — Track estimation accuracy over time across AI, individual estimators, and the organization — surfacing common miss patterns, bias trends, and category benchmarks to improve future estimates.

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
3. **Estimate List** — Central hub for browsing, filtering, and managing all estimates
4. **PRD Ingestion** — Step wizard for uploading/pasting PRDs with AI parsing, processing screen, and review
5. **AI Estimation Engine** — Dedicated processing screen and progressive AI estimate generation with feature breakdown, team, risks, comparables, and clarification questions
6. **Human Review Workspace** — Feature-by-feature review with mandatory reasoning for adjustments and finalize confirmation modal
7. **Estimate Output** — Internal and client-facing estimate views with PDF export
8. **Historical Project Database** — Searchable archive of past projects with add/edit capabilities
9. **Calibration Dashboard** — Accuracy tracking with AI, human, and org insights plus AI learnings

Each milestone has a dedicated instruction document in `product-plan/instructions/`.
