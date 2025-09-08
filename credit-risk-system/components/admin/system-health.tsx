"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Activity, Server, Database, Wifi } from "lucide-react"

const systemMetrics = {
  cpuUsage: 67,
  memoryUsage: 45,
  diskUsage: 23,
  networkLatency: 12,
  databaseConnections: 85,
  apiResponseTime: 145,
  uptime: "99.9%",
  lastRestart: "2024-01-10T02:00:00Z",
}

export function SystemHealth() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          System Health
        </CardTitle>
        <CardDescription>Real-time system performance and health metrics</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium flex items-center gap-2">
                <Server className="h-4 w-4" />
                CPU Usage
              </span>
              <span className="text-sm font-bold">{systemMetrics.cpuUsage}%</span>
            </div>
            <Progress value={systemMetrics.cpuUsage} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium flex items-center gap-2">
                <Server className="h-4 w-4" />
                Memory Usage
              </span>
              <span className="text-sm font-bold">{systemMetrics.memoryUsage}%</span>
            </div>
            <Progress value={systemMetrics.memoryUsage} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium flex items-center gap-2">
                <Database className="h-4 w-4" />
                Disk Usage
              </span>
              <span className="text-sm font-bold">{systemMetrics.diskUsage}%</span>
            </div>
            <Progress value={systemMetrics.diskUsage} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium flex items-center gap-2">
                <Wifi className="h-4 w-4" />
                Network Latency
              </span>
              <span className="text-sm font-bold">{systemMetrics.networkLatency}ms</span>
            </div>
            <Progress value={((100 - systemMetrics.networkLatency) / 100) * 100} className="h-2" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold">{systemMetrics.uptime}</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{systemMetrics.apiResponseTime}ms</div>
            <div className="text-sm text-muted-foreground">API Response</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{systemMetrics.databaseConnections}</div>
            <div className="text-sm text-muted-foreground">DB Connections</div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <span className="text-sm text-muted-foreground">
            Last restart: {new Date(systemMetrics.lastRestart).toLocaleString()}
          </span>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Healthy
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
