import { LinkText } from "@/shared/ui";
import { Card } from "@/shared/components/Card";
import { TimelineStepper } from "@/features/tasks/components/TimelineStepper";
import { timeline } from "@/features/tasks/data";
import { Avatar } from "@/shared/components/Avatar";
export function Timeline() {
  return (
    <Card title="Task Timeline (Recent Activity)" action={<LinkText href="#" size="xs" weight="semibold">View All</LinkText>}>
      <TimelineStepper
        aria-label="Recent activity"
        items={timeline.map((e) => ({
          id: `${e.time}-${e.who}`,
          icon: e.icon,
          tone: e.tone,
          time: e.time,
          prefix: <Avatar initials={e.initials} size="sm" label={e.who} />,
          content: (
            <>
              <strong>{e.who}</strong> {e.text}
            </>
          ),
          meta: e.ago,
        }))}
      />
    </Card>
  );
}
