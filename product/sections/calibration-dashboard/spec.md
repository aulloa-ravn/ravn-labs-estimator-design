# Calibration Dashboard Specification

## Overview
The Calibration Dashboard tracks estimation accuracy across the AI, individual human estimators, and the organization as a whole. It surfaces common miss patterns, bias trends, and category benchmarks to improve future estimates. Users can enter actual hours after project completion, view AI and human calibration charts, explore organizational insights, and review the AI learnings that feed back into future prompts.

## User Flows
- User navigates to the Calibration section from the sidebar and sees top-level KPI summary cards (total estimates, average accuracy, average adjustment rate, AI improvement trend)
- User switches between tabs: AI Calibration, Human Calibration, Org Insights, AI Learnings
- On the AI Calibration tab, user views charts showing AI accuracy over time, adjustment rate trends, and the most common adjustment patterns (what the AI consistently gets wrong)
- On the Human Calibration tab, user views aggregate human estimator accuracy without individual rankings — showing overall human accuracy, optimism/pessimism bias distribution, and accuracy by category (frontend, backend, integrations, etc.)
- On the Org Insights tab, user views Ravn-wide accuracy metrics, common miss patterns (e.g., "React features take 1.3x estimates"), risk factor accuracy (which risks actually materialized), and category benchmarks
- On the AI Learnings tab, user views a read-only list of active AI learnings with their category, confidence score, and source — showing what the AI has learned from past corrections
- User clicks "Enter Actuals" on a completed estimate (from a pending actuals list shown on the dashboard) to open a modal with total hours, optional per-feature breakdown, and variance notes
- User can filter dashboard data by date range to focus on specific time periods
- User can export dashboard data for deeper analysis

## UI Requirements
- Top-level KPI summary cards: Total Estimates, Average Accuracy %, Average Adjustment Rate, AI Trend (improving/stable/declining)
- Tab navigation below the KPI cards: AI Calibration, Human Calibration, Org Insights, AI Learnings
- AI Calibration tab: line chart for accuracy over time, bar chart for adjustment rate by category, list of top adjustment patterns with frequency
- Human Calibration tab: aggregate accuracy metric, bias distribution visualization (optimism vs pessimism split), accuracy breakdown by category (frontend, backend, integrations, testing, etc.)
- Org Insights tab: Ravn-wide accuracy card, common miss patterns list with multiplier (e.g., "1.3x"), risk materialization rate, category benchmark table
- AI Learnings tab: read-only card list showing each learning with category tag, confidence indicator, learning text, and source estimate count
- Pending actuals section: small list or banner showing estimates that need actuals entered, with "Enter Actuals" button
- Enter Actuals modal: total actual hours input, optional per-feature hour inputs (pre-populated with feature names from the estimate), variance notes textarea, save/cancel buttons
- Date range filter in the header area for scoping all dashboard data
- Export button for downloading dashboard data
- Responsive: charts stack vertically on mobile, tabs become a dropdown or horizontal scroll

## Configuration
- shell: true
