# Human Review Specification

## Overview
Senior engineers review and adjust an AI-generated estimate with mandatory reasoning capture. The reviewer sees all features at once with inline editing, can accept, adjust, split, merge, add, or remove features, and also adjust risks, team composition, and overall confidence. A live delta view compares AI-original vs. human-adjusted values throughout, and a progress bar tracks review completeness. The review concludes with a formal sign-off that locks the estimate.

## User Flows
- View the full AI estimate with all features, risks, team composition, and clarification questions
- Accept a feature estimate as-is (marks it as reviewed)
- Adjust a feature's hour range and/or confidence level with mandatory reasoning
- Split a feature into two or more sub-features with separate estimates
- Merge two or more features into a single combined estimate with reasoning
- Add a new feature the AI missed, with name, description, hour range, and reasoning
- Remove a feature from scope with mandatory reasoning
- Adjust risk severity, add new risks, remove risks, or modify mitigation plans
- Adjust team composition (roles, counts, seniority) with reasoning
- Set an overall confidence rating for the entire estimate with reasoning
- Add free-form context notes for future reference (e.g., client context, comparisons to past projects)
- Answer any remaining clarification questions from the AI
- View live inline deltas comparing AI-original vs. human-adjusted values on every changed item
- View a summary delta at the top showing total hours changed, features modified, etc.
- Track review progress via a progress bar showing features reviewed vs. pending
- Finalize the estimate with a sign-off that locks it and records who reviewed it

## UI Requirements
- All-at-once layout with inline editing — all features visible, click to expand/edit any feature
- Accordion sections consistent with PRD Ingestion and AI Estimation patterns
- Inline delta indicators on changed items showing original → adjusted values
- Summary delta bar at the top showing total hour change, features modified count, risks changed
- Review progress bar showing X of Y features reviewed, with visual checklist
- Mandatory reasoning textarea that appears when adjusting, splitting, merging, or removing
- Split UI: inline form to name sub-features and assign hours when splitting
- Merge UI: multi-select features to combine, then set merged estimate with reasoning
- Add feature form inline at the bottom of the feature list
- Risk adjustment cards with editable severity and mitigation
- Team composition editor with add/remove role capabilities
- Overall confidence selector (high/medium/low) with reasoning textarea
- Context notes section with a rich textarea for free-form notes
- Finalize button with a review completeness check (warns if features are unreviewed)
- Locked/read-only state after finalization showing who signed off and when

## Configuration
- shell: true
