# Historical Project Database Specification

## Overview
The Historical Project Database is a searchable archive of past Ravn projects with estimated-vs-actual hours, tech stack, team composition, lessons learned, and searchable tags. Users can browse, filter, search, and view project details in a slide-out drawer, as well as add new projects or edit existing ones via a modal form. This data powers comparable project recommendations in the AI Estimation Engine.

## User Flows
- User navigates to the Projects section from the sidebar and sees a sortable table of all historical projects
- User can search projects by name, client, or keyword, and filter by tags, tech stack, accuracy range, or complexity/size (by estimated hours range)
- User clicks a project row to open a slide-out drawer showing full project details: description, tech stack, team composition, estimated vs actual hours with accuracy ratio, features built, challenges, lessons learned, and tags
- User clicks "Add Project" to open a modal form for entering a new historical project with all fields
- User clicks "Edit" on a project (from the drawer) to open the modal form pre-filled with existing data
- User can sort the table by columns: project name, client, estimated hours, actual hours, accuracy ratio, completion date
- User can clear all filters to reset the view

## UI Requirements
- Table list view with columns: Project Name, Client, Type (e.g., Web app, Mobile app, API, Data pipeline), Tech Stack (tag chips), Est. Hours, Actual Hours, Accuracy %, Completed Date
- Filter bar above the table with search input, tag filter (multi-select), tech stack filter, accuracy range slider, and complexity/size filter (estimated hours range)
- Sortable column headers with sort direction indicators
- Slide-out drawer from the right when clicking a project row, showing all project detail sections
- Drawer sections: Overview (name, client, description, dates), Metrics (estimated vs actual hours, accuracy ratio, team size), Tech Stack (tag chips), Features Built (list with names), Challenges & Lessons (text blocks), Tags (searchable tag chips)
- Modal form for add/edit with fields: project name, client name, description, tech stack (tag input), estimated hours, actual hours, team size, role mix, features built (repeatable name fields), challenges, lessons learned, tags (tag input), completion date
- Empty state when no projects exist yet: message encouraging users to add their first project
- Accuracy ratio color coding: green for within 10% of estimate, amber for 10-25% off, red for 25%+ off
- Responsive: table collapses to card list on mobile, drawer becomes full-screen overlay on mobile

## Configuration
- shell: true
