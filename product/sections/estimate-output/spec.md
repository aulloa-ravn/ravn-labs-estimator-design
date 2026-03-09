# Estimate Output Specification

## Overview
Generate polished estimate documents in two flavors from a finalized estimate. The internal version (for Ravn) includes the full feature breakdown with AI-vs-human deltas and reasoning, risk assessment, team recommendation, comparable projects, and confidence caveats. The client-facing version (for SOW/proposals) presents a clean proposal with feature descriptions, total hour/cost range, timeline estimate, key assumptions and exclusions, and client-appropriate risk framing. Both are fully auto-generated with no manual editing.

## User Flows
- View the estimate document in a live preview with a toolbar to toggle between internal and client-facing flavors
- Toggle between internal and client document flavors to compare content
- Export the document as a shareable web view link
- Export the document as a Markdown download
- Copy the full document content to clipboard with one click
- View the internal version with: executive summary, full feature breakdown (hours, confidence, AI vs. human deltas with reasoning), risk assessment with mitigations, team recommendation with rationale, comparable projects with similarity scores, and overall confidence with caveats
- View the client version with: executive summary, feature list with descriptions, total hour range, timeline estimate, key assumptions and exclusions, and risk factors (client-appropriate framing without internal details)

## UI Requirements
- Live document preview as the primary view, rendered like a formatted document/report
- Toolbar at the top with flavor toggle (Internal / Client), export buttons (Web Link, Markdown, Copy), and document title
- Internal flavor shows AI-vs-human delta annotations inline on adjusted features (strikethrough original → adjusted, with reasoning collapsed/expandable)
- Client flavor is clean and presentational — no delta annotations, no internal jargon, no reviewer names
- Document sections rendered as clearly delineated blocks with headers
- Feature breakdown as a table (internal) or clean list (client)
- Risk section uses severity badges in internal view, simplified language in client view
- Comparable projects section only appears in internal flavor
- Print-friendly styling for the document preview area
- Responsive — readable on tablet and desktop

## Configuration
- shell: true
