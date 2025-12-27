import { ProjectionResult } from "./types";

export function calculateProjectedReturn(
    principal: number,
    rate: number,
    years: number,
    volatility: number
): ProjectionResult {
    const yearlyData = [];
    let currentValue = principal;

    // Basic compound interest: A = P(1 + r)^t
    // Incorporating volatility is complex for deterministic projection, 
    // so we will show the "Expected" path.
    // Real Monte Carlo would be better for risk, but for this dashboard we show expected growth.

    for (let i = 0; i <= years; i++) {
        if (i === 0) {
            yearlyData.push({ year: 0, value: principal });
            continue;
        }
        currentValue = currentValue * (1 + rate);
        yearlyData.push({ year: i, value: currentValue });
    }

    const totalValue = currentValue;
    const totalInterest = totalValue - principal;

    return {
        totalValue,
        totalInterest,
        yearlyData,
    };
}
