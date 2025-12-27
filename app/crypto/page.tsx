import { DashboardView } from "@/components/dashboard/dashboard-view"
import { RiskProfile } from "@/lib/types"

const cryptoProfile: RiskProfile = {
    id: "crypto",
    name: "Cryptocurrency",
    description: "Digital assets with extreme volatility. High risk, high potential reward speculation.",
    riskLevel: "Extreme",
    volatility: 0.80,
    expectedReturn: 0.15, // 15% (conservative estimate for long run or high for bull)
    minReturn: -0.80,
    maxReturn: 2.00
}

export default function CryptoPage() {
    return <DashboardView riskProfile={cryptoProfile} />
}
