"use client";

import { useState } from "react";
import { Checkbox, LinkText, Tag, Text } from "@/shared/ui";
import { Card } from "@/shared/components/Card";
import { todayTasks } from "@/features/tasks/data";

export function TodayTasks() {
  const [done, setDone] = useState<Record<string, boolean>>(
    Object.fromEntries(todayTasks.map((t) => [t.id, t.done])),
  );

  return (
    <Card title="Today's Tasks" action={<LinkText href="#" size="xs" weight="semibold">View All</LinkText>}>
      {todayTasks.map((t) => (
        <div key={t.id} className="tui-flex tui-items-center tui-justify-between tui-gap-3 tui-py-1">
          <div className="tui-flex tui-items-center tui-gap-2">
            <Checkbox
              checked={done[t.id]}
              size="xs"
              onChange={(e) => setDone((d) => ({ ...d, [t.id]: e.target.checked }))}
              aria-label={t.title}
              intent="indigo"
            />
            <Text size="xs">{t.title}</Text>
          </div>
          <div className="tui-flex tui-items-center tui-gap-2">
            <Tag label={t.tag} intent={t.intent} size="xs" />
            <Text size="2xs" color="secondary">{t.time}</Text>
          </div>
        </div>
      ))}
    </Card>
  );
}
