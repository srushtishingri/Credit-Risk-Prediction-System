import { type NextRequest, NextResponse } from "next/server"
import { riskEngine } from "@/lib/services/risk-prediction-engine"
import type { BorrowerProfile } from "@/lib/types/risk-assessment"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { profile, model = "enhanced" }: { profile: any; model?: string } = body

    // Convert string values to numbers where needed
    const processedProfile: BorrowerProfile = {
      ...profile,
      annualIncome: Number.parseFloat(profile.annualIncome) || 0,
      employmentLength: Number.parseFloat(profile.employmentLength) || 0,
      monthlyDebt: Number.parseFloat(profile.monthlyDebt) || 0,
      creditScore: Number.parseFloat(profile.creditScore) || 0,
      loanAmount: Number.parseFloat(profile.loanAmount) || 0,
      loanTerm: Number.parseFloat(profile.loanTerm) || 0,
    }

    // Perform risk assessment
    const assessment = await riskEngine.assessRisk(processedProfile, model)

    return NextResponse.json({
      success: true,
      data: assessment,
    })
  } catch (error) {
    console.error("Risk assessment error:", error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 400 },
    )
  }
}

export async function GET() {
  try {
    const models = riskEngine.getAvailableModels()
    const modelInfo = models.map((name) => ({
      name,
      info: riskEngine.getModelInfo(name),
    }))

    return NextResponse.json({
      success: true,
      data: {
        availableModels: models,
        modelDetails: modelInfo,
      },
    })
  } catch (error) {
    console.error("Error fetching models:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch available models",
      },
      { status: 500 },
    )
  }
}
