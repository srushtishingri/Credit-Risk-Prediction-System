"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Save, AlertTriangle } from "lucide-react"

export function RiskThresholds() {
  const [thresholds, setThresholds] = useState({
    lowRisk: 750,
    mediumRisk: 650,
    highRisk: 550,
    autoApprove: 780,
    autoDecline: 500,
    maxLoanAmount: 1000000,
    maxDebtToIncome: 43,
    minCreditScore: 580,
  })

  const updateThreshold = (key: string, value: number[]) => {
    setThresholds((prev) => ({
      ...prev,
      [key]: value[0],
    }))
  }

  const getRiskLevel = (score: number) => {
    if (score >= thresholds.lowRisk) return { level: "Low Risk", color: "bg-green-100 text-green-800" }
    if (score >= thresholds.mediumRisk) return { level: "Medium Risk", color: "bg-yellow-100 text-yellow-800" }
    if (score >= thresholds.highRisk) return { level: "High Risk", color: "bg-orange-100 text-orange-800" }
    return { level: "Critical Risk", color: "bg-red-100 text-red-800" }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Risk Thresholds
        </CardTitle>
        <CardDescription>Configure risk assessment thresholds and decision boundaries</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="text-sm font-medium mb-4">Risk Level Thresholds</h4>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Low Risk Threshold</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{thresholds.lowRisk}</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Low Risk
                  </Badge>
                </div>
              </div>
              <Slider
                value={[thresholds.lowRisk]}
                onValueChange={(value) => updateThreshold("lowRisk", value)}
                max={850}
                min={300}
                step={5}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Medium Risk Threshold</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{thresholds.mediumRisk}</span>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    Medium Risk
                  </Badge>
                </div>
              </div>
              <Slider
                value={[thresholds.mediumRisk]}
                onValueChange={(value) => updateThreshold("mediumRisk", value)}
                max={850}
                min={300}
                step={5}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>High Risk Threshold</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{thresholds.highRisk}</span>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                    High Risk
                  </Badge>
                </div>
              </div>
              <Slider
                value={[thresholds.highRisk]}
                onValueChange={(value) => updateThreshold("highRisk", value)}
                max={850}
                min={300}
                step={5}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-4">Automated Decision Thresholds</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Auto-Approve Threshold</Label>
                <span className="text-sm font-medium">{thresholds.autoApprove}</span>
              </div>
              <Slider
                value={[thresholds.autoApprove]}
                onValueChange={(value) => updateThreshold("autoApprove", value)}
                max={850}
                min={300}
                step={5}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Auto-Decline Threshold</Label>
                <span className="text-sm font-medium">{thresholds.autoDecline}</span>
              </div>
              <Slider
                value={[thresholds.autoDecline]}
                onValueChange={(value) => updateThreshold("autoDecline", value)}
                max={850}
                min={300}
                step={5}
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-4">Lending Limits</h4>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="maxLoan">Max Loan Amount ($)</Label>
              <Input
                id="maxLoan"
                type="number"
                value={thresholds.maxLoanAmount}
                onChange={(e) => setThresholds({ ...thresholds, maxLoanAmount: Number.parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxDTI">Max Debt-to-Income (%)</Label>
              <Input
                id="maxDTI"
                type="number"
                value={thresholds.maxDebtToIncome}
                onChange={(e) =>
                  setThresholds({ ...thresholds, maxDebtToIncome: Number.parseInt(e.target.value) || 0 })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minCredit">Min Credit Score</Label>
              <Input
                id="minCredit"
                type="number"
                value={thresholds.minCreditScore}
                onChange={(e) => setThresholds({ ...thresholds, minCreditScore: Number.parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>
        </div>

        <div className="bg-muted/50 p-4 rounded-lg">
          <h5 className="text-sm font-medium mb-2">Current Risk Level Preview</h5>
          <div className="flex items-center gap-4">
            <span className="text-sm">Score: 672</span>
            <Badge variant="secondary" className={getRiskLevel(672).color}>
              {getRiskLevel(672).level}
            </Badge>
          </div>
        </div>

        <div className="flex justify-end">
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Thresholds
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
