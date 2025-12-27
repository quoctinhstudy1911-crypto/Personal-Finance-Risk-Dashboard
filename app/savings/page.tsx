import { DashboardView } from "@/components/dashboard/dashboard-view"
import { RiskProfile } from "@/lib/types"

const savingsProfile: RiskProfile = {
    id: "savings",
    name: "High Yield Savings",
    description: "Low risk, government-insured deposits. Best for short-term goals and emergency funds.",
    riskLevel: "Low",
    volatility: 0.01,
    expectedReturn: 0.045, // 4.5%
    minReturn: 0.04,
    maxReturn: 0.05
}

export default function SavingsPage() {
    return <DashboardView riskProfile={savingsProfile} />
}
