import { calculateProjectedReturn } from "@/lib/calculations";
import '@testing-library/jest-dom';

describe("calculateProjectedReturn", () => {
    test("calculates correct returns for 1 year", () => {
        // Principal 1000, 5% rate, 1 year
        // Expected: 1050
        const result = calculateProjectedReturn(1000, 0.05, 1, 0.1);
        expect(result.totalValue).toBeCloseTo(1050);
        expect(result.totalInterest).toBeCloseTo(50);
        expect(result.yearlyData).toHaveLength(2); // Year 0 and Year 1
        expect(result.yearlyData[1].value).toBeCloseTo(1050);
    });

    test("calculates returns for 10 years compound", () => {
        // Principal 1000, 10% rate, 2 years
        // Year 1: 1100
        // Year 2: 1210
        const result = calculateProjectedReturn(1000, 0.10, 2, 0);
        expect(result.totalValue).toBeCloseTo(1210);
    });

    test("handles 0 years", () => {
        const result = calculateProjectedReturn(1000, 0.05, 0, 0);
        expect(result.totalValue).toBe(1000);
        expect(result.totalInterest).toBe(0);
        expect(result.yearlyData).toHaveLength(1); // Year 0 only
    });
});
