# Estimate List Specification

## Overview

The Estimate List is the central hub for all estimation projects. It displays a dense, filterable table of every estimate in the system with quick stats at the top, enabling users to find, manage, and act on estimates across their full lifecycle from draft through archival.

## User Flows

- User lands on the Estimate List as their primary workspace after signing in
- Summary metrics displayed at the top show total estimates, counts by status, and average accuracy across finalized estimates
- Estimates are displayed in a dense table with columns: project name, client, status, total hours (likely), confidence, estimator, and date created
- User can filter the table by status (draft, ai_generated, in_review, finalized, archived), date range, assigned estimator, and project type
- User can sort by date created, project name, or total hours
- Clicking an estimate row navigates to the appropriate section based on status (e.g., PRD Ingestion for drafts, AI Estimation Engine for ai_generated, Human Review for in_review, Estimate Output for finalized)
- User can archive or delete estimates via row-level actions
- User can assign or reassign an estimator (reviewer) to an estimate
- Status badges use color coding to quickly communicate lifecycle stage

## UI Requirements

- Summary stats bar at the top: total estimates, in review count, average accuracy percentage
- Dense table layout with compact rows optimized for scanning many estimates
- Status column uses colored badges: draft (gray), ai_generated (blue), in_review (amber), finalized (green), archived (stone)
- Filter bar above the table with dropdowns for status, reviewer, and project type, plus a date range picker
- Sort controls on column headers (clickable to toggle ascending/descending)
- Row actions via a three-dot menu: Assign Estimator, Archive, Delete
- Delete action requires confirmation
- Empty state with guidance when no estimates exist yet
- Responsive: table scrolls horizontally on smaller screens, key columns (name, status, date) remain visible
- Search input to filter estimates by project name or client name

## Configuration

- shell: true
