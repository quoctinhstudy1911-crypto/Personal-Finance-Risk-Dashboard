import { RiskProfile } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface RiskMeterProps {
    riskProfile: RiskProfile
}

export function RiskMeter({ riskProfile }: RiskMeterProps) {
    const getRiskColor = (level: string) => {
        switch (level) {
            case "Low":
                return "bg-green-500"
            case "Medium":
                return "bg-yellow-500"
            case "High":
                return "bg-orange-500"
            case "Extreme":
                return "bg-red-500"
            default:
                return "bg-primary"
        }
    }

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    Risk & Volatility
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center space-x-2">
                    <div className={`h-4 w-4 rounded-full ${getRiskColor(riskProfile.riskLevel)}`} />
                    <div className="text-2xl font-bold">{riskProfile.riskLevel}</div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                    Expect +/- {(riskProfile.volatility * 100).toFixed(1)}% annual precision
                </p>
            </CardContent>
        </Card>
    )
}
