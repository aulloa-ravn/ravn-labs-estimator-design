# AI Estimation Specification

## Overview
After a PRD has been ingested and reviewed, the AI generates a comprehensive first-pass estimate. The estimate includes a project summary, feature-by-feature breakdown with hour ranges and confidence levels, risk assessment with severity and impact, recommended team composition, comparable historical projects, and clarification questions. Users can review, re-generate, answer questions, export a draft, or send the estimate forward to Human Review.

## User Flows
- View the AI-generated estimate with all sections (summary, features, risks, team, comparables, questions) in collapsible accordion panels
- Expand/collapse individual sections to focus on specific areas
- Review each feature's hour range (min-max), confidence level (high/medium/low), complexity rating, and AI rationale
- View risk cards with severity levels (high/medium/low), descriptions, and estimated hour impact
- View recommended team composition by role (e.g., 2 Senior Engineers, 1 Designer) without per-role hour breakdowns
- Review comparable past projects with similarity scores and key differences
- Answer AI-surfaced clarification questions that affect the estimate
- Re-generate the estimate (e.g., after answering questions or modifying the PRD extraction)
- Export the raw AI estimate as a draft
- Send the estimate to Human Review for senior engineer sign-off

## UI Requirements
- Accordion-based layout consistent with the PRD Ingestion section pattern
- Project summary header with title, client, total hour range, and overall confidence
- Feature breakdown as the primary section with numbered feature cards showing rich detail
- Risk cards with color-coded severity indicators (red for high, amber for medium, green for low)
- Team composition displayed as role cards or chips showing role name, count, and seniority
- Comparable projects section showing 2-3 matches with similarity score badges and project summaries
- Clarification questions section with inline answer inputs, similar to ambiguities in PRD Ingestion
- Sticky action bar or top-right button group for primary actions (Send to Review, Re-generate, Export)
- Progress/status indicator showing the estimate generation state (generating, complete, stale if inputs changed)
- Total hours summary visible without scrolling

## Configuration
- shell: true
