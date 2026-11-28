import { Header } from "@/shared/layout/Header";
import { Avatar } from "@/shared/components/Avatar";
import { Card } from "@/shared/components/Card";
import { Progress } from "@/shared/components/Progress";
import { Tag, Text } from "@/shared/ui";
import { projects } from "@/features/projects/data";

export function ProjectsPage() {
  return (
    <>
      <Header title="Projects" subtitle="Track progress across your projects" searchPlaceholder="Search projects" />
      <main className="tui-grid tui-grid-cols-1 md:tui-grid-cols-2 xl:tui-grid-cols-3 tui-gap-4 tui-p-4 md:tui-px-6">
        {projects.map((p) => (
          <Card key={p.name}>
            <div className="tui-flex tui-items-start tui-justify-between tui-gap-2">
              <Text as="h2" size="md" weight="semibold">{p.name}</Text>
              <Tag label={p.status} intent={p.intent} size="sm" />
            </div>
            <Text as="p" size="xs" color="secondary" className="tui-mt-1 tui-mb-3">{p.desc}</Text>
            <div className="tui-flex tui-items-center tui-gap-2 tui-mb-3">
              <Progress value={p.progress} label={`${p.name} progress`} />
              <Text size="2xs" weight="semibold">{p.progress}%</Text>
            </div>
            <div className="tui-flex tui-items-center tui-justify-between">
              <div className="tui-flex tui-gap-1">{p.team.map((m) => <Avatar key={m} initials={m} />)}</div>
              <Text size="xs" color="secondary">Due {p.due}</Text>
            </div>
          </Card>
        ))}
      </main>
    </>
  );
}
