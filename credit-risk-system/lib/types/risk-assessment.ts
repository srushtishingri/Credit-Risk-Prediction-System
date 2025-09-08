export interface BorrowerProfile {
  // Personal Information
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  ssn: string
  age?: number

  // Financial Information
  annualIncome: number
  employmentStatus: "full-time" | "part-time" | "self-employed" | "unemployed" | "retired"
  employmentLength: number
  monthlyDebt: number
  creditScore: number

  // Loan Details
  loanAmount: number
  loanPurpose: "home-purchase" | "home-improvement" | "debt-consolidation" | "business" | "education" | "other"
  loanTerm: number

  // Additional Information
  homeOwnership: "own" | "mortgage" | "rent" | "other"
  additionalNotes?: string
}

export interface RiskFactors {
  debtToIncomeRatio: number
  loanToIncomeRatio: number
  creditUtilization: number
  employmentStability: number
  ageRisk: number
  loanPurposeRisk: number
  homeOwnershipStability: number
}

export interface RiskAssessment {
  borrowerId: string
  timestamp: Date
  riskScore: number
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
  defaultProbability: number
  recommendedAction: "APPROVE" | "REVIEW" | "DECLINE" | "CONDITIONAL"
  interestRateRange: {
    min: number
    max: number
  }
  riskFactors: RiskFactors
  modelVersion: string
  confidence: number
  explanation: string[]
}

export interface RiskModel {
  name: string
  version: string
  weights: Record<string, number>
  calculate: (profile: BorrowerProfile) => number
}
