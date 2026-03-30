# AI Estimation Engine Specification

## Overview

The AI Estimation Engine generates a comprehensive first-pass estimate from the parsed PRD structure. When the user clicks "Proceed to Estimation" in PRD Ingestion, a dedicated processing screen runs the AI generation. Once complete, the estimate detail view displays six sections of output — feature breakdown with sizing, project summary, team composition recommendation, risk assessment, comparable projects, and clarification questions — on a single scrollable page with progressive data loading.

## User Flows

- After the user confirms the parsed PRD structure in PRD Ingestion and clicks "Proceed to Estimation", a dedicated processing screen appears with animated status messages while the AI generates the estimate (same style as PRD parsing)
- Processing messages progress through stages: "Generating feature estimates...", "Recommending team composition...", "Assessing risks...", "Finding comparable projects...", "Surfacing clarification questions...", "Calculating project summary..."
- Once AI generation completes, the estimate status transitions from draft to ai_generated and the user is navigated to the estimate detail view
- The detail view loads the already-generated data with progressive section reveals (skeleton shimmer → fade in as data loads)
- The project summary section at the top shows total hour range (low/likely/high), overall complexity, suggested duration, and effort distribution
- The feature breakdown displays as a compact table with columns: Feature Name, Complexity, Hours (L/M/H), Confidence
- Each feature row can be clicked to expand and show full description, assumptions, and dependencies
- Team composition shows recommended team size, role mix, seniority notes, and specialist needs with reasoning
- Risk assessment lists identified risks by category (scope, technical, dependency, team, timeline) with likelihood, impact, and mitigation
- Comparable projects section shows matched historical projects with similarity score, estimated vs. actual hours, and key learnings — or an empty state if no matches found
- Clarification questions section lists ambiguities that would significantly affect the estimate if answered
- Primary action: "Start Review" button transitions the estimate to in_review status and navigates to the Human Review Workspace
- Secondary action: "Save & Close" returns to the estimates list without starting review

## UI Requirements

- Dedicated processing screen: full-screen view with animated status messages, matching the PRD Ingestion processing screen style
- Single scrollable detail page with the project name, client name, and estimate status in a sticky header
- Progressive data loading: each section shows a skeleton/shimmer state until its content is ready, then fades in
- Project summary as a prominent card at the top with key metrics displayed in a grid (total hours, duration, complexity, effort split)
- Feature table: compact rows with name, complexity badge, three-point hour estimate (L/M/H) in monospace, and confidence indicator
- Feature rows are expandable on click to reveal description, assumptions, and dependency list
- Complexity badges use color coding: Simple (green), Moderate (amber), Complex (orange), Very Complex (red)
- Confidence indicators: High (filled circle), Medium (half circle), Low (empty circle)
- Team composition displayed as a card with team size number, role breakdown visualization, and text reasoning
- Risk table with category tag, description, likelihood/impact badges, and mitigation text
- Comparable projects as cards showing project name, similarity percentage, estimated vs. actual hours, and key learning
- Empty state for comparable projects: message encouraging adding historical projects to improve future estimates
- Clarification questions as a numbered list with question text and context about why it matters
- "Start Review" primary CTA pinned to the bottom action bar alongside "Save & Close"
- Responsive: tables collapse to stacked cards on mobile

## Configuration

- shell: true
