"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, Target, AlertTriangle } from "lucide-react"

const predictions = [
  {
    metric: "Default Rate Forecast",
    current: 1.9,
    predicted: 2.1,
    confidence: 87,
    trend: "increasing",
    impact: "low",
  },
  {
    metric: "Application Volume",
    current: 1890,
    predicted: 2150,
    confidence: 92,
    trend: "increasing",
    impact: "high",
  },
  {
    metric: "Average Risk Score",
    current: 672,
    predicted: 678,
    confidence: 84,
    trend: "increasing",
    impact: "medium",
  },
  {
    metric: "Approval Rate",
    current: 68.3,
    predicted: 71.2,
    confidence: 79,
    trend: "increasing",
    impact: "medium",
  },
]

const riskFactors = [
  { factor: "Economic Indicators", impact: 85, description: "GDP growth and unemployment rates" },
  { factor: "Seasonal Patterns", impact: 72, description: "Historical seasonal variations" },
  { factor: "Market Conditions", impact: 68, description: "Interest rates and lending environment" },
  { factor: "Regulatory Changes", impact: 45, description: "Upcoming compliance requirements" },
]

export function PredictiveInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Predictive Insights
        </CardTitle>
        <CardDescription>AI-powered forecasts and risk factor analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Next Quarter Predictions</h4>
          {predictions.map((prediction, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{prediction.metric}</span>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      prediction.impact === "high"
                        ? "destructive"
                        : prediction.impact === "medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {prediction.impact} impact
                  </Badge>
                  <span className="text-sm font-semibold">
                    {typeof prediction.predicted === "number" && prediction.predicted > 100
                      ? prediction.predicted.toLocaleString()
                      : prediction.predicted}
                    {prediction.metric.includes("Rate") ? "%" : ""}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={prediction.confidence} className="flex-1 h-2" />
                <span className="text-xs text-muted-foreground">{prediction.confidence}% confidence</span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 pt-4 border-t">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Target className="h-4 w-4" />
            Key Risk Factors
          </h4>
          {riskFactors.map((factor, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{factor.factor}</span>
                <span className="text-sm font-semibold">{factor.impact}%</span>
              </div>
              <Progress value={factor.impact} className="h-2" />
              <p className="text-xs text-muted-foreground">{factor.description}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t">
          <div className="flex items-center gap-2 text-sm">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <span className="font-medium">Recommendation:</span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Monitor economic indicators closely as they show the highest predictive impact on default rates. Consider
            adjusting risk thresholds if GDP growth continues to slow.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
