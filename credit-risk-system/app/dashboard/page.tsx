import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { RecentAssessments } from "@/components/dashboard/recent-assessments"
import { RiskAnalytics } from "@/components/dashboard/risk-analytics"
import { PerformanceMetrics } from "@/components/dashboard/performance-metrics"

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Risk Assessment Dashboard</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-4">
        <DashboardOverview />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
            <RiskAnalytics />
          </div>
          <div className="col-span-3">
            <RecentAssessments />
          </div>
        </div>
        <PerformanceMetrics />
      </div>
    </div>
  )
}
