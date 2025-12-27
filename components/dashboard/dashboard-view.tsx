"use client"

import { useState, useMemo } from "react"
import { RiskProfile } from "@/lib/types"
import { calculateProjectedReturn } from "@/lib/calculations"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { RiskMeter } from "@/components/dashboard/risk-meter"
import { TimeSlider } from "@/components/dashboard/time-slider"
import { ReturnProjector } from "@/components/dashboard/return-projector"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface DashboardViewProps {
    riskProfile: RiskProfile
    initialPrincipal?: number
    extraConfig?: React.ReactNode
}

export function DashboardView({ riskProfile, initialPrincipal = 10000, extraConfig }: DashboardViewProps) {
    const [years, setYears] = useState(10)
    const [principal, setPrincipal] = useState(initialPrincipal)

    const projection = useMemo(() => {
        return calculateProjectedReturn(
            principal,
            riskProfile.expectedReturn,
            years,
            riskProfile.volatility
        )
    }, [principal, years, riskProfile])

    return (
        <DashboardShell>
            <div className="flex flex-col space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">{riskProfile.name} Dashboard</h1>
                <p className="text-muted-foreground">{riskProfile.description}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Risk Meter */}
                <RiskMeter riskProfile={riskProfile} />

                {/* Inputs Card */}
                <Card className="col-span-1 md:col-span-1 lg:col-span-1">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Configuration
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {extraConfig}
                        <div className="grid gap-2">
                            <Label htmlFor="principal">Principal Amount ($)</Label>
                            <Input
                                id="principal"
                                type="number"
                                value={principal}
                                onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
                            />
                        </div>
                        <TimeSlider years={years} setYears={setYears} />
                        <div className="text-xs text-muted-foreground">
                            Annual Rate: {(riskProfile.expectedReturn * 100).toFixed(1)}%
                        </div>
                    </CardContent>
                </Card>

                {/* Projection Chart */}
                <div className="col-span-2 md:col-span-2 lg:col-span-2">
                    <ReturnProjector data={projection} />
                </div>
            </div>
        </DashboardShell>
    )
}
