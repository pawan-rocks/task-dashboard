import { LinkText, Tag, Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Card } from "@/shared/components/Card";
import { Progress } from "@/shared/components/Progress";
import { Avatar } from "@/shared/components/Avatar";
import { overviewProjects } from "@/features/overview/data";

export function OverviewProjects() {
  return (
    <Card title="Projects" action={<LinkText href="/projects" size="xs" weight="semibold">View all projects</LinkText>}>
      <ul className="tui-flex tui-flex-col tui-gap-4">
        {overviewProjects.map((p) => (
          <li key={p.name} className="tui-flex tui-items-center tui-gap-3">
            <div className={`tui-w-9 tui-h-9 tui-rounded-lg tui-text-white tui-flex tui-items-center tui-justify-center tui-shrink-0 ${p.iconBg}`}>
              <Icon name={p.icon} size="xl" />
            </div>
            <div className="tui-w-40 tui-min-w-0 tui-shrink-0">
              <Text as="div" size="sm" weight="semibold" className="tui-truncate">{p.name}</Text>
              <Text as="div" size="2xs" color="secondary" className="tui-truncate">{p.sub}</Text>
            </div>
            <div className="tui-flex-1 tui-min-w-0 tui-hidden md:tui-block">
              <div className="tui-flex tui-justify-between tui-mb-1">
                <Text size="xs" weight="semibold">{p.progress}%</Text>
                <Text size="2xs" color="secondary">{p.tasks}</Text>
              </div>
              <Progress value={p.progress} label={`${p.name} progress`} />
            </div>
            <div className="tui-hidden lg:tui-flex tui-gap-1">{p.team.map((m) => <Avatar key={m} initials={m} />)}</div>
            <Text size="2xs" color="secondary" className="tui-hidden xl:tui-block tui-w-24 tui-shrink-0">{p.due}</Text>
            <Tag label={p.status} intent={p.intent} size="sm" />
          </li>
        ))}
      </ul>
    </Card>
  );
}
