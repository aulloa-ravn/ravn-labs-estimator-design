# Historical Project Database

## Overview

The Historical Project Database is a searchable archive of past Ravn projects with estimated-vs-actual hours, tech stack, team composition, lessons learned, and searchable tags. Users can browse, filter, search, and view project details in a slide-out drawer, as well as add new projects or edit existing ones via a modal form. This data powers comparable project recommendations in the AI Estimation Engine.

## User Flows

- Browse sortable table of all historical projects
- Search by name, client, or keyword
- Filter by tags, tech stack, date range, accuracy range
- Click row to open slide-out drawer with full details
- Add new project via modal form
- Edit existing project from the drawer

## Design Decisions

- Table view provides quick scanning of many projects
- Slide-out drawer keeps context while viewing details
- Modal form for add/edit avoids navigation away from the table
- Accuracy color coding (green/amber/red) provides instant quality signal
- Tag-based filtering supports the varied ways projects are categorized
- Sortable columns support different analysis needs

## Data Shapes

**Entities:** HistoricalProject, ProjectFeature, ProjectFilters, SortState

**From global entities:** HistoricalProject maps to the data-shape entity of the same name

## Visual Reference

See `screenshot.png` files in `product/sections/historical-project-database/` for the target UI design.

## Components Provided

- `HistoricalProjectDatabase` — Main page orchestrating table, drawer, and modal
- `FilterBar` — Search input and filter controls (tags, tech stack, date range, accuracy)
- `ProjectTable` — Sortable table with accuracy color indicators
- `ProjectDrawer` — Slide-out detail panel with all project sections
- `ProjectFormModal` — Add/edit form with all project fields

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSearch` | User types in search input |
| `onFilter` | User changes any filter |
| `onViewProject` | User clicks a project row |
| `onAddProject` | User submits add project form |
| `onEditProject` | User submits edit project form |
| `onSort` | User clicks a sortable column |
| `onClearFilters` | User clicks "Clear All Filters" |
