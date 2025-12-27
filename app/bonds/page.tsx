"use client"

import { useState } from "react"
import { DashboardView } from "@/components/dashboard/dashboard-view"
import { RiskProfile } from "@/lib/types"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const governmentBonds: RiskProfile = {
    id: "gov-bonds",
    name: "Government Bonds",
    description: "Lower risk debt securities issued by the government. High stability, lower yield.",
    riskLevel: "Low",
    volatility: 0.03,
    expectedReturn: 0.045, // 4.5%
    minReturn: 0.03,
    maxReturn: 0.06
}

const corporateBonds: RiskProfile = {
    id: "corp-bonds",
    name: "Corporate Bonds",
    description: "Debt securities issued by companies. Higher risk than government bonds, but better yields.",
    riskLevel: "Medium",
    volatility: 0.08,
    expectedReturn: 0.065, // 6.5%
    minReturn: 0.0,
    maxReturn: 0.12
}

export default function BondsPage() {
    const [bondType, setBondType] = useState<"government" | "corporate">("government")

    const currentProfile = bondType === "government" ? governmentBonds : corporateBonds

    const BondTypeSelector = (
        <Tabs defaultValue="government" value={bondType} onValueChange={(v) => setBondType(v as "government" | "corporate")}>
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="government">Government</TabsTrigger>
                <TabsTrigger value="corporate">Corporate</TabsTrigger>
            </TabsList>
        </Tabs>
    )

    return <DashboardView riskProfile={currentProfile} extraConfig={BondTypeSelector} />
}
