# Milestone 8: Historical Project Database

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-7 complete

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

Users browse a sortable table of past projects with search, filtering, and detail views. Projects include project type, start/end dates, estimated-vs-actual hours, tech stack, team composition, features built, lessons learned, and tags. This data feeds the comparable projects section in the AI Estimation Engine.

**Key Functionality:**

- Sortable project table with columns: name, client, type, tech stack, est. hours, actual hours, accuracy %, end date
- Type column shows project category badge (Web app, Mobile app, API, Data pipeline, Integration, Other)
- End Date column shows formatted date or "Present" for ongoing projects (null endDate)
- Search by name, client, or keyword
- Filter by tags, tech stack, accuracy range, and size/complexity (estimated hours range)
- Slide-out drawer for full project details with start date, end date, and project type
- Add/edit project modal form with Project Type dropdown and Start Date + End Date fields side by side
- Accuracy color coding (green within 10%, amber 10-25%, red 25%+)
- Null-safe endDate sorting (Present = most recent)

## Components Provided

Copy from `product-plan/sections/historical-project-database/components/`:

- `HistoricalProjectDatabase.tsx` — Main page with table, drawer, and modal orchestration
- `FilterBar.tsx` — Search input and filter controls
- `ProjectTable.tsx` — Sortable project table
- `ProjectDrawer.tsx` — Slide-out detail panel
- `ProjectFormModal.tsx` — Add/edit project form

## Props Reference

Key interfaces from `types.ts`:

- `HistoricalProject` — Full project record with all fields
- `ProjectType` — Union type: "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other"
- `ProjectFeature` — A feature built in a project (id, name)
- `ProjectFilters` — Active filter state (search, tags, techStack, accuracyRange, hoursRange)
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
3. User sees start date – end date (or "Present"), project type badge, metrics, tech stack, features, challenges, lessons learned
4. **Outcome:** Full project context visible

### Flow 3: Add a New Project

1. User clicks "Add Project" button
2. Modal form opens with all fields
3. User fills in all fields
4. User clicks "Add Project"
5. **Outcome:** New project appears in the table

### Flow 4: Filter by Size (Hours Range)

1. User clicks the "Size" filter button
2. Popover opens with Min/Max hours inputs
3. User sets a range to filter by estimated hours
4. **Outcome:** Table shows only projects within the hours range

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
- `product-plan/sections/historical-project-database/*.png` — Visual references

## Done When

- [ ] Project table renders with all columns
- [ ] End Date column shows formatted date or "Present" for null endDate
- [ ] Sorting works on all sortable columns
- [ ] Search filters projects by name, client, keyword
- [ ] Tag, tech, accuracy range, and size (hours range) filters work
- [ ] Accuracy color coding displays correctly
- [ ] Slide-out drawer shows full project details
- [ ] Add project modal form validates and saves
- [ ] Edit project works from the drawer
- [ ] Empty state shows when no projects exist
- [ ] Responsive: table becomes card list on mobile, drawer becomes full-screen
