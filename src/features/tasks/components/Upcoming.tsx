import { LinkText, Pill, Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Card } from "@/shared/components/Card";
import { upcoming, type Priority } from "@/features/tasks/data";

const intent = { High: "danger", Medium: "warning", Low: "info" } as const satisfies Record<Priority, string>;

export function Upcoming() {
  return (
    <Card title="Upcoming" action={<LinkText href="#" size="xs" weight="semibold">View All</LinkText>}>
      {upcoming.map((u) => (
        <div key={u.title} className="tui-flex tui-items-center tui-gap-3 tui-py-1">
          <Icon name="event" size="sm" className="tui-text-indigo-600" />
          <Text size="xs" color="secondary" className="tui-w-14">{u.date}</Text>
          <Text size="xs" weight="medium" className="tui-flex-1">{u.title}</Text>
          <Pill label={u.priority} intent={intent[u.priority]} variant="subtle" size="xs" />
        </div>
      ))}
    </Card>
  );
}
