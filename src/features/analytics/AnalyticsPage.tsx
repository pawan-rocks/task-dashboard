import { Header } from "@/shared/layout/Header";
import { Card } from "@/shared/components/Card";
import { Text } from "@/shared/ui";
import { ThroughputBars } from "@/features/analytics/components/ThroughputBars";
import { analyticsStats } from "@/features/analytics/data";

export function AnalyticsPage() {
  return (
    <>
      <Header title="Analytics" subtitle="How your team is performing" searchPlaceholder="Search reports" />
      <main className="tui-flex tui-flex-col tui-gap-4 tui-p-4 md:tui-px-6">
        <div className="tui-grid tui-grid-cols-1 sm:tui-grid-cols-2 xl:tui-grid-cols-4 tui-gap-4">
          {analyticsStats.map((s) => (
            <Card key={s.label}>
              <Text as="div" size="sm" weight="medium">{s.label}</Text>
              <Text as="div" size="3xl" weight="bold">{s.value}</Text>
              <Text as="div" size="xs" color="secondary">{s.note}</Text>
            </Card>
          ))}
        </div>
        <Card title="Tasks completed this week">
          <ThroughputBars />
        </Card>
      </main>
    </>
  );
}
