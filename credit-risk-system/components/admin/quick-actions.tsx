"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, Settings, Users, FileText, AlertTriangle } from "lucide-react"

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common administrative tasks and shortcuts</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Download className="mr-2 h-4 w-4" />
          Export System Report
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh Cache
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Users className="mr-2 h-4 w-4" />
          Manage Users
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <FileText className="mr-2 h-4 w-4" />
          View Audit Logs
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Settings className="mr-2 h-4 w-4" />
          System Settings
        </Button>
        <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 bg-transparent">
          <AlertTriangle className="mr-2 h-4 w-4" />
          Emergency Shutdown
        </Button>
      </CardContent>
    </Card>
  )
}
