import { Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Card } from "@/shared/components/Card";
import { stats } from "@/features/tasks/data";

export function StatCards() {
  return (
    <div className="tui-grid tui-grid-cols-1 sm:tui-grid-cols-3 tui-gap-4">
      {stats.map((s) => (
        <Card key={s.label}>
          <div className="tui-flex tui-items-center tui-gap-3">
            <div className={`tui-w-11 tui-h-11 tui-rounded-lg tui-flex tui-items-center tui-justify-center ${s.iconBg} ${s.iconColor}`}>
              <Icon name={s.icon} size="2xl" />
            </div>
            <div>
              <Text as="div" size="sm" weight="medium">{s.label}</Text>
              <Text as="div" size="3xl" weight="bold">{s.value}</Text>
              <Text as="div" size="xs" color={s.noteColor}>{s.note}</Text>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
