# Calibration Dashboard Specification

## Overview
A three-tab analytics dashboard that tracks estimation accuracy across AI, human, and organizational levels. Shows how close estimates are to actuals, identifies systematic biases and miss patterns, and provides exportable reports. Helps Ravn continuously improve estimation quality by surfacing data-driven insights.

## User Flows
- Land on the dashboard and see the AI Calibration tab by default
- Switch between three tabs: AI Calibration, Human Calibration, Organizational Insights
- Use preset time range buttons (3 months, 6 months, 1 year, All time) to filter all charts on the active tab
- AI Calibration tab: view accuracy trend over time, adjustment rate (how often humans adjust AI estimates and by how much), adjustment patterns (what the AI consistently gets wrong), and improvement trend (is the AI getting better)
- Human Calibration tab: view per-estimator accuracy over time, optimism/pessimism bias per estimator, and category strengths per estimator (e.g., "Sarah is most accurate on backend estimates")
- Organizational Insights tab: view Ravn-wide accuracy trend, common miss patterns (what we consistently get wrong), risk factor accuracy (which risks actually materialized), and category benchmarks (e.g., "React frontend features take us 1.3x estimates on average")
- Export calibration reports from any tab for stakeholder sharing

## UI Requirements
- Three-tab layout at the top of the content area (AI Calibration, Human Calibration, Org Insights)
- Preset time range buttons (3mo, 6mo, 1yr, All) in a button group, shared across tabs
- Export button in the header area for generating reports
- AI Calibration tab: line chart for accuracy trend, stat cards for adjustment rate and improvement, list/table of adjustment patterns with magnitude indicators
- Human Calibration tab: estimator selector or table of estimators, per-estimator accuracy chart, bias indicator (optimistic/pessimistic with magnitude), category strength tags per estimator
- Org Insights tab: large accuracy metric with trend, ranked list of common miss patterns with frequency, risk materialization rate chart or stat, category benchmark table with multiplier indicators
- Color-coded metrics: green for good/improving, amber for moderate, red for poor/declining
- Charts should use the indigo primary color palette with amber for secondary series

## Configuration
- shell: true
