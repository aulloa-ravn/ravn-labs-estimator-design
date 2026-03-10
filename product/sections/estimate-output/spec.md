# Estimate Output Specification

## Overview
The Estimate Output section displays a finalized estimate in two formats: an internal version (for Ravn) with full detail including AI-vs-human deltas, reasoning, risks, team recommendation, and comparable projects; and a client version (for SOW/proposals) with a clean presentation showing features, hour ranges, timeline, assumptions, and client-appropriate risk framing. Users toggle between views via tabs and can export either version as a PDF.

## User Flows
- After finalizing an estimate in the Human Review Workspace, the user is navigated to the Estimate Output section
- The page defaults to the Internal view, showing the full estimate with all detail
- User can toggle between Internal and Client tabs at the top to switch views
- Internal view shows: full feature breakdown with hour ranges, risk assessment with mitigations, team recommendation, comparable projects, AI-vs-human adjustments (what changed and why), confidence level, and caveats
- Client view shows: feature list with descriptions, total hour range, timeline estimate, key assumptions and exclusions, risk factors with client-appropriate framing — no internal notes, no AI comparisons, no reasoning
- User can click "Export PDF" to download the currently viewed version as a PDF document
- User can navigate back to the estimates list or start a new estimate

## UI Requirements
- Tab toggle at the top of the page: "Internal" and "Client" — clearly indicating which view is active
- Estimate header with project name, client name, finalized date, and reviewer name
- Internal view: structured sections for features (table with hours L/M/H, complexity, confidence, and human adjustment deltas), risks, team composition, comparable projects, and a "Changes from AI" summary showing all reviewer modifications with reasoning
- Client view: polished presentation with feature descriptions and hour ranges in a clean table, total hours prominently displayed, timeline section, assumptions list, exclusions list, and risk factors without internal severity labels
- "Export PDF" button in the header area, exports whichever tab is currently active
- Hours only — no cost/dollar amounts (cost is handled outside the tool)
- Clean, professional typography suitable for a document that may be shared externally
- Responsive: readable on tablet, stacks on mobile
- shell: true

## Configuration
- shell: true
