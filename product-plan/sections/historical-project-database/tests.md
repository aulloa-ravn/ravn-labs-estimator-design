# Test Specs: Historical Project Database

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The Historical Project Database provides a searchable archive of past projects. Key areas: sortable table, search and filtering, slide-out drawer for details, and add/edit modal form.

---

## User Flow Tests

### Flow 1: Browse and Search Projects

**Scenario:** User searches for projects by keyword

**Steps:**
1. User navigates to Projects section
2. User sees table with all projects
3. User types "React" in the search input

**Expected Results:**
- [ ] Table renders with columns: Name, Client, Tech Stack, Est. Hours, Actual Hours, Accuracy %, Date
- [ ] Search filters projects in real-time
- [ ] onSearch callback fires with "React"

### Flow 2: View Project Details

**Steps:**
1. User clicks on a project row "E-Commerce Platform"
2. Slide-out drawer opens from the right

**Expected Results:**
- [ ] Drawer slides in from the right
- [ ] Shows: overview (name, client, description), metrics (est vs actual, accuracy, team size)
- [ ] Tech stack as tag chips
- [ ] Features built as list
- [ ] Challenges and lessons learned text
- [ ] Tags displayed
- [ ] "Edit" button visible in drawer

### Flow 3: Add New Project

**Steps:**
1. User clicks "Add Project" button
2. Modal form opens
3. User fills in: project name, client, description, tech stack, hours, team, features, lessons, tags
4. User clicks "Save"

**Expected Results:**
- [ ] Modal form opens with all fields empty
- [ ] Required fields validated (at minimum: project name)
- [ ] Tech stack input supports adding multiple tags
- [ ] Features input supports adding multiple entries
- [ ] onAddProject callback fires with form data
- [ ] Modal closes after save

#### Failure Path: Incomplete Form

**Steps:**
1. User opens Add Project modal
2. User leaves project name empty
3. User clicks "Save"

**Expected Results:**
- [ ] Validation error on project name field
- [ ] Form not submitted

### Flow 4: Sort Table

**Steps:**
1. User clicks "Accuracy %" column header
2. Table sorts by accuracy descending
3. User clicks again for ascending

**Expected Results:**
- [ ] Column header shows sort indicator
- [ ] Rows reorder correctly
- [ ] onSort callback fires with column and direction

---

## Empty State Tests

### No Projects

**Setup:** projects array is empty `[]`

**Expected Results:**
- [ ] Empty state message: encourages adding first project
- [ ] "Add Project" CTA button visible
- [ ] Clicking CTA opens the add project modal

### No Search Results

**Setup:** Search query returns no matches

**Expected Results:**
- [ ] Message: "No projects match your search"
- [ ] Clear filters option available

---

## Component Interaction Tests

### ProjectTable
- [ ] Accuracy color coding: green ≤10%, amber 10-25%, red >25%
- [ ] Tech stack chips displayed in table rows
- [ ] Sortable column headers have click handlers
- [ ] Row click opens drawer (doesn't navigate away)

### FilterBar
- [ ] Search input with debounced filtering
- [ ] Tag filter multi-select
- [ ] Tech stack filter
- [ ] "Clear All Filters" button resets everything

### ProjectDrawer
- [ ] Closes when clicking outside or X button
- [ ] Edit button opens modal pre-filled with project data

---

## Edge Cases

- [ ] Project with 0 actual hours (not yet completed) — accuracy shows "N/A" or similar
- [ ] Project with very long description wraps in drawer
- [ ] 100+ projects renders without performance issues
- [ ] Filtering with multiple filters combines correctly (AND logic)
- [ ] Opening drawer while another is open replaces it cleanly

---

## Accessibility Checks

- [ ] Table is properly structured with th/td elements
- [ ] Sort direction announced to screen readers
- [ ] Drawer has focus trap when open
- [ ] Modal has focus trap and Escape key closes it
- [ ] Form fields have associated labels

---

## Sample Test Data

```typescript
const mockProject = {
  id: "proj-001",
  name: "E-Commerce Platform",
  clientName: "ShopCo",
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
  completedAt: "2024-09-15",
  createdAt: "2024-03-01",
};

const mockEmptyProjects: HistoricalProject[] = [];
```
