# Test Specs: Historical Project Database

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Historical Project Database provides a searchable archive of past projects. Key areas: sortable table with Type and End Date columns, search and filtering (including hours range), slide-out drawer for details (with start/end dates and project type), and add/edit modal form (with project type, start date, end date).

---

## User Flow Tests

### Flow 1: Browse and Search Projects

**Scenario:** User searches for projects by keyword

**Steps:**
1. User navigates to Projects section
2. User sees table with all projects
3. User types "React" in the search input

**Expected Results:**
- [ ] Table renders with columns: Name, Client, Type, Tech Stack, Est. Hours, Actual Hours, Accuracy %, End Date
- [ ] Type column shows project type badge (e.g., "web app", "mobile app")
- [ ] Search filters projects in real-time
- [ ] onSearch callback fires with "React"

### Flow 2: View Project Details

**Steps:**
1. User clicks on a project row "E-Commerce Platform"
2. Slide-out drawer opens from the right

**Expected Results:**
- [ ] Drawer slides in from the right
- [ ] Shows: overview (name, client, description, start date – end date or "Present")
- [ ] Project type badge displayed in drawer header
- [ ] Metrics section: estimated vs actual hours, accuracy ratio with color-coded bar, team size
- [ ] Tech stack as tag chips
- [ ] Features built as numbered list
- [ ] Challenges and lessons learned text blocks
- [ ] Tags displayed
- [ ] "Edit" button visible in drawer header

### Flow 3: Add New Project

**Steps:**
1. User clicks "Add Project" button
2. Modal form opens
3. User fills in: project name, client, project type, description, tech stack, hours, team, features, challenges, lessons, tags, start date, end date
4. User clicks "Add Project"

**Expected Results:**
- [ ] Modal form opens with all fields empty
- [ ] Project Type dropdown with options: Web App, Mobile App, API, Data Pipeline, Integration, Other
- [ ] Start Date and End Date fields displayed side by side
- [ ] Required fields validated (project name, start date)
- [ ] Tech stack input supports adding multiple tags
- [ ] Features input supports adding multiple entries
- [ ] onAddProject callback fires with form data including projectType, startDate, endDate
- [ ] Modal closes after save

#### Failure Path: Incomplete Form

**Steps:**
1. User opens Add Project modal
2. User leaves project name empty
3. User clicks "Add Project"

**Expected Results:**
- [ ] Validation error on project name field
- [ ] Form not submitted

### Flow 4: Sort Table

**Steps:**
1. User clicks "End Date" column header
2. Table sorts by endDate descending (null/Present = most recent)
3. User clicks again for ascending

**Expected Results:**
- [ ] Column header shows sort indicator
- [ ] Rows reorder correctly
- [ ] Null endDate (Present) sorted as most recent in descending order
- [ ] onSort callback fires with column and direction

### Flow 5: Filter by Size (Hours Range)

**Steps:**
1. User clicks "Size" filter button
2. Popover opens with Min hrs and Max hrs inputs
3. User enters min=500, max=2000
4. Table filters to projects with estimatedHours in that range

**Expected Results:**
- [ ] Size filter button highlights when active
- [ ] Projects outside the hours range are hidden
- [ ] Clear button inside popover resets the filter
- [ ] onFilter callback fires with hoursRange

---

## Empty State Tests

### No Projects

**Setup:** projects array is empty `[]`

**Expected Results:**
- [ ] Empty state message: encourages adding first project
- [ ] "Add Your First Project" CTA button visible
- [ ] Clicking CTA opens the add project modal

### No Search Results

**Setup:** Search query returns no matches

**Expected Results:**
- [ ] Filtered empty state: "No projects found" with suggestion to adjust filters
- [ ] "Showing X of Y projects" text when filters are active

---

## Component Interaction Tests

### ProjectTable
- [ ] Accuracy color coding: green <=10%, amber 10-25%, red >25%
- [ ] Type column shows project type as indigo badge
- [ ] Tech stack chips displayed in table rows (max 3 visible, +N for overflow)
- [ ] End Date column shows formatted date or "Present" for null endDate
- [ ] Sortable column headers have click handlers
- [ ] Row click opens drawer (doesn't navigate away)
- [ ] Mobile: card list with name, client, accuracy, hours, end date, and tech stack chips

### FilterBar
- [ ] Search input with clear button
- [ ] Tag filter multi-select with search within dropdown
- [ ] Tech stack filter multi-select
- [ ] Accuracy range popover with min/max percentage inputs
- [ ] Size (hours range) popover with min/max hours inputs
- [ ] "Clear all" button resets all filters
- [ ] Active filter count badges on multi-select buttons

### ProjectDrawer
- [ ] Closes when clicking backdrop or X button
- [ ] Start date and end date displayed in header (e.g., "Jan 2025 – Present")
- [ ] Project type badge in header
- [ ] Edit button opens modal pre-filled with project data

### ProjectFormModal
- [ ] Project Type select dropdown with all 6 options
- [ ] Start Date and End Date date inputs side by side
- [ ] Role mix supports adding/removing rows
- [ ] Features list supports adding/removing entries
- [ ] Tag input with autocomplete suggestions
- [ ] Tech stack input with autocomplete suggestions

---

## Edge Cases

- [ ] Project with null endDate shows "Present" in table and drawer
- [ ] Null endDate sorted as most recent (descending = first, ascending = last)
- [ ] Project with very long description wraps in drawer
- [ ] 100+ projects renders without performance issues
- [ ] Filtering with multiple filters combines correctly (AND logic)
- [ ] Opening drawer while another is open replaces it cleanly
- [ ] Hours range filter with min > max shows no results

---

## Accessibility Checks

- [ ] Table is properly structured with th/td elements
- [ ] Sort direction announced to screen readers
- [ ] Drawer has focus trap when open
- [ ] Modal has focus trap and Escape key closes it
- [ ] Form fields have associated labels
- [ ] Filter popovers close on outside click

---

## Sample Test Data

```typescript
const mockProject = {
  id: "proj-001",
  name: "E-Commerce Platform",
  clientName: "ShopCo",
  projectType: "web_app" as const,
  description: "Full-stack e-commerce platform with payment processing",
  techStack: ["React", "Node.js", "PostgreSQL", "Stripe"],
  estimatedHours: 800,
  actualHours: 920,
  accuracyRatio: 0.87,
  teamSize: 4,
  roleMix: { "Frontend": 2, "Backend": 1, "DevOps": 1 },
  features: [
    { id: "pf1", name: "Product Catalog" },
    { id: "pf2", name: "Shopping Cart" },
    { id: "pf3", name: "Checkout & Payments" },
  ],
  challenges: "Stripe integration took longer than expected due to PCI compliance requirements",
  lessonsLearned: "Always add 30% buffer for third-party payment integrations",
  tags: ["e-commerce", "payments", "full-stack"],
  startDate: "2024-03-01",
  endDate: "2024-09-15",
  createdAt: "2024-03-01",
};

const mockOngoingProject = {
  ...mockProject,
  id: "proj-002",
  name: "Ongoing Platform",
  endDate: null,
};

const mockEmptyProjects: HistoricalProject[] = [];
```
