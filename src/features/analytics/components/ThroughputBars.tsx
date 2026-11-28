"use client";
import { weeklyThroughput } from "@/features/analytics/data";
import { Chart } from "@/shared/charts/Chart";
import { tone } from "@/shared/charts/tone";

export function ThroughputBars() {
  return (
    <Chart
      options={{
        chart: { type: "column", height: 260 },
        xAxis: { categories: weeklyThroughput.map((d) => d.label) },
        yAxis: { min: 0, title: { text: undefined } },
        legend: { enabled: false },
        plotOptions: { column: { borderRadius: 4, pointWidth: 28 } },
        series: [{ type: "column", name: "Tasks completed", data: weeklyThroughput.map((d) => d.value), color: tone("indigo600") }],
      }}
    />
  );
}
