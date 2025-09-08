"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"

const historicalData = [
  { period: "Q1 2023", avgScore: 645, volume: 1200, defaultRate: 2.8 },
  { period: "Q2 2023", avgScore: 652, volume: 1350, defaultRate: 2.5 },
  { period: "Q3 2023", avgScore: 661, volume: 1480, defaultRate: 2.2 },
  { period: "Q4 2023", avgScore: 658, volume: 1620, defaultRate: 2.4 },
  { period: "Q1 2024", avgScore: 665, volume: 1750, defaultRate: 2.1 },
  { period: "Q2 2024", avgScore: 672, volume: 1890, defaultRate: 1.9 },
]

export function HistoricalTrends() {
  const latestData = historicalData[historicalData.length - 1]
  const previousData = historicalData[historicalData.length - 2]

  const scoreChange = latestData.avgScore - previousData.avgScore
  const volumeChange = ((latestData.volume - previousData.volume) / previousData.volume) * 100
  const defaultChange = latestData.defaultRate - previousData.defaultRate

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Performance Trends</CardTitle>
        <CardDescription>Quarterly trends in risk assessment performance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ChartContainer
          config={{
            avgScore: { label: "Average Score", color: "hsl(var(--chart-1))" },
            volume: { label: "Volume", color: "hsl(var(--chart-2))" },
            defaultRate: { label: "Default Rate", color: "hsl(var(--chart-3))" },
          }}
          className="h-[250px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={historicalData}>
              <XAxis dataKey="period" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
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

        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg font-semibold">
                {scoreChange > 0 ? "+" : ""}
                {scoreChange}
              </span>
              {scoreChange > 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">Score Change</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg font-semibold">+{volumeChange.toFixed(1)}%</span>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <span className="text-xs text-muted-foreground">Volume Growth</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg font-semibold">
                {defaultChange > 0 ? "+" : ""}
                {defaultChange}%
              </span>
              {defaultChange < 0 ? (
                <TrendingDown className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingUp className="h-4 w-4 text-red-500" />
              )}
            </div>
            <span className="text-xs text-muted-foreground">Default Change</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
