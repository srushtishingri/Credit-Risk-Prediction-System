"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Save, RotateCcw, Brain } from "lucide-react"

const modelConfigs = {
  traditional: {
    name: "Traditional Credit Score Model",
    version: "1.0",
    enabled: true,
    weights: {
      creditScore: 35,
      debtToIncome: 25,
      employment: 20,
      loanToIncome: 15,
      other: 5,
    },
  },
  enhanced: {
    name: "ML Enhanced Risk Model",
    version: "2.1",
    enabled: true,
    weights: {
      creditScore: 30,
      debtToIncome: 20,
      employment: 18,
      loanToIncome: 12,
      age: 8,
      homeOwnership: 7,
      loanPurpose: 5,
    },
  },
  conservative: {
    name: "Conservative Banking Model",
    version: "1.5",
    enabled: false,
    weights: {
      creditScore: 40,
      debtToIncome: 30,
      employment: 20,
      loanToIncome: 10,
    },
  },
}

export function ModelConfiguration() {
  const [configs, setConfigs] = useState(modelConfigs)

  const updateWeight = (model: string, factor: string, value: number[]) => {
    setConfigs((prev) => ({
      ...prev,
      [model]: {
        ...prev[model as keyof typeof prev],
        weights: {
          ...prev[model as keyof typeof prev].weights,
          [factor]: value[0],
        },
      },
    }))
  }

  const toggleModel = (model: string, enabled: boolean) => {
    setConfigs((prev) => ({
      ...prev,
      [model]: {
        ...prev[model as keyof typeof prev],
        enabled,
      },
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Risk Model Configuration
        </CardTitle>
        <CardDescription>Configure and fine-tune risk prediction models</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="traditional" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="traditional">Traditional</TabsTrigger>
            <TabsTrigger value="enhanced">Enhanced ML</TabsTrigger>
            <TabsTrigger value="conservative">Conservative</TabsTrigger>
          </TabsList>

          {Object.entries(configs).map(([key, config]) => (
            <TabsContent key={key} value={key} className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-medium">{config.name}</h4>
                  <p className="text-sm text-muted-foreground">Version {config.version}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={config.enabled ? "default" : "secondary"}>
                    {config.enabled ? "Active" : "Inactive"}
                  </Badge>
                  <Switch checked={config.enabled} onCheckedChange={(enabled) => toggleModel(key, enabled)} />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="text-sm font-medium mb-4">Risk Factor Weights (%)</h5>
                  <div className="space-y-4">
                    {Object.entries(config.weights).map(([factor, weight]) => (
                      <div key={factor} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="capitalize">{factor.replace(/([A-Z])/g, " $1").trim()}</Label>
                          <span className="text-sm font-medium">{weight}%</span>
                        </div>
                        <Slider
                          value={[weight]}
                          onValueChange={(value) => updateWeight(key, factor, value)}
                          max={50}
                          min={0}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" size="sm">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Defaults
                  </Button>
                  <Button size="sm">
                    <Save className="mr-2 h-4 w-4" />
                    Save Configuration
                  </Button>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
