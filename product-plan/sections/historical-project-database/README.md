# Historical Project Database

## Overview

The Historical Project Database is a searchable archive of past Ravn projects with estimated-vs-actual hours, tech stack, team composition, lessons learned, and searchable tags. Users can browse, filter, search, and view project details in a slide-out drawer, as well as add new projects or edit existing ones via a modal form. This data powers comparable project recommendations in the AI Estimation Engine.

## User Flows

- Browse sortable table of all historical projects
- Search by name, client, or keyword
- Filter by tags, tech stack, accuracy range, and complexity/size (estimated hours range)
- Click row to open slide-out drawer with full details (overview, dates, project type, metrics, tech stack, features, challenges, lessons, tags)
- Add new project via modal form
- Edit existing project from the drawer
- Sort by project name, client, estimated hours, actual hours, accuracy, or end date

## Design Decisions

- Table view provides quick scanning of many projects
- Slide-out drawer keeps context while viewing details
- Modal form for add/edit avoids navigation away from the table
- Accuracy color coding (green/amber/red) provides instant quality signal
- Tag-based filtering supports the varied ways projects are categorized
- Sortable columns support different analysis needs
- Null endDate sorted as "Present" (most recent) for intuitive ordering

## Data Shapes

**Entities:** HistoricalProject, ProjectFeature, ProjectType, ProjectFilters, SortState

**Key fields:**

- `projectType` — Union type: "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other"
- `startDate` — Project start date (string)
- `endDate` — Project end date (string | null); null means ongoing ("Present")
- `hoursRange` — Filter by estimated hours range (replaces dateRange in ProjectFilters)

**From global entities:** HistoricalProject maps to the data-shape entity of the same name

## Visual Reference

Screenshots:

- `historical-project-database.png` — Main table view
- `historical-project-database-drawer.png` — Slide-out drawer with project details
- `historical-project-database-form.png` — Add/edit project modal form

## Components Provided

- `HistoricalProjectDatabase` — Main page orchestrating table, drawer, and modal
- `FilterBar` — Search input and filter controls (tags, tech stack, accuracy range, hours/size range)
- `ProjectTable` — Sortable table with Type column, accuracy color indicators, and "End Date" column (shows "Present" for null)
- `ProjectDrawer` — Slide-out detail panel with all project sections
- `ProjectFormModal` — Add/edit form with all project fields

## Callback Props

| Callback         | Triggered When                  |
| ---------------- | ------------------------------- |
| `onSearch`       | User types in search input      |
| `onFilter`       | User changes any filter         |
| `onViewProject`  | User clicks a project row       |
| `onAddProject`   | User submits add project form   |
| `onEditProject`  | User submits edit project form  |
| `onSort`         | User clicks a sortable column   |
| `onClearFilters` | User clicks "Clear All Filters" |
