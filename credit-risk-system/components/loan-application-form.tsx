"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Calculator, FileText, User, Brain, TrendingUp } from "lucide-react"
import type { RiskAssessment } from "@/lib/types/risk-assessment"

interface LoanApplication {
  // Personal Information
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  ssn: string

  // Financial Information
  annualIncome: string
  employmentStatus: string
  employmentLength: string
  monthlyDebt: string
  creditScore: string

  // Loan Details
  loanAmount: string
  loanPurpose: string
  loanTerm: string

  // Additional Information
  homeOwnership: string
  additionalNotes: string
}

export function LoanApplicationForm() {
  const [formData, setFormData] = useState<LoanApplication>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    ssn: "",
    annualIncome: "",
    employmentStatus: "",
    employmentLength: "",
    monthlyDebt: "",
    creditScore: "",
    loanAmount: "",
    loanPurpose: "",
    loanTerm: "",
    homeOwnership: "",
    additionalNotes: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment | null>(null)
  const [selectedModel, setSelectedModel] = useState("enhanced")

  const handleInputChange = (field: keyof LoanApplication, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/risk-assessment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile: formData,
          model: selectedModel,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setRiskAssessment(result.data)
      } else {
        console.error("Risk assessment failed:", result.error)
        // Handle error appropriately
      }
    } catch (error) {
      console.error("Error submitting risk assessment:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "LOW":
        return "bg-green-500"
      case "MEDIUM":
        return "bg-yellow-500"
      case "HIGH":
        return "bg-orange-500"
      case "CRITICAL":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case "APPROVE":
        return "text-green-600"
      case "CONDITIONAL":
        return "text-blue-600"
      case "REVIEW":
        return "text-yellow-600"
      case "DECLINE":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Personal Information
            </CardTitle>
            <CardDescription>Basic borrower identification and contact details</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ssn">Social Security Number</Label>
              <Input
                id="ssn"
                value={formData.ssn}
                onChange={(e) => handleInputChange("ssn", e.target.value)}
                placeholder="XXX-XX-XXXX"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Financial Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              Financial Information
            </CardTitle>
            <CardDescription>Income, employment, and existing debt details</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="annualIncome">Annual Income ($)</Label>
              <Input
                id="annualIncome"
                type="number"
                value={formData.annualIncome}
                onChange={(e) => handleInputChange("annualIncome", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="employmentStatus">Employment Status</Label>
              <Select
                value={formData.employmentStatus}
                onValueChange={(value) => handleInputChange("employmentStatus", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select employment status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="self-employed">Self-employed</SelectItem>
                  <SelectItem value="unemployed">Unemployed</SelectItem>
                  <SelectItem value="retired">Retired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="employmentLength">Employment Length (years)</Label>
              <Input
                id="employmentLength"
                type="number"
                value={formData.employmentLength}
                onChange={(e) => handleInputChange("employmentLength", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthlyDebt">Monthly Debt Payments ($)</Label>
              <Input
                id="monthlyDebt"
                type="number"
                value={formData.monthlyDebt}
                onChange={(e) => handleInputChange("monthlyDebt", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="creditScore">Credit Score</Label>
              <Input
                id="creditScore"
                type="number"
                min="300"
                max="850"
                value={formData.creditScore}
                onChange={(e) => handleInputChange("creditScore", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="homeOwnership">Home Ownership</Label>
              <Select
                value={formData.homeOwnership}
                onValueChange={(value) => handleInputChange("homeOwnership", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select home ownership status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="own">Own</SelectItem>
                  <SelectItem value="mortgage">Mortgage</SelectItem>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Loan Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Loan Details
            </CardTitle>
            <CardDescription>Requested loan amount, purpose, and terms</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="loanAmount">Loan Amount ($)</Label>
              <Input
                id="loanAmount"
                type="number"
                value={formData.loanAmount}
                onChange={(e) => handleInputChange("loanAmount", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="loanPurpose">Loan Purpose</Label>
              <Select value={formData.loanPurpose} onValueChange={(value) => handleInputChange("loanPurpose", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select loan purpose" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="home-purchase">Home Purchase</SelectItem>
                  <SelectItem value="home-improvement">Home Improvement</SelectItem>
                  <SelectItem value="debt-consolidation">Debt Consolidation</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="loanTerm">Loan Term (years)</Label>
              <Select value={formData.loanTerm} onValueChange={(value) => handleInputChange("loanTerm", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select loan term" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 years</SelectItem>
                  <SelectItem value="10">10 years</SelectItem>
                  <SelectItem value="15">15 years</SelectItem>
                  <SelectItem value="20">20 years</SelectItem>
                  <SelectItem value="30">30 years</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="additionalNotes">Additional Notes</Label>
              <Textarea
                id="additionalNotes"
                value={formData.additionalNotes}
                onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
                placeholder="Any additional information that might be relevant to the loan application..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Risk Assessment Model */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Risk Assessment Model
            </CardTitle>
            <CardDescription>Choose the risk prediction model for analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="model">Prediction Model</Label>
              <Select value={selectedModel} onValueChange={setSelectedModel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select prediction model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="enhanced">ML Enhanced Model (Recommended)</SelectItem>
                  <SelectItem value="traditional">Traditional Credit Score Model</SelectItem>
                  <SelectItem value="conservative">Conservative Banking Model</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                {selectedModel === "enhanced" && "Advanced machine learning model with comprehensive risk factors"}
                {selectedModel === "traditional" && "Standard credit scoring methodology"}
                {selectedModel === "conservative" && "Strict risk assessment for conservative lending"}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button type="submit" size="lg" disabled={isSubmitting} className="min-w-48">
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Analyzing Risk...
              </>
            ) : (
              <>
                <Calculator className="h-4 w-4 mr-2" />
                Calculate Risk Score
              </>
            )}
          </Button>
        </div>
      </form>

      {riskAssessment && (
        <div className="space-y-4">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Risk Assessment Results
              </CardTitle>
              <CardDescription>
                {riskAssessment.modelVersion} • Confidence: {(riskAssessment.confidence * 100).toFixed(1)}%
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-foreground">{riskAssessment.riskScore}</div>
                      <div className="text-sm text-muted-foreground">Credit Risk Score</div>
                    </div>
                    <Badge variant="secondary" className={`${getRiskLevelColor(riskAssessment.riskLevel)} text-white`}>
                      {riskAssessment.riskLevel} RISK
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Default Probability:</span>
                      <span className="font-medium">{(riskAssessment.defaultProbability * 100).toFixed(2)}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Recommended Action:</span>
                      <span className={`font-medium ${getActionColor(riskAssessment.recommendedAction)}`}>
                        {riskAssessment.recommendedAction}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interest Rate Range:</span>
                      <span className="font-medium">
                        {riskAssessment.interestRateRange.min}% - {riskAssessment.interestRateRange.max}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Risk Factors
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Debt-to-Income Ratio:</span>
                      <span>{(riskAssessment.riskFactors.debtToIncomeRatio * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Loan-to-Income Ratio:</span>
                      <span>{riskAssessment.riskFactors.loanToIncomeRatio.toFixed(2)}x</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Employment Stability:</span>
                      <span>{(riskAssessment.riskFactors.employmentStability * 100).toFixed(0)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Home Ownership Score:</span>
                      <span>{(riskAssessment.riskFactors.homeOwnershipStability * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {riskAssessment.explanation.length > 0 && (
                <div className="mt-6 pt-4 border-t">
                  <h4 className="font-semibold mb-2">Key Risk Factors:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {riskAssessment.explanation.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
