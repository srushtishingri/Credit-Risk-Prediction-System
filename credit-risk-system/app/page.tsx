import { LoanApplicationForm } from "@/components/loan-application-form"
import { Button } from "@/components/ui/button"
import { BarChart3 } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">CreditRisk Pro</h1>
              <p className="text-muted-foreground">Advanced Credit Risk Assessment Platform</p>
            </div>
            <div className="flex items-center gap-4">
              <Button asChild variant="outline">
                <Link href="/dashboard">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <span className="text-sm text-muted-foreground">Secure • Compliant • Accurate</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Loan Application Assessment</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Submit borrower information for real-time credit risk analysis and loan default probability prediction.
            </p>
          </div>

          <LoanApplicationForm />
        </div>
      </main>
    </div>
  )
}
