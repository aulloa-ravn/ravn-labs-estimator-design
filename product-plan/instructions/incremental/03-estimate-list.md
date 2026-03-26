# Milestone 3: Estimate List

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-2 complete

---

## About This Handoff

**What you're receiving:**

- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**

- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement the Estimate List — the central hub for browsing, filtering, and managing all estimation projects.

## Overview

The Estimate List is the primary workspace users see after signing in. It displays a dense, filterable table of every estimate with summary stats at the top. Users can search, filter by status/estimator/type/date range, sort columns, navigate to estimates, and perform management actions (assign reviewer, archive, delete).

**Key Functionality:**

- Summary stats bar: total estimates, in-review count, average accuracy
- Dense table with columns: project name, client, type, status, hours (likely), confidence, estimator, date created
- Search by project name or client name
- Filter by status (draft, ai_generated, in_review, finalized, archived)
- Filter by assigned estimator (populated from unique reviewers)
- Filter by project type (web_app, mobile_app, api, data_pipeline, integration, other)
- Filter by date range (From/To date popover, 330px wide)
- Sort by date created, project name, or total hours
- Row actions via three-dot menu: Assign Estimator, Archive, Delete (with confirmation)
- Status badges with color coding
- Click-to-navigate: row click navigates to appropriate section based on status
- Empty state with guidance for first-time users

## Components Provided

Copy from `product-plan/sections/estimate-list/components/`:

- `EstimateList.tsx` — Main page with stats, filter bar, and table orchestration
- `EstimateTable.tsx` — Sortable table with Type column, status badges, confidence indicators, row actions, and mobile card layout
- `EstimateFilterBar.tsx` — Search input, Status dropdown, Estimator dropdown, Type dropdown, Date Range popover, and clear controls
- `StatsBar.tsx` — Summary metric cards (total estimates, in review, average accuracy)

## Props Reference

Key interfaces from `types.ts`:

- `Estimate` — Full estimate record with title, client, projectType, status, hours, confidence, reviewer, dates
- `ProjectType` — Union type: "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other"
- `UserSummary` — User with id, name, and role
- `EstimateStats` — Aggregate stats with total count, status counts, and average accuracy
- `EstimateStatusCounts` — Count per status (draft, ai_generated, in_review, finalized, archived)

**Callback props:**

| Callback           | Triggered When                                                    |
| ------------------ | ----------------------------------------------------------------- |
| `onEstimateClick`  | User clicks an estimate row to navigate                           |
| `onAssignReviewer` | User assigns or reassigns a reviewer via row menu                 |
| `onArchive`        | User archives an estimate via row menu                            |
| `onDelete`         | User deletes an estimate (after confirmation in row menu)         |
| `onFilterChange`   | Filters change (status, search, reviewer, projectType, dateRange) |
| `onSortChange`     | Sort field or direction changes                                   |

## Expected User Flows

### Flow 1: Browse and Search

1. User signs in and lands on the Estimate List
2. Summary stats show at the top
3. User types "Banking" in the search input
4. Table filters to matching estimates
5. **Outcome:** Filtered list displayed with result count

### Flow 2: Filter by Status, Estimator, Type, and Date Range

1. User clicks the "Status" dropdown and selects "In Review"
2. User clicks the "Estimator" dropdown and selects a reviewer
3. User clicks the "Type" dropdown and selects "Web App"
4. User clicks "Date Range" and enters From/To dates in the popover
5. User clicks "Clear all" to reset
6. **Outcome:** Filters applied and cleared correctly

### Flow 3: Navigate to Estimate

1. User clicks on an estimate row
2. Navigation fires based on the estimate's status
3. **Outcome:** User navigated to the appropriate section (PRD Ingestion for drafts, AI Engine for ai_generated, etc.)

### Flow 4: Delete with Confirmation

1. User clicks the three-dot menu on a row
2. User clicks "Delete"
3. Button changes to "Confirm delete" with red highlight
4. User clicks "Confirm delete"
5. **Outcome:** onDelete callback fires with estimate ID

## Empty States

- **No estimates:** Centered empty state with icon, "No estimates yet" heading, and guidance to create first estimate
- **No search results:** "Showing 0 of X estimates" text

## Testing

See `product-plan/sections/estimate-list/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/estimate-list/README.md` — Feature overview
- `product-plan/sections/estimate-list/tests.md` — UI behavior test specs
- `product-plan/sections/estimate-list/components/` — React components
- `product-plan/sections/estimate-list/types.ts` — TypeScript interfaces
- `product-plan/sections/estimate-list/sample-data.json` — Test data
- `product-plan/sections/estimate-list/*.png` — Visual references

## Done When

- [ ] Stats bar renders with correct summary metrics
- [ ] Table displays all estimates with correct status badges
- [ ] Status badges use correct colors (draft=gray, ai_generated=blue, in_review=amber, finalized=green, archived=stone)
- [ ] Search filters by project name and client name
- [ ] Status dropdown filter works with clear option
- [ ] Estimator dropdown filter works, populated from unique reviewers
- [ ] Type dropdown filter works with all 6 project type options
- [ ] Date Range popover filter works with From/To date inputs
- [ ] Sorting works on project name, hours, and date columns
- [ ] Row click navigates to the correct section based on estimate status
- [ ] Three-dot menu shows correct actions per estimate
- [ ] Delete requires two clicks (initial + confirm)
- [ ] Empty state displays when no estimates exist
- [ ] Responsive: table becomes card list on mobile (< lg breakpoint)
