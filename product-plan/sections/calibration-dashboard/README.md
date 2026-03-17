# Calibration Dashboard

## Overview

The Calibration Dashboard tracks estimation accuracy across the AI, individual human estimators, and the organization as a whole. It surfaces common miss patterns, bias trends, and category benchmarks to improve future estimates. Users can enter actual hours after project completion, view calibration charts, explore organizational insights, and review AI learnings.

## User Flows

- View top-level KPI summary cards
- Switch between tabs: AI Calibration, Human Calibration, Org Insights, AI Learnings
- AI Calibration: accuracy over time, adjustment rates, common patterns
- Human Calibration: aggregate accuracy, bias distribution, category breakdown
- Org Insights: miss patterns with multipliers, risk materialization, benchmarks
- AI Learnings: read-only list of what the AI has learned
- Enter actual hours for completed estimates via modal
- Filter dashboard by date range

## Design Decisions

- KPI cards provide at-a-glance health metrics
- Tab navigation organizes four distinct calibration perspectives
- Human calibration shows aggregate data without individual rankings to avoid politics
- Miss patterns with multipliers are actionable (e.g., "React features take 1.3x")
- AI Learnings tab provides transparency into the feedback loop
- Enter Actuals modal with optional per-feature breakdown supports varying detail levels
- Charts use placeholder visualizations (implement with your preferred charting library)

## Data Shapes

**Entities:** CalibrationSummary, AccuracyDataPoint, AICalibrationData, HumanCalibrationData, OrgInsights, AILearning, PendingActual, CalibrationEntry, FeatureActual

## Visual Reference

See `screenshot.png` files in `product/sections/calibration-dashboard/` for the target UI design.

## Components Provided

- `CalibrationDashboard` — Main dashboard with KPI cards and tab container
- `KPICards` — Top-level summary metric cards with trend indicators
- `AICalibrationTab` — AI accuracy charts and adjustment patterns
- `HumanCalibrationTab` — Human estimator accuracy and bias visualization
- `OrgInsightsTab` — Organization-wide insights and category benchmarks
- `AILearningsTab` — Read-only AI learnings list
- `EnterActualsModal` — Modal for entering actual hours with optional per-feature breakdown

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onEnterActuals` | User submits actual hours |
| `onTabChange` | User switches tabs |
| `onDateRangeChange` | User changes date range filter |
| `onExport` | User clicks export |
