import { Header } from "@/shared/layout/Header";
import { Card } from "@/shared/components/Card";
import { Tag, Text } from "@/shared/ui";
import { calendarEvents } from "@/features/calendar/data";

export function CalendarPage() {
  return (
    <>
      <Header title="Calendar" subtitle="Your schedule for the week of Aug 18" searchPlaceholder="Search events" />
      <main className="tui-p-4 md:tui-px-6">
        <Card title="This week">
          <ul>
            {calendarEvents.map((e) => (
              <li key={e.title} className="tui-flex tui-items-center tui-gap-4 tui-py-3 tui-border-b-1 tui-border-coal-200 last:tui-border-b-0">
                <div className="tui-w-14 tui-text-center">
                  <Text as="div" size="xs" color="secondary">{e.day}</Text>
                  <Text as="div" size="sm" weight="semibold">{e.date}</Text>
                </div>
                <div className="tui-flex-1 tui-min-w-0">
                  <Text as="div" size="sm" weight="medium">{e.title}</Text>
                  <Text as="div" size="xs" color="secondary">{e.time}</Text>
                </div>
                <Tag label={e.tag} intent={e.intent} size="sm" />
              </li>
            ))}
          </ul>
        </Card>
      </main>
    </>
  );
}
