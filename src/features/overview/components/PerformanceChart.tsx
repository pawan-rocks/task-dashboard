"use client";
import { performance } from "@/features/overview/data";
import { Chart } from "@/shared/charts/Chart";
import { tone } from "@/shared/charts/tone";

export function PerformanceChart({ range }: { range: "weekly" | "monthly" }) {
  const d = performance[range];
  return (
    <Chart
      options={{
        chart: { type: "spline", height: 260 },
        xAxis: { categories: [...d.categories] },
        yAxis: { min: 0, title: { text: undefined } },
        legend: { align: "left", verticalAlign: "top" },
        plotOptions: { spline: { marker: { radius: 3 } } },
        series: [
          { type: "spline", name: "Completed", data: [...d.completed], color: tone("indigo600") },
          { type: "spline", name: "Active", data: [...d.active], color: tone("info500") },
          { type: "spline", name: "Overdue", data: [...d.overdue], color: tone("indigo300") },
        ],
      }}
    />
  );
}
