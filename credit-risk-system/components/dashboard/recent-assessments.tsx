"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for recent assessments
const recentAssessments = [
  {
    id: "RA-001",
    borrower: "John Smith",
    riskScore: 742,
    riskLevel: "LOW",
    loanAmount: 250000,
    status: "APPROVED",
    timestamp: "2024-01-15T10:30:00Z",
  },
  {
    id: "RA-002",
    borrower: "Sarah Johnson",
    riskScore: 658,
    riskLevel: "MEDIUM",
    loanAmount: 180000,
    status: "CONDITIONAL",
    timestamp: "2024-01-15T09:45:00Z",
  },
  {
    id: "RA-003",
    borrower: "Michael Brown",
    riskScore: 589,
    riskLevel: "HIGH",
    loanAmount: 320000,
    status: "REVIEW",
    timestamp: "2024-01-15T09:15:00Z",
  },
  {
    id: "RA-004",
    borrower: "Emily Davis",
    riskScore: 721,
    riskLevel: "LOW",
    loanAmount: 195000,
    status: "APPROVED",
    timestamp: "2024-01-15T08:30:00Z",
  },
  {
    id: "RA-005",
    borrower: "David Wilson",
    riskScore: 534,
    riskLevel: "HIGH",
    loanAmount: 275000,
    status: "DECLINE",
    timestamp: "2024-01-15T08:00:00Z",
  },
]

const getRiskLevelColor = (level: string) => {
  switch (level) {
    case "LOW":
      return "bg-green-100 text-green-800"
    case "MEDIUM":
      return "bg-yellow-100 text-yellow-800"
    case "HIGH":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "APPROVED":
      return "bg-green-100 text-green-800"
    case "CONDITIONAL":
      return "bg-blue-100 text-blue-800"
    case "REVIEW":
      return "bg-yellow-100 text-yellow-800"
    case "DECLINE":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function RecentAssessments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Assessments</CardTitle>
        <CardDescription>Latest risk assessments and their outcomes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentAssessments.map((assessment) => (
            <div key={assessment.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{assessment.borrower}</span>
                  <Badge variant="secondary" className={getRiskLevelColor(assessment.riskLevel)}>
                    {assessment.riskLevel}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Score: {assessment.riskScore}</span>
                  <span>${assessment.loanAmount.toLocaleString()}</span>
                  <span>{new Date(assessment.timestamp).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={getStatusColor(assessment.status)}>
                  {assessment.status}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>Export Report</DropdownMenuItem>
                    <DropdownMenuItem>Update Status</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <Button variant="outline" className="w-full bg-transparent">
            View All Assessments
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
