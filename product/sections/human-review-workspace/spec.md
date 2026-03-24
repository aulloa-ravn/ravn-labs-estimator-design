# Human Review Workspace Specification

## Overview
The Human Review Workspace is where an estimator reviews and adjusts the AI-generated estimate feature-by-feature. Each feature is presented one at a time in a focused view with actions to accept, adjust, split, merge, add, or remove — with mandatory reasoning for every change. Beyond features, the reviewer can edit risks, team composition, and add overall notes before finalizing.

## User Flows
- Reviewer enters from the AI Estimation Engine via "Start Review" — the estimate transitions to `in_review` status
- Features are presented one at a time with prev/next navigation; the reviewer must act on each before finalizing
- For each feature, the reviewer can: **Accept** (no changes), **Adjust** (change hours and/or complexity), **Split** (break into multiple smaller features), **Merge** (combine with another feature), **Add** (create a new feature the AI missed), or **Remove** (mark as out of scope)
- Every action except Accept requires a mandatory reasoning note explaining the change
- A progress bar at the top shows X/N features reviewed; the "Finalize" button enables once all features are reviewed
- After completing feature review, the reviewer can edit risks (add/remove/modify), adjust team recommendation, set overall estimate confidence, and add free-text context notes
- Clicking "Finalize" shows a confirmation modal (since it locks the estimate); confirming records all changes with reasoning and transitions to the Estimate Output section
- Reviewer can "Save Progress" at any time and return later to continue the review

## UI Requirements
- Focused single-feature view: feature name, AI-generated values (complexity, hours L/M/H, confidence, assumptions, dependencies), and action buttons prominently displayed
- Progress bar showing reviewed count out of total features, with the current feature name/number
- Action panel: Accept (quick one-click), Adjust (inline form for hours/complexity with reasoning textarea), Split (form to define sub-features with their own estimates), Merge (select another feature to combine with), Add (new feature form), Remove (reasoning only)
- When adjusting hours, show the AI estimate alongside the reviewer's input for easy comparison (AI: 160/220/320 → You: _/_/_)
- Prev/Next navigation to move between features; reviewed features show a checkmark or action badge (accepted, adjusted, split, etc.)
- Side panel or collapsible section for AI assumptions and dependencies context
- Estimate-level review section after features: risk table (editable), team recommendation (editable), overall confidence selector (high/medium/low), context notes textarea
- "Finalize" button enabled only when all features have been reviewed; "Save Progress" always available
- Show a delta summary before finalizing: total hours AI vs. human, features added/removed/split, risks changed
- Responsive: focused view works on tablet, stacks vertically on mobile
- shell: true

## Configuration
- shell: true
