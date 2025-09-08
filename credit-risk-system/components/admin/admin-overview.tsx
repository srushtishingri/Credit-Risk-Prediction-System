"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Shield, Database, Activity, AlertTriangle, CheckCircle } from "lucide-react"

// Mock admin data
const adminData = {
  totalUsers: 24,
  activeUsers: 18,
  systemStatus: "operational",
  lastBackup: "2024-01-15T02:00:00Z",
  securityAlerts: 2,
  systemLoad: 67,
  databaseSize: "2.4 GB",
  apiCalls: 15420,
}

export function AdminOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Users</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{adminData.totalUsers}</div>
          <p className="text-xs text-muted-foreground">{adminData.activeUsers} active users</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">System Status</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium capitalize">{adminData.systemStatus}</span>
          </div>
          <p className="text-xs text-muted-foreground">Load: {adminData.systemLoad}%</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Security</CardTitle>
          <Shield className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            {adminData.securityAlerts > 0 ? (
              <>
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium">{adminData.securityAlerts} Alerts</span>
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">Secure</span>
              </>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Last backup: {new Date(adminData.lastBackup).toLocaleDateString()}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Database</CardTitle>
          <Database className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{adminData.databaseSize}</div>
          <p className="text-xs text-muted-foreground">{adminData.apiCalls.toLocaleString()} API calls today</p>
        </CardContent>
      </Card>
    </div>
  )
}
