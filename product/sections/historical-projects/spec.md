# Historical Projects Specification

## Overview
A searchable, filterable database of past Ravn projects that serves as the institutional memory for estimation. Users can browse, search, and inspect completed projects to find comparables, review estimation accuracy, and capture lessons learned. Projects can be added and edited manually, and each project's detail includes the full breakdown plus links back to its original estimate and review.

## User Flows
- Browse the project table with sortable columns: project name, client, date completed, estimated hours, actual hours, accuracy %, tech stack tags, team size, and a one-line key takeaway
- Search projects by name, client, or description using text search
- Filter projects by date range, tech stack, project type/category, accuracy range, team size range, and hours range
- Click a project row to open a side panel showing full project detail
- In the side panel, view: project overview, estimated vs actual hours per feature, team composition, tech stack details, timeline, key lessons learned, and a link to the original estimate document and review notes
- Add a new historical project via a form (project name, client, description, tech stack, team, features with estimated/actual hours, lessons learned)
- Edit an existing project's information from the side panel

## UI Requirements
- Searchable data table as the primary view with sortable columns
- Filter bar above the table with dropdowns/inputs for advanced filtering (date range, tech stack, project type, accuracy range, team size, hours range)
- Text search input integrated into the filter bar
- Side panel (slide-over from right) for project detail, keeping the table visible behind
- Accuracy displayed as a percentage with color coding: green (within 10%), amber (10-25% off), red (>25% off)
- Tech stack shown as pill/tag badges in the table rows
- One-line takeaway shown as muted text below the project name in each row
- "Add Project" button in the table header area
- Edit button within the side panel detail view
- Summary stats row at the top: total projects, average accuracy, most common tech stack

## Configuration
- shell: true
