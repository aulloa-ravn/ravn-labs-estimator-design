# Estimate List

## Overview

The Estimate List is the central hub for all estimation projects. It displays a dense, filterable table of every estimate in the system with quick stats at the top, enabling users to find, manage, and act on estimates across their full lifecycle from draft through archival.

## User Flows

- User lands on the Estimate List as their primary workspace after signing in
- Summary metrics at the top show total estimates, in-review count, and average accuracy
- Estimates are displayed in a dense table with columns: project name, client, type, status, total hours (likely), confidence, estimator, and date created
- User can filter by status (draft, ai_generated, in_review, finalized, archived), assigned estimator, project type, and date range
- User can search by project name or client name
- User can sort by date created, project name, or total hours
- Clicking an estimate row navigates to the appropriate section based on status (PRD Ingestion for drafts, AI Engine for ai_generated, Human Review for in_review, Estimate Output for finalized)
- User can archive or delete estimates via row-level three-dot menu
- User can assign or reassign an estimator via row-level actions
- Status badges use color coding: draft (gray), ai_generated (blue), in_review (amber), finalized (green), archived (stone)

## Design Decisions

- Dense table layout optimized for scanning many estimates at a glance
- Stats bar provides quick overview without requiring filter interaction
- Inline row actions via three-dot menu keep the table clean
- Delete requires confirmation to prevent accidents
- Empty state guides users to create their first estimate
- Mobile view switches to card list layout
- Estimator filter dropdown populated from unique reviewers in estimate data
- Date Range filter uses a popover with From/To date inputs (w-[330px] width)

## Data Shapes

**Entities:** Estimate, UserSummary, EstimateStats, EstimateStatusCounts, ProjectType

**Key fields:**

- `projectType` — Union type: "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other" (nullable on Estimate)
- `onFilterChange` includes `projectType` in the filter callback payload

## Visual Reference

Screenshots:

- `estimate-list.png` — Main estimate list view with stats and table

## Components Provided

- `EstimateList` — Main page with stats, filter bar, and table orchestration
- `EstimateTable` — Sortable table with Type column, status badges, confidence indicators, and row actions
- `EstimateFilterBar` — Search input, Status dropdown, Estimator dropdown, Type dropdown, Date Range popover, and clear controls
- `StatsBar` — Summary metric cards (total estimates, in review, average accuracy)

## Callback Props

| Callback           | Triggered When                                                    |
| ------------------ | ----------------------------------------------------------------- |
| `onEstimateClick`  | User clicks an estimate row to navigate to it                     |
| `onAssignReviewer` | User assigns or reassigns a reviewer                              |
| `onArchive`        | User archives an estimate                                         |
| `onDelete`         | User deletes an estimate (after confirmation)                     |
| `onFilterChange`   | Filters change (status, search, reviewer, projectType, dateRange) |
| `onSortChange`     | Sort field or direction changes                                   |
