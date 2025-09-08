"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Activity, Zap, Clock } from "lucide-react"

const realTimeMetrics = {
  activeAssessments: 23,
  queuedRequests: 7,
  avgProcessingTime: 1.2,
  systemLoad: 67,
  apiCalls: 1247,
  errorRate: 0.3,
}

export function RealTimeMonitoring() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Real-Time System Monitoring
        </CardTitle>
        <CardDescription>Live system performance and processing metrics</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{realTimeMetrics.activeAssessments}</div>
            <div className="text-xs text-muted-foreground">Active Assessments</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{realTimeMetrics.queuedRequests}</div>
            <div className="text-xs text-muted-foreground">Queued Requests</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{realTimeMetrics.avgProcessingTime}s</div>
            <div className="text-xs text-muted-foreground">Avg Processing</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{realTimeMetrics.apiCalls}</div>
            <div className="text-xs text-muted-foreground">API Calls Today</div>
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium flex items-center gap-2">
              <Zap className="h-4 w-4" />
              System Load
            </span>
            <span className="text-sm font-bold">{realTimeMetrics.systemLoad}%</span>
          </div>
          <Progress value={realTimeMetrics.systemLoad} className="h-2" />

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Error Rate
            </span>
            <Badge variant={realTimeMetrics.errorRate < 1 ? "secondary" : "destructive"}>
              {realTimeMetrics.errorRate}%
            </Badge>
          </div>
          <Progress value={realTimeMetrics.errorRate * 10} className="h-2" />
        </div>
      </CardContent>
    </Card>
  )
}
