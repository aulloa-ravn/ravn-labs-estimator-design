# Test Specs: Estimate List

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Estimate List is the central hub showing all estimation projects in a dense, filterable table with summary stats. Key flows: browsing estimates, filtering by status, searching by name/client, sorting columns, navigating to estimates, and managing via row actions (assign, archive, delete).

---

## User Flow Tests

### Flow 1: Browse Estimates

**Scenario:** User views the estimate list after signing in

**Setup:**
- Multiple estimates exist across different statuses

**Steps:**
1. User navigates to the Estimate List
2. Summary stats bar shows at the top
3. Estimates displayed in a table below the filter bar

**Expected Results:**
- [ ] Stats bar shows Total Estimates, In Review count, and Average Accuracy
- [ ] Table displays columns: Project, Client, Status, Hours, Confidence, Estimator, Created
- [ ] Status badges use correct colors: draft=gray, ai_generated=blue, in_review=amber, finalized=green, archived=stone
- [ ] Hours displayed in monospace font
- [ ] Dates formatted as "Jan 15, 2025"

### Flow 2: Filter by Status

**Scenario:** User filters to see only in-review estimates

**Steps:**
1. User clicks the "Status" dropdown
2. User selects "In Review"
3. Table filters to show only in_review estimates

**Expected Results:**
- [ ] Status dropdown opens with all 5 status options
- [ ] Selecting a status filters the table immediately
- [ ] Active filter shown with indigo highlight on the dropdown
- [ ] "Showing X of Y estimates" text appears
- [ ] "Clear all" button appears when filters are active

### Flow 3: Search Estimates

**Scenario:** User searches by project name

**Steps:**
1. User types "Banking" in the search input
2. Table filters to matching estimates

**Expected Results:**
- [ ] Search filters by project name (case-insensitive)
- [ ] Search also matches client name
- [ ] Clear button (X) appears in the search input when text is present
- [ ] Clearing search restores full list

### Flow 4: Sort Table

**Scenario:** User sorts by total hours

**Steps:**
1. User clicks the "Hours" column header
2. Table sorts by totalHoursLikely ascending
3. User clicks again to toggle to descending

**Expected Results:**
- [ ] Sortable columns: Project (title), Hours (totalHoursLikely), Created (createdAt)
- [ ] Active sort column shows arrow indicator (up/down)
- [ ] Inactive sortable columns show arrow icon on hover
- [ ] onSortChange callback fires with field and direction

### Flow 5: Navigate to Estimate

**Scenario:** User clicks an estimate row

**Steps:**
1. User clicks on "Mobile Banking App" row

**Expected Results:**
- [ ] onEstimateClick callback fires with the estimate ID
- [ ] Row shows hover state on mouseover

### Flow 6: Row Actions — Archive

**Scenario:** User archives an estimate via row menu

**Steps:**
1. User clicks the three-dot menu on a row
2. Dropdown appears with "Assign Estimator", "Archive", and "Delete" options
3. User clicks "Archive"

**Expected Results:**
- [ ] Three-dot menu opens on click
- [ ] Menu closes when clicking outside
- [ ] onArchive callback fires with the estimate ID
- [ ] "Assign Estimator" and "Archive" options not shown for already-archived estimates

### Flow 7: Row Actions — Delete with Confirmation

**Scenario:** User deletes an estimate

**Steps:**
1. User clicks the three-dot menu
2. User clicks "Delete"
3. Delete button changes to "Confirm delete" with red highlight
4. User clicks "Confirm delete"

**Expected Results:**
- [ ] First click shows "Delete" in red text
- [ ] Second click required: "Confirm delete" with red background
- [ ] onDelete callback fires only on confirmation
- [ ] Clicking outside the menu resets the confirmation state

---

## Empty State Tests

### No Estimates

**Setup:** estimates array is empty `[]`

**Expected Results:**
- [ ] Empty state displays with FileText icon
- [ ] "No estimates yet" heading
- [ ] Guidance text: "Create your first estimate by clicking 'New Estimate' in the sidebar..."
- [ ] No table rendered

### No Search Results

**Setup:** Search query returns no matches

**Expected Results:**
- [ ] "Showing 0 of X estimates" text displayed
- [ ] Table empty state or no rows shown

---

## Component Interaction Tests

### StatsBar
- [ ] Shows 3 stat cards: Total Estimates, In Review, Avg Accuracy
- [ ] Total Estimates excludes draft and archived counts
- [ ] In Review shows count with "X awaiting review" subtext
- [ ] Avg Accuracy shows percentage with "X finalized" subtext
- [ ] Uses monospace font for values

### EstimateFilterBar
- [ ] Search input with magnifying glass icon
- [ ] Status dropdown with all 5 options plus "All statuses" clear option
- [ ] "Clear all" button when any filter is active
- [ ] Responsive: wraps on smaller screens

### EstimateTable
- [ ] Desktop: full table layout with all columns
- [ ] Mobile: card list layout with key info (name, status, hours, date)
- [ ] Confidence column shows colored text: High=green, Med=amber, Low=red
- [ ] Estimator column shows avatar initials and name
- [ ] "Unassigned" shown in italic when no reviewer

---

## Edge Cases

- [ ] Estimate with null totalHoursLikely shows dash (—)
- [ ] Estimate with null overallConfidence shows dash (—)
- [ ] Estimate with null clientName shows "Internal" in italic
- [ ] Very long project names truncate in the table
- [ ] 100+ estimates render without performance issues
- [ ] Sorting by hours handles null values (sorted to end)
- [ ] Combined search + status filter works correctly

---

## Accessibility Checks

- [ ] Table rows are keyboard navigable
- [ ] Sort buttons are keyboard accessible
- [ ] Search input has appropriate placeholder
- [ ] Status badges use text labels (not color-only)
- [ ] Row action menu is keyboard accessible
- [ ] Delete confirmation is announced to screen readers

---

## Sample Test Data

```typescript
const mockStats = {
  totalEstimates: 24,
  byStatus: {
    draft: 3,
    ai_generated: 5,
    in_review: 4,
    finalized: 10,
    archived: 2,
  },
  averageAccuracy: 0.87,
};

const mockEstimate = {
  id: "est-001",
  title: "Mobile Banking App",
  clientName: "FinCo",
  status: "in_review" as const,
  totalHoursLow: 480,
  totalHoursLikely: 680,
  totalHoursHigh: 920,
  overallConfidence: "medium" as const,
  featureCount: 12,
  riskCount: 5,
  createdBy: { id: "u1", name: "Sarah Chen", role: "partner" as const },
  reviewer: { id: "u2", name: "Marcus Johnson", role: "senior_engineer" as const },
  createdAt: "2025-01-15T10:00:00Z",
  updatedAt: "2025-01-16T14:30:00Z",
  reviewedAt: null,
};
```
