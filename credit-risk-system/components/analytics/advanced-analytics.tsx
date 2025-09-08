"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, ScatterChart, Scatter } from "recharts"
import { TrendingUp, AlertTriangle } from "lucide-react"

// Advanced analytics data
const riskCorrelationData = [
  { income: 30000, score: 580, age: 25, approved: false },
  { income: 45000, score: 620, age: 32, approved: false },
  { income: 65000, score: 680, age: 28, approved: true },
  { income: 85000, score: 720, age: 35, approved: true },
  { income: 120000, score: 780, age: 42, approved: true },
  { income: 95000, score: 650, age: 29, approved: true },
  { income: 55000, score: 590, age: 26, approved: false },
  { income: 75000, score: 710, age: 38, approved: true },
]

const cohortAnalysisData = [
  { month: "Jan", newCustomers: 145, returning: 89, defaultRate: 2.1 },
  { month: "Feb", newCustomers: 167, returning: 112, defaultRate: 1.8 },
  { month: "Mar", newCustomers: 189, returning: 134, defaultRate: 2.3 },
  { month: "Apr", newCustomers: 201, returning: 156, defaultRate: 1.9 },
  { month: "May", newCustomers: 223, returning: 178, defaultRate: 2.0 },
  { month: "Jun", newCustomers: 245, returning: 198, defaultRate: 1.7 },
]

const segmentPerformanceData = [
  { segment: "Prime", volume: 45, avgScore: 780, approvalRate: 95, defaultRate: 0.8 },
  { segment: "Near Prime", volume: 35, avgScore: 680, approvalRate: 78, defaultRate: 2.1 },
  { segment: "Subprime", volume: 20, avgScore: 580, approvalRate: 45, defaultRate: 5.2 },
]

export function AdvancedAnalytics() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="correlation" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="correlation">Risk Correlation</TabsTrigger>
          <TabsTrigger value="cohort">Cohort Analysis</TabsTrigger>
          <TabsTrigger value="segments">Segment Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="correlation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Income vs Risk Score Correlation</CardTitle>
              <CardDescription>Relationship between applicant income and credit risk scores</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  score: { label: "Risk Score", color: "hsl(var(--chart-1))" },
                  income: { label: "Income", color: "hsl(var(--chart-2))" },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart data={riskCorrelationData}>
                    <XAxis dataKey="income" name="Income" />
                    <YAxis dataKey="score" name="Risk Score" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Scatter dataKey="score" fill="var(--color-score)" fillOpacity={0.6} />
                  </ScatterChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Correlation: +0.78 (Strong Positive)</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">R² Value: 0.61</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cohort" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Customer Cohort Analysis</CardTitle>
              <CardDescription>New vs returning customer behavior and default rates</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  newCustomers: { label: "New Customers", color: "hsl(var(--chart-1))" },
                  returning: { label: "Returning", color: "hsl(var(--chart-2))" },
                  defaultRate: { label: "Default Rate", color: "hsl(var(--chart-3))" },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={cohortAnalysisData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="newCustomers"
                      stackId="1"
                      stroke="var(--color-newCustomers)"
                      fill="var(--color-newCustomers)"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="returning"
                      stackId="1"
                      stroke="var(--color-returning)"
                      fill="var(--color-returning)"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="segments" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {segmentPerformanceData.map((segment) => (
              <Card key={segment.segment}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{segment.segment}</CardTitle>
                  <Badge
                    variant={
                      segment.segment === "Prime"
                        ? "default"
                        : segment.segment === "Near Prime"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {segment.volume}% of Portfolio
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Avg Score</span>
                    <span className="font-semibold">{segment.avgScore}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Approval Rate</span>
                    <span className="font-semibold">{segment.approvalRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Default Rate</span>
                    <span className="font-semibold text-red-600">{segment.defaultRate}%</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
