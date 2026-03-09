import data from '@/../product/sections/calibration-dashboard/data.json'
import { CalibrationDashboard } from './components/CalibrationDashboard'

export default function CalibrationDashboardPreview() {
  return (
    <CalibrationDashboard
      aiCalibration={data.aiCalibration}
      humanCalibration={data.humanCalibration}
      orgInsights={data.orgInsights}
      timeRangeOptions={data.timeRangeOptions}
      activeTimeRange={data.activeTimeRange as '3m' | '6m' | '1y' | 'all'}
      onTimeRangeChange={(range) => console.log('Time range changed:', range)}
      onTabChange={(tab) => console.log('Tab changed:', tab)}
      onExportReport={(tab) => console.log('Export report for:', tab)}
      onSelectEstimator={(id) => console.log('Select estimator:', id)}
    />
  )
}
