export interface ProjectionResult {
    totalValue: number;
    totalInterest: number;
    yearlyData: { year: number; value: number }[];
}

export interface RiskProfile {
    id: string;
    name: string;
    description: string;
    riskLevel: "Low" | "Medium" | "High" | "Extreme";
    volatility: number; // Percentage (e.g. 0.05 for 5%)
    expectedReturn: number; // Percentage (e.g. 0.07 for 7%)
    minReturn: number;
    maxReturn: number;
}
