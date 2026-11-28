import { Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Card } from "@/shared/components/Card";
import { Sparkline } from "@/features/overview/components/Sparkline";
import { overviewKpis } from "@/features/overview/data";

export function OverviewKpis() {
  return (
    <div className="tui-grid tui-grid-cols-1 sm:tui-grid-cols-2 xl:tui-grid-cols-4 tui-gap-4">
      {overviewKpis.map((k) => (
        <Card key={k.label}>
          <div className="tui-flex tui-items-start tui-justify-between">
            <div>
              <Text as="div" size="xs" color="secondary">{k.label}</Text>
              <Text as="div" size="3xl" weight="bold">{k.value}</Text>
              <Text as="div" size="xs" color="success" weight="semibold">
                ↑ {k.change} <Text as="span" size="xs" color="secondary" weight="normal">vs last month</Text>
              </Text>
            </div>
            <div className="tui-w-9 tui-h-9 tui-rounded-lg tui-bg-indigo-50 tui-text-indigo-600 tui-flex tui-items-center tui-justify-center">
              <Icon name={k.icon} size="xl" />
            </div>
          </div>
          <Sparkline data={k.spark} />
        </Card>
      ))}
    </div>
  );
}
