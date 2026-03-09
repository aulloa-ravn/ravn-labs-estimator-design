import data from '@/../product/sections/prd-ingestion/data.json'
import { PrdIngestion } from './components/PrdIngestion'

const samplePrdContent = `# Mobile Banking App Redesign — PRD v2

## Executive Summary
FinTech Co is undertaking a complete redesign of its mobile banking application. The current native iOS and Android apps, built in 2019, have accumulated significant technical debt and suffer from poor user ratings (2.8 stars average). This project will deliver a modern, cross-platform mobile banking experience using React Native.

## Background & Context
FinTech Co serves 2.3 million active mobile banking customers across the United States. The mobile app is the primary touchpoint for 68% of customers, yet it consistently ranks below competitor apps in satisfaction surveys. Key complaints include: slow transaction processing, outdated UI, limited self-service capabilities, and frequent crashes on newer devices.

Customer churn has increased 15% year-over-year, with exit surveys citing "poor mobile experience" as the #2 reason (after pricing). Competitors like NeoBank and DigitalFirst have launched modern apps with real-time features, instant transfers, and investment capabilities that are setting new customer expectations.

## Target Users
- Basic checking/savings account holders (60% of user base)
- Premium banking clients with investment accounts (25%)
- Business banking users with dual personal/business accounts (15%)

## Core Requirements

### Authentication & Security
The app must support biometric authentication (Face ID, Touch ID) alongside traditional email/password login. Multi-factor authentication is required for high-value transactions (transfers over $5,000, wire transfers, password changes). All sessions must comply with SOC 2 Type II requirements.

### Account Management
Users need a unified dashboard showing all linked accounts — checking, savings, credit cards, and investment portfolios. Real-time balance updates are essential. The dashboard should surface spending insights and recent activity.

### Transfers & Payments
Support for internal transfers, ACH, wire transfers, and Zelle P2P payments. Bill pay integration with the existing provider API. Recurring transfer scheduling with limit management.

### Mobile Deposit
Camera-based check deposit with OCR validation. Must comply with FFIEC remote deposit capture regulations. Deposit limits and hold policies must be configurable.

### Investment Portfolio
Read-only portfolio view with holdings, performance charts, and allocation breakdown. No trading capability in initial release.

### Notifications
Comprehensive push notification system with granular user controls. Transaction alerts, security alerts, payment reminders, and low balance warnings.

### Search & History
Full-text search across transaction history with date, amount, type, and category filters.

### Card Management
Self-service card controls: freeze/unfreeze, spending limits, lost/stolen reporting, travel notifications, PIN management, and virtual card issuance.

## Technical Constraints
- React Native with Expo for cross-platform development
- Integration with existing core banking REST API (documented)
- Plaid integration for external account linking
- Zelle via Early Warning Services API
- SOC 2 Type II compliance
- FFIEC mobile banking guidance compliance
- Certificate pinning for all API communications`

export default function PrdIngestionPreview() {
  return (
    <PrdIngestion
      estimationRequest={data.estimationRequest}
      extractedFeatures={data.extractedFeatures}
      technicalConstraints={data.technicalConstraints}
      ambiguities={data.ambiguities}
      implicitRequirements={data.implicitRequirements}
      prdContent={samplePrdContent}
      onFileUpload={(file) => console.log('Upload file:', file.name)}
      onTextPaste={(text, title, client) => console.log('Paste text:', { title, client, length: text.length })}
      onFeatureUpdate={(id, updates) => console.log('Update feature:', id, updates)}
      onFeatureAdd={(name, desc) => console.log('Add feature:', name, desc)}
      onFeatureRemove={(id) => console.log('Remove feature:', id)}
      onFeatureReorder={(ids) => console.log('Reorder features:', ids)}
      onAmbiguityAnswer={(id, answer) => console.log('Answer ambiguity:', id, answer)}
      onAmbiguityDismiss={(id) => console.log('Dismiss ambiguity:', id)}
      onImplicitRequirementAccept={(id) => console.log('Accept implicit:', id)}
      onImplicitRequirementDismiss={(id) => console.log('Dismiss implicit:', id)}
      onGenerateEstimate={() => console.log('Generate estimate!')}
    />
  )
}
