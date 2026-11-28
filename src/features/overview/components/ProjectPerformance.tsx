"use client";
import { useState } from "react";
import { Button, Text } from "@/shared/ui";
import { Card } from "@/shared/components/Card";
import { PerformanceChart } from "@/features/overview/components/PerformanceChart";

type Range = "weekly" | "monthly";

export function ProjectPerformance() {
  const [range, setRange] = useState<Range>("weekly");
  return (
    <Card
      title="Project Performance"
      action={
        <div className="tui-flex tui-items-center tui-gap-2">
          <div role="group" aria-label="Range" className="tui-flex tui-gap-1">
            {(["weekly", "monthly"] as const).map((r) => (
              <Button
                key={r}
                size="sm"
                variant={range === r ? "outline" : "plain"}
                intent={range === r ? "indigo" : "coal"}
                aria-pressed={range === r}
                onClick={() => setRange(r)}
              >
                {r === "weekly" ? "Weekly" : "Monthly"}
              </Button>
            ))}
          </div>
          <Text size="xs" color="secondary" className="tui-hidden md:tui-block">May 12 – May 18, 2024</Text>
        </div>
      }
    >
      <PerformanceChart range={range} />
    </Card>
  );
}
