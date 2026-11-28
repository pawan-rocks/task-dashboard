import { Header } from "@/shared/layout/Header";
import { Avatar } from "@/shared/components/Avatar";
import { Card } from "@/shared/components/Card";
import { Text } from "@/shared/ui";
import { team } from "@/features/team/data";

export function TeamPage() {
  return (
    <>
      <Header title="Team" subtitle="People in your workspace" searchPlaceholder="Search people" />
      <main className="tui-grid tui-grid-cols-1 md:tui-grid-cols-2 xl:tui-grid-cols-4 tui-gap-4 tui-p-4 md:tui-px-6">
        {team.map((m) => (
          <Card key={m.name}>
            <div className="tui-flex tui-flex-col tui-items-center tui-gap-1 tui-text-center">
              <Avatar initials={m.initials} label={m.name} size="md" />
              <Text as="div" size="sm" weight="semibold">{m.name}</Text>
              <Text as="div" size="xs" color="secondary">{m.role}</Text>
              <Text as="div" size="xs" color="secondary">{m.email}</Text>
              <Text as="div" size="xs" weight="medium" className="tui-mt-2">{m.tasks} open tasks</Text>
            </div>
          </Card>
        ))}
      </main>
    </>
  );
}
