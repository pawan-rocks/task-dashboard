import { Header } from "@/shared/layout/Header";
import { Avatar } from "@/shared/components/Avatar";
import { Card } from "@/shared/components/Card";
import { Pill, Text } from "@/shared/ui";
import { messages } from "@/features/messages/data";

export function MessagesPage() {
  return (
    <>
      <Header title="Messages" subtitle="Conversations with your team" searchPlaceholder="Search messages" />
      <main className="tui-p-4 md:tui-px-6">
        <Card title="Inbox">
          <ul>
            {messages.map((m) => (
              <li key={m.name} className="tui-flex tui-items-center tui-gap-3 tui-py-3 tui-border-b-1 tui-border-coal-200 last:tui-border-b-0">
                <Avatar initials={m.initials} label={m.name} size="md" />
                <div className="tui-flex-1 tui-min-w-0">
                  <Text as="div" size="sm" weight={m.unread ? "semibold" : "medium"}>{m.name}</Text>
                  <Text as="div" size="xs" color="secondary" className="tui-truncate">{m.text}</Text>
                </div>
                <Text size="2xs" color="secondary">{m.time}</Text>
                {m.unread > 0 && <Pill label={String(m.unread)} intent="indigo" size="sm" />}
              </li>
            ))}
          </ul>
        </Card>
      </main>
    </>
  );
}
