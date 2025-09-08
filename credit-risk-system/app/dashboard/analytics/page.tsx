import { AdvancedAnalytics } from "@/components/analytics/advanced-analytics"
import { DataExport } from "@/components/analytics/data-export"
import { PredictiveInsights } from "@/components/analytics/predictive-insights"
import { HistoricalTrends } from "@/components/analytics/historical-trends"
import { RealTimeMonitoring } from "@/components/analytics/real-time-monitoring"

export default function AnalyticsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Advanced Data Analytics</h2>
        <DataExport />
      </div>

      <div className="space-y-6">
        <RealTimeMonitoring />
        <AdvancedAnalytics />
        <div className="grid gap-4 md:grid-cols-2">
          <HistoricalTrends />
          <PredictiveInsights />
        </div>
      </div>
    </div>
  )
}
