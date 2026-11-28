"use client";
import { Chart } from "@/shared/charts/Chart";
import { tone } from "@/shared/charts/tone";

export function Sparkline({ data }: { data: readonly number[] }) {
  return (
    <Chart
      options={{
        chart: { type: "areaspline", height: 44, margin: [4, 0, 0, 0], spacing: [0, 0, 0, 0] },
        xAxis: { visible: false },
        yAxis: { visible: false, min: Math.min(...data) * 0.9 },
        legend: { enabled: false },
        tooltip: { enabled: false },
        plotOptions: { areaspline: { lineWidth: 2, fillOpacity: 0.12, marker: { enabled: false }, enableMouseTracking: false } },
        series: [{ type: "areaspline", name: "Trend", data: [...data], color: tone("indigo600") }],
      }}
    />
  );
}
