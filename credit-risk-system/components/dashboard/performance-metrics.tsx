"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"

// Mock performance data
const performanceMetrics = {
  modelAccuracy: 94.2,
  processingTime: 1.8,
  falsePositiveRate: 3.1,
  falseNegativeRate: 2.7,
  systemUptime: 99.9,
  dailyCapacity: 85,
  riskCoverage: 98.5,
  complianceScore: 96.8,
}

const targets = {
  modelAccuracy: 95,
  processingTime: 2.0,
  falsePositiveRate: 5.0,
  falseNegativeRate: 5.0,
  systemUptime: 99.5,
  dailyCapacity: 100,
  riskCoverage: 95,
  complianceScore: 95,
}

export function PerformanceMetrics() {
  const getPerformanceStatus = (current: number, target: number, isLowerBetter = false) => {
    const ratio = isLowerBetter ? target / current : current / target
    if (ratio >= 1) return { status: "excellent", color: "text-green-600", icon: CheckCircle2 }
    if (ratio >= 0.9) return { status: "good", color: "text-blue-600", icon: TrendingUp }
    if (ratio >= 0.8) return { status: "warning", color: "text-yellow-600", icon: AlertCircle }
    return { status: "critical", color: "text-red-600", icon: AlertCircle }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          System Performance Metrics
        </CardTitle>
        <CardDescription>Key performance indicators and system health metrics</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Model Accuracy</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(performanceMetrics.modelAccuracy, targets.modelAccuracy)
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.modelAccuracy}%</span>
              </div>
            </div>
            <Progress value={performanceMetrics.modelAccuracy} className="h-2" />
            <span className="text-xs text-muted-foreground">Target: {targets.modelAccuracy}%</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Processing Time</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(performanceMetrics.processingTime, targets.processingTime, true)
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.processingTime}s</span>
              </div>
            </div>
            <Progress value={(targets.processingTime / performanceMetrics.processingTime) * 100} className="h-2" />
            <span className="text-xs text-muted-foreground">Target: ≤{targets.processingTime}s</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">System Uptime</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(performanceMetrics.systemUptime, targets.systemUptime)
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.systemUptime}%</span>
              </div>
            </div>
            <Progress value={performanceMetrics.systemUptime} className="h-2" />
            <span className="text-xs text-muted-foreground">Target: ≥{targets.systemUptime}%</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Daily Capacity</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(performanceMetrics.dailyCapacity, targets.dailyCapacity)
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.dailyCapacity}%</span>
              </div>
            </div>
            <Progress value={performanceMetrics.dailyCapacity} className="h-2" />
            <span className="text-xs text-muted-foreground">Current utilization</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">False Positive Rate</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(
                    performanceMetrics.falsePositiveRate,
                    targets.falsePositiveRate,
                    true,
                  )
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.falsePositiveRate}%</span>
              </div>
            </div>
            <Progress
              value={(targets.falsePositiveRate / performanceMetrics.falsePositiveRate) * 100}
              className="h-2"
            />
            <span className="text-xs text-muted-foreground">Target: ≤{targets.falsePositiveRate}%</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">False Negative Rate</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(
                    performanceMetrics.falseNegativeRate,
                    targets.falseNegativeRate,
                    true,
                  )
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.falseNegativeRate}%</span>
              </div>
            </div>
            <Progress
              value={(targets.falseNegativeRate / performanceMetrics.falseNegativeRate) * 100}
              className="h-2"
            />
            <span className="text-xs text-muted-foreground">Target: ≤{targets.falseNegativeRate}%</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Risk Coverage</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(performanceMetrics.riskCoverage, targets.riskCoverage)
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.riskCoverage}%</span>
              </div>
            </div>
            <Progress value={performanceMetrics.riskCoverage} className="h-2" />
            <span className="text-xs text-muted-foreground">Target: ≥{targets.riskCoverage}%</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Compliance Score</span>
              <div className="flex items-center gap-1">
                {(() => {
                  const status = getPerformanceStatus(performanceMetrics.complianceScore, targets.complianceScore)
                  const Icon = status.icon
                  return <Icon className={`h-4 w-4 ${status.color}`} />
                })()}
                <span className="text-sm font-bold">{performanceMetrics.complianceScore}%</span>
              </div>
            </div>
            <Progress value={performanceMetrics.complianceScore} className="h-2" />
            <span className="text-xs text-muted-foreground">Target: ≥{targets.complianceScore}%</span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h4 className="text-sm font-medium">Overall System Health</h4>
              <p className="text-xs text-muted-foreground">Based on all performance metrics and targets</p>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Excellent
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
