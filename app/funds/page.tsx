import { DashboardView } from "@/components/dashboard/dashboard-view"
import { RiskProfile } from "@/lib/types"

const fundsProfile: RiskProfile = {
    id: "funds",
    name: "Index Funds (S&P 500)",
    description: "Market tracking funds. Higher volatility but historically strong long-term growth.",
    riskLevel: "High",
    volatility: 0.15,
    expectedReturn: 0.10, // 10%
    minReturn: -0.20,
    maxReturn: 0.30
}

export default function FundsPage() {
    return <DashboardView riskProfile={fundsProfile} />
}
