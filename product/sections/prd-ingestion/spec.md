# PRD Ingestion Specification

## Overview
The entry point of the estimation workflow. Users upload a PDF/DOCX file or paste raw text, Claude parses it into a structured estimation request (project overview, features, technical constraints, ambiguities, implicit requirements), and the user reviews and edits the extraction before proceeding to AI estimation. This is purely the creation flow — the Estimates list view handles showing past items.

## User Flows

### Upload or Paste PRD
- User lands on a clean input screen with two options: upload a file (PDF or DOCX) or paste text
- File upload supports drag-and-drop and file picker
- Paste input is a large textarea for copying PRD content
- User provides a project title and optional client name before submitting
- Clicking "Parse PRD" sends the content to Claude for extraction
- A loading state shows during parsing with a progress indication

### Review Extracted Structure (Side-by-Side)
- Left panel shows the original PRD content (scrollable, read-only)
- Right panel shows Claude's extracted structure organized into sections:
  - **Project Overview** — what's being built, for whom, why
  - **Extracted Features** — list of discrete features identified
  - **Technical Constraints** — specified tech stack, integrations, security, compliance
  - **Ambiguities** — questions the PRD doesn't answer that affect sizing (displayed as callout cards with a text field to answer each)
  - **Implicit Requirements** — things not stated but probably needed (displayed as suggested features the user can accept or dismiss)

### Edit Extracted Features
- Each feature shows name and description
- Users can click a feature to open a detail panel for editing name, description, and marking as in/out of scope
- Users can add new features the AI missed
- Users can remove features that are out of scope
- Users can reorder features via drag or move buttons
- Feature count badge shows total active features

### Resolve Ambiguities
- Each ambiguity is a callout card with the question and context about why it matters
- User can type an answer, mark as "not applicable," or leave unanswered
- Answered ambiguities collapse and show a green checkmark
- Unanswered ambiguities show a warning but don't block proceeding

### Proceed to Estimation
- A "Generate Estimate" button at the bottom of the review panel
- Button shows a count of unresolved ambiguities as a soft warning
- Clicking proceeds to the AI Estimation section with the reviewed structure as input

## UI Requirements
- Side-by-side layout: original PRD (left, ~40% width) and extracted structure (right, ~60% width)
- On mobile, stack vertically with a tab toggle between original and extracted views
- Upload area uses a dashed border drop zone with file type indicators
- Parsing loading state shows an animated skeleton of the extraction structure
- Feature list items have subtle hover states and drag handles
- Ambiguity callout cards use amber/warning styling to draw attention
- Implicit requirement cards use indigo/info styling with accept/dismiss buttons
- "Generate Estimate" CTA uses primary indigo-600 styling, disabled until at least one feature exists
- All text uses Inter; feature counts and metadata use JetBrains Mono

## Configuration
- shell: true
