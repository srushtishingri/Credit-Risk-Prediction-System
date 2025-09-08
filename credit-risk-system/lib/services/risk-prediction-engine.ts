import type { BorrowerProfile, RiskAssessment, RiskFactors, RiskModel } from "@/lib/types/risk-assessment"

export class RiskPredictionEngine {
  private models: Map<string, RiskModel> = new Map()

  constructor() {
    this.initializeModels()
  }

  private initializeModels() {
    // Traditional Credit Scoring Model
    this.models.set("traditional", {
      name: "Traditional Credit Score Model",
      version: "1.0",
      weights: {
        creditScore: 0.35,
        debtToIncome: 0.25,
        employment: 0.2,
        loanToIncome: 0.15,
        other: 0.05,
      },
      calculate: this.traditionalModel.bind(this),
    })

    // Machine Learning Enhanced Model
    this.models.set("enhanced", {
      name: "ML Enhanced Risk Model",
      version: "2.1",
      weights: {
        creditScore: 0.3,
        debtToIncome: 0.2,
        employment: 0.18,
        loanToIncome: 0.12,
        age: 0.08,
        homeOwnership: 0.07,
        loanPurpose: 0.05,
      },
      calculate: this.enhancedModel.bind(this),
    })

    // Conservative Banking Model
    this.models.set("conservative", {
      name: "Conservative Banking Model",
      version: "1.5",
      weights: {
        creditScore: 0.4,
        debtToIncome: 0.3,
        employment: 0.2,
        loanToIncome: 0.1,
      },
      calculate: this.conservativeModel.bind(this),
    })
  }

  private calculateAge(dateOfBirth: string): number {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }

    return age
  }

  private calculateRiskFactors(profile: BorrowerProfile): RiskFactors {
    const monthlyIncome = profile.annualIncome / 12
    const age = this.calculateAge(profile.dateOfBirth)

    return {
      debtToIncomeRatio: profile.monthlyDebt / monthlyIncome,
      loanToIncomeRatio: profile.loanAmount / profile.annualIncome,
      creditUtilization: this.estimateCreditUtilization(profile.creditScore),
      employmentStability: this.calculateEmploymentStability(profile.employmentStatus, profile.employmentLength),
      ageRisk: this.calculateAgeRisk(age),
      loanPurposeRisk: this.calculateLoanPurposeRisk(profile.loanPurpose),
      homeOwnershipStability: this.calculateHomeOwnershipStability(profile.homeOwnership),
    }
  }

  private estimateCreditUtilization(creditScore: number): number {
    // Estimate credit utilization based on credit score
    if (creditScore >= 750) return 0.15
    if (creditScore >= 700) return 0.25
    if (creditScore >= 650) return 0.35
    if (creditScore >= 600) return 0.5
    return 0.7
  }

  private calculateEmploymentStability(status: string, length: number): number {
    const statusMultiplier =
      {
        "full-time": 1.0,
        "part-time": 0.7,
        "self-employed": 0.8,
        unemployed: 0.1,
        retired: 0.9,
      }[status] || 0.5

    const lengthScore = Math.min(length / 10, 1) // Max score at 10+ years
    return statusMultiplier * lengthScore
  }

  private calculateAgeRisk(age: number): number {
    // Age risk curve - lowest risk around 35-50
    if (age < 25) return 0.3
    if (age < 35) return 0.7
    if (age < 50) return 1.0
    if (age < 65) return 0.9
    return 0.6
  }

  private calculateLoanPurposeRisk(purpose: string): number {
    const riskScores = {
      "home-purchase": 0.9,
      "home-improvement": 0.8,
      "debt-consolidation": 0.6,
      education: 0.8,
      business: 0.5,
      other: 0.4,
    }
    return riskScores[purpose as keyof typeof riskScores] || 0.4
  }

  private calculateHomeOwnershipStability(ownership: string): number {
    const stabilityScores = {
      own: 1.0,
      mortgage: 0.9,
      rent: 0.6,
      other: 0.4,
    }
    return stabilityScores[ownership as keyof typeof stabilityScores] || 0.4
  }

  private traditionalModel(profile: BorrowerProfile): number {
    const factors = this.calculateRiskFactors(profile)
    let score = 500 // Base score

    // Credit score impact (35% weight)
    const creditImpact = ((profile.creditScore - 300) / 550) * 350
    score += creditImpact * 0.35

    // Debt-to-income impact (25% weight)
    const dtiImpact = Math.max(0, (0.4 - factors.debtToIncomeRatio) / 0.4) * 200
    score += dtiImpact * 0.25

    // Employment impact (20% weight)
    score += factors.employmentStability * 150 * 0.2

    // Loan-to-income impact (15% weight)
    const ltiImpact = Math.max(0, (5 - factors.loanToIncomeRatio) / 5) * 100
    score += ltiImpact * 0.15

    // Other factors (5% weight)
    score += (factors.homeOwnershipStability + factors.loanPurposeRisk) * 25 * 0.05

    return Math.max(300, Math.min(850, Math.round(score)))
  }

  private enhancedModel(profile: BorrowerProfile): number {
    const factors = this.calculateRiskFactors(profile)
    let score = 520 // Slightly higher base

    // Advanced scoring with non-linear relationships
    const creditScore = profile.creditScore
    const creditImpact = this.sigmoidTransform((creditScore - 600) / 100) * 300
    score += creditImpact * 0.3

    // Enhanced DTI calculation
    const dtiPenalty = Math.pow(Math.max(0, factors.debtToIncomeRatio - 0.2), 1.5) * 200
    score -= dtiPenalty * 0.2

    // Employment stability with tenure bonus
    const employmentBonus = factors.employmentStability * 120
    score += employmentBonus * 0.18

    // Loan-to-income with purpose adjustment
    const adjustedLTI = factors.loanToIncomeRatio * (2 - factors.loanPurposeRisk)
    const ltiPenalty = Math.max(0, adjustedLTI - 2) * 50
    score -= ltiPenalty * 0.12

    // Age factor
    score += factors.ageRisk * 80 * 0.08

    // Home ownership
    score += factors.homeOwnershipStability * 60 * 0.07

    // Loan purpose
    score += factors.loanPurposeRisk * 40 * 0.05

    return Math.max(300, Math.min(850, Math.round(score)))
  }

  private conservativeModel(profile: BorrowerProfile): number {
    const factors = this.calculateRiskFactors(profile)
    let score = 480 // Lower base for conservative approach

    // Heavy emphasis on credit score (40% weight)
    if (profile.creditScore < 650) score -= 100
    else if (profile.creditScore < 700) score += 50
    else if (profile.creditScore >= 750) score += 150
    else score += 100

    // Strict DTI requirements (30% weight)
    if (factors.debtToIncomeRatio > 0.36) score -= 120
    else if (factors.debtToIncomeRatio < 0.2) score += 80
    else score += 40

    // Employment verification (20% weight)
    if (factors.employmentStability < 0.5) score -= 80
    else score += factors.employmentStability * 100

    // Conservative loan-to-income (10% weight)
    if (factors.loanToIncomeRatio > 4) score -= 60
    else if (factors.loanToIncomeRatio < 2) score += 40

    return Math.max(300, Math.min(850, Math.round(score)))
  }

  private sigmoidTransform(x: number): number {
    return 1 / (1 + Math.exp(-x))
  }

  private determineRiskLevel(score: number): "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" {
    if (score >= 750) return "LOW"
    if (score >= 650) return "MEDIUM"
    if (score >= 550) return "HIGH"
    return "CRITICAL"
  }

  private calculateDefaultProbability(score: number): number {
    // Logistic regression approximation
    const logOdds = -8.5 + score / 100
    const probability = 1 / (1 + Math.exp(-logOdds))
    return Math.max(0.001, Math.min(0.999, probability))
  }

  private getRecommendedAction(score: number, factors: RiskFactors): "APPROVE" | "REVIEW" | "DECLINE" | "CONDITIONAL" {
    if (score >= 750 && factors.debtToIncomeRatio < 0.36) return "APPROVE"
    if (score >= 650 && factors.debtToIncomeRatio < 0.43) return "CONDITIONAL"
    if (score >= 600) return "REVIEW"
    return "DECLINE"
  }

  private getInterestRateRange(score: number): { min: number; max: number } {
    if (score >= 750) return { min: 3.5, max: 5.5 }
    if (score >= 700) return { min: 5.0, max: 7.0 }
    if (score >= 650) return { min: 6.5, max: 9.0 }
    if (score >= 600) return { min: 8.5, max: 12.0 }
    return { min: 12.0, max: 18.0 }
  }

  private generateExplanation(profile: BorrowerProfile, factors: RiskFactors, score: number): string[] {
    const explanations: string[] = []

    if (profile.creditScore >= 750) {
      explanations.push("Excellent credit score demonstrates strong payment history")
    } else if (profile.creditScore < 600) {
      explanations.push("Low credit score indicates higher default risk")
    }

    if (factors.debtToIncomeRatio > 0.4) {
      explanations.push("High debt-to-income ratio may strain repayment ability")
    } else if (factors.debtToIncomeRatio < 0.2) {
      explanations.push("Low debt-to-income ratio indicates good financial management")
    }

    if (factors.employmentStability > 0.8) {
      explanations.push("Stable employment history reduces risk")
    } else if (factors.employmentStability < 0.5) {
      explanations.push("Employment instability increases default risk")
    }

    if (factors.loanToIncomeRatio > 4) {
      explanations.push("Large loan relative to income increases risk")
    }

    if (factors.homeOwnershipStability > 0.8) {
      explanations.push("Home ownership indicates financial stability")
    }

    return explanations
  }

  public async assessRisk(profile: BorrowerProfile, modelName = "enhanced"): Promise<RiskAssessment> {
    const model = this.models.get(modelName)
    if (!model) {
      throw new Error(`Model '${modelName}' not found`)
    }

    // Validate input data
    this.validateProfile(profile)

    // Calculate risk factors
    const factors = this.calculateRiskFactors(profile)

    // Calculate risk score using selected model
    const riskScore = model.calculate(profile)

    // Generate assessment
    const assessment: RiskAssessment = {
      borrowerId: `${profile.firstName}-${profile.lastName}-${Date.now()}`,
      timestamp: new Date(),
      riskScore,
      riskLevel: this.determineRiskLevel(riskScore),
      defaultProbability: this.calculateDefaultProbability(riskScore),
      recommendedAction: this.getRecommendedAction(riskScore, factors),
      interestRateRange: this.getInterestRateRange(riskScore),
      riskFactors: factors,
      modelVersion: `${model.name} v${model.version}`,
      confidence: this.calculateConfidence(profile, factors),
      explanation: this.generateExplanation(profile, factors, riskScore),
    }

    return assessment
  }

  private validateProfile(profile: BorrowerProfile): void {
    const errors: string[] = []

    if (!profile.annualIncome || profile.annualIncome <= 0) {
      errors.push("Valid annual income is required")
    }

    if (!profile.creditScore || profile.creditScore < 300 || profile.creditScore > 850) {
      errors.push("Credit score must be between 300 and 850")
    }

    if (!profile.loanAmount || profile.loanAmount <= 0) {
      errors.push("Valid loan amount is required")
    }

    if (!profile.dateOfBirth) {
      errors.push("Date of birth is required")
    }

    if (errors.length > 0) {
      throw new Error(`Validation errors: ${errors.join(", ")}`)
    }
  }

  private calculateConfidence(profile: BorrowerProfile, factors: RiskFactors): number {
    let confidence = 0.8 // Base confidence

    // Increase confidence with complete data
    if (profile.employmentLength > 0) confidence += 0.05
    if (profile.creditScore > 0) confidence += 0.05
    if (factors.employmentStability > 0.7) confidence += 0.05
    if (factors.debtToIncomeRatio > 0 && factors.debtToIncomeRatio < 0.5) confidence += 0.05

    return Math.min(0.95, confidence)
  }

  public getAvailableModels(): string[] {
    return Array.from(this.models.keys())
  }

  public getModelInfo(modelName: string): RiskModel | undefined {
    return this.models.get(modelName)
  }
}

// Singleton instance
export const riskEngine = new RiskPredictionEngine()
