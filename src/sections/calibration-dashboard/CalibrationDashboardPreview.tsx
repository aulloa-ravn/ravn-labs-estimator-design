import data from '@/../product/sections/calibration-dashboard/data.json'
import { CalibrationDashboard } from './components/CalibrationDashboard'
import type {
  CalibrationSummary,
  AICalibrationData,
  HumanCalibrationData,
  OrgInsights,
  AILearning,
  PendingActual,
  CalibrationEntry,
} from '@/../product/sections/calibration-dashboard/types'

export default function CalibrationDashboardPreview() {
  return (
    <CalibrationDashboard
      summary={data.summary as CalibrationSummary}
      aiCalibration={data.aiCalibration as AICalibrationData}
      humanCalibration={data.humanCalibration as HumanCalibrationData}
      orgInsights={data.orgInsights as OrgInsights}
      aiLearnings={data.aiLearnings as AILearning[]}
      pendingActuals={data.pendingActuals as PendingActual[]}
      recentCalibrations={data.recentCalibrations as CalibrationEntry[]}
      onEnterActuals={(id, actuals) => console.log('Enter actuals:', id, actuals)}
      onTabChange={(tab) => console.log('Tab change:', tab)}
      onDateRangeChange={(range) => console.log('Date range:', range)}
      onExport={() => console.log('Export')}
    />
  )
}
