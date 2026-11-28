import { Text, LinkText } from "@/shared/ui";
import { Card } from "@/shared/components/Card";
import { Avatar } from "@/shared/components/Avatar";
import { recentActivity } from "@/features/overview/data";

export function RecentActivity() {
  return (
    <Card title="Recent Activity" action={<LinkText href="#" size="xs" weight="semibold">View all</LinkText>}>
      <ul className="tui-flex tui-flex-col tui-gap-3">
        {recentActivity.map((a) => (
          <li key={a.text} className="tui-flex tui-items-center tui-gap-3">
            <Avatar initials={a.initials} label={a.name} size="md" />
            <div className="tui-flex-1 tui-min-w-0">
              <Text as="div" size="xs" weight="medium"><b>{a.name}</b> {a.text}</Text>
              <Text as="div" size="2xs" color="secondary">{a.ago}</Text>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
