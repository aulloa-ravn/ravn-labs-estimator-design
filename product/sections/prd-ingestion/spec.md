# PRD Ingestion Specification

## Overview

The PRD Ingestion section is the entry point for creating a new estimate. Users provide a PRD via paste or file upload through a guided step wizard, then Claude parses it into a structured estimation request shown on a dedicated processing screen. The user reviews the extracted structure — editing only features — in a side-by-side view before proceeding to AI estimation.

## User Flows

- User clicks "New Estimate" from the sidebar and enters a step wizard
- Step 1 (Details): Enter project name and optional client name
- Step 2 (PRD Input): Choose input method (paste text or upload PDF/DOCX/MD file), then provide the PRD content
- After submitting the PRD, a dedicated processing screen displays with animated status messages while Claude parses the document
- Step 3 (Review): Side-by-side review — original PRD on the left, extracted structure on the right
- In the review view, user can edit feature names and descriptions inline
- User can add new features the AI missed
- User can remove features that are out of scope
- Technical constraints, ambiguities, and implicit requirements are displayed read-only (AI-surfaced for awareness)
- User confirms the extracted structure and proceeds to AI estimation (transitions to the AI Estimation Engine section)
- User can save as draft from the review step and return later
- User can go back to previous steps to change input

## UI Requirements

- Step wizard with clear progress indicator (3 steps: Details → PRD Input → Review)
- Step 1: Simple form with project name (required) and client name (optional) fields
- Step 2: Tab toggle between "Paste" and "Upload" input methods
- Paste tab: large textarea with placeholder guidance
- Upload tab: drag-and-drop zone accepting PDF, DOCX, and Markdown files with file type validation
- Dedicated processing screen between Step 2 and Step 3: full-screen view with animated status messages ("Parsing PRD...", "Extracting features...", "Identifying constraints...")
- Step 3 (Review): Side-by-side layout — left panel shows original PRD content (read-only, scrollable), right panel shows extracted items in sections
- Extracted structure organized into collapsible groups: Project Overview, Features (editable), Technical Constraints (read-only), Ambiguities (read-only), Implicit Requirements (read-only)
- Each feature is an editable card with name and description fields
- Add/remove buttons for features only
- "Proceed to Estimation" primary action button at bottom of review step
- "Save as Draft" secondary action available only on the review step (Step 3)
- Back button to navigate between wizard steps
- Responsive: side-by-side collapses to stacked layout on tablet/mobile

## Configuration

- shell: true
