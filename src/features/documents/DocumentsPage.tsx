import { Header } from "@/shared/layout/Header";
import { Card } from "@/shared/components/Card";
import { Icon } from "@/shared/components/Icon";
import { Text } from "@/shared/ui";
import { documents } from "@/features/documents/data";

export function DocumentsPage() {
  return (
    <>
      <Header title="Documents" subtitle="Files shared with your workspace" searchPlaceholder="Search documents" />
      <main className="tui-p-4 md:tui-px-6">
        <Card title="Recent files">
          <ul>
            {documents.map((d) => (
              <li key={d.name} className="tui-flex tui-items-center tui-gap-3 tui-py-3 tui-border-b-1 tui-border-coal-200 last:tui-border-b-0">
                <div className="tui-w-9 tui-h-9 tui-rounded-lg tui-bg-indigo-100 tui-text-indigo-600 tui-flex tui-items-center tui-justify-center">
                  <Icon name={d.icon} size="xl" />
                </div>
                <div className="tui-flex-1 tui-min-w-0">
                  <Text as="div" size="sm" weight="medium" className="tui-truncate">{d.name}</Text>
                  <Text as="div" size="xs" color="secondary">{d.owner} · Updated {d.updated}</Text>
                </div>
                <Text size="xs" color="secondary">{d.size}</Text>
              </li>
            ))}
          </ul>
        </Card>
      </main>
    </>
  );
}
