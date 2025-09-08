"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts"

// Mock data for charts
const riskDistributionData = [
  { range: "300-400", count: 45, color: "#ef4444" },
  { range: "400-500", count: 123, color: "#f97316" },
  { range: "500-600", count: 234, color: "#eab308" },
  { range: "600-700", count: 456, color: "#22c55e" },
  { range: "700-800", count: 289, color: "#10b981" },
  { range: "800-850", count: 100, color: "#059669" },
]

const monthlyTrendsData = [
  { month: "Jan", assessments: 98, avgScore: 645 },
  { month: "Feb", assessments: 112, avgScore: 652 },
  { month: "Mar", assessments: 134, avgScore: 661 },
  { month: "Apr", assessments: 145, avgScore: 658 },
  { month: "May", assessments: 156, avgScore: 665 },
  { month: "Jun", assessments: 167, avgScore: 672 },
]

const loanPurposeData = [
  { purpose: "Home Purchase", value: 35, color: "#3b82f6" },
  { purpose: "Debt Consolidation", value: 25, color: "#8b5cf6" },
  { purpose: "Home Improvement", value: 20, color: "#10b981" },
  { purpose: "Business", value: 12, color: "#f59e0b" },
  { purpose: "Education", value: 5, color: "#ef4444" },
  { purpose: "Other", value: 3, color: "#6b7280" },
]

export function RiskAnalytics() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Risk Score Distribution</CardTitle>
          <CardDescription>Distribution of risk scores across all assessments</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              count: {
                label: "Applications",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskDistributionData}>
                <XAxis dataKey="range" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
            <CardDescription>Assessment volume and average risk scores over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                assessments: {
                  label: "Assessments",
                  color: "hsl(var(--chart-1))",
                },
                avgScore: {
                  label: "Avg Score",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[200px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrendsData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="assessments"
                    stroke="var(--color-assessments)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-assessments)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="avgScore"
                    stroke="var(--color-avgScore)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-avgScore)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Loan Purpose Breakdown</CardTitle>
            <CardDescription>Distribution of loan applications by purpose</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Percentage",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[200px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={loanPurposeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {loanPurposeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {loanPurposeData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-muted-foreground">
                    {item.purpose}: {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
