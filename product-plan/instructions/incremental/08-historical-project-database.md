# Milestone 8: Historical Project Database

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1–7 complete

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

Implement the Historical Project Database — a searchable archive of past Ravn projects powering comparable project recommendations.

## Overview

Users browse a sortable table of past projects with search, filtering, and detail views. Projects include estimated-vs-actual hours, tech stack, team composition, features built, lessons learned, and tags. This data feeds the comparable projects section in the AI Estimation Engine.

**Key Functionality:**

- Sortable project table with columns: name, client, tech stack, est. hours, actual hours, accuracy %, date
- Search by name, client, or keyword
- Filter by tags, tech stack, date range, and accuracy range
- Slide-out drawer for full project details
- Add/edit project modal form
- Accuracy color coding (green within 10%, amber 10-25%, red 25%+)

## Components Provided

Copy from `product-plan/sections/historical-project-database/components/`:

- `HistoricalProjectDatabase.tsx` — Main page with table, drawer, and modal orchestration
- `FilterBar.tsx` — Search input and filter controls
- `ProjectTable.tsx` — Sortable project table with accuracy indicators
- `ProjectDrawer.tsx` — Slide-out detail panel
- `ProjectFormModal.tsx` — Add/edit project form

## Props Reference

Key interfaces from `types.ts`:

- `HistoricalProject` — Full project record with all fields
- `ProjectFeature` — A feature built in a project (id, name)
- `ProjectFilters` — Active filter state (search, tags, techStack, dateRange, accuracyRange)
- `SortState` — Active sort column and direction

**Callback props:**

| Callback         | Triggered When                       |
| ---------------- | ------------------------------------ |
| `onSearch`       | User types in search input           |
| `onFilter`       | User changes any filter              |
| `onViewProject`  | User clicks a project row            |
| `onAddProject`   | User submits the add project form    |
| `onEditProject`  | User submits the edit project form   |
| `onSort`         | User clicks a sortable column header |
| `onClearFilters` | User clicks "Clear All Filters"      |

## Expected User Flows

### Flow 1: Browse and Search Projects

1. User navigates to Projects from the sidebar
2. User sees table of all historical projects
3. User types "React" in the search bar
4. Table filters to matching projects
5. **Outcome:** Filtered project list displayed

### Flow 2: View Project Details

1. User clicks a project row
2. Slide-out drawer opens from the right with full details
3. User sees metrics, tech stack, features, challenges, lessons learned
4. **Outcome:** Full project context visible

### Flow 3: Add a New Project

1. User clicks "Add Project" button
2. Modal form opens with all fields
3. User fills in project name, client, hours, tech stack, features, lessons
4. User clicks "Save"
5. **Outcome:** New project appears in the table

## Empty States

- **No projects:** Message encouraging users to add their first project to start building estimation intelligence
- **No search results:** Message indicating no projects match the current filters

## Testing

See `product-plan/sections/historical-project-database/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/historical-project-database/README.md` — Feature overview
- `product-plan/sections/historical-project-database/tests.md` — UI behavior test specs
- `product-plan/sections/historical-project-database/components/` — React components
- `product-plan/sections/historical-project-database/types.ts` — TypeScript interfaces
- `product-plan/sections/historical-project-database/sample-data.json` — Test data

## Done When

- [ ] Project table renders with all columns
- [ ] Sorting works on all sortable columns
- [ ] Search filters projects by name, client, keyword
- [ ] Tag and tech stack filters work
- [ ] Accuracy color coding displays correctly
- [ ] Slide-out drawer shows full project details
- [ ] Add project modal form validates and saves
- [ ] Edit project works from the drawer
- [ ] Empty state shows when no projects exist
- [ ] Responsive: table becomes card list on mobile, drawer becomes full-screen
