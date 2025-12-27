"use client"

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

interface TimeSliderProps {
    years: number
    setYears: (value: number) => void
    min?: number
    max?: number
}

export function TimeSlider({ years, setYears, min = 1, max = 50 }: TimeSliderProps) {
    return (
        <div className="grid gap-4">
            <div className="flex items-center justify-between">
                <Label htmlFor="time-horizon">Time Horizon</Label>
                <span className="w-12 rounded-md border border-transparent px-2 py-0.5 text-right text-sm text-muted-foreground hover:border-border">
                    {years} yr
                </span>
            </div>
            <Slider
                id="time-horizon"
                min={min}
                max={max}
                step={1}
                value={[years]}
                onValueChange={(value) => setYears(value[0])}
                className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4"
                aria-label="Time Horizon"
            />
        </div>
    )
}
