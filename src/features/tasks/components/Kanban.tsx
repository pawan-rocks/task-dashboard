"use client";

import { useState } from "react";
import { Button, Dropdown, Tag, Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Card } from "@/shared/components/Card";
import { columns, type Column } from "@/features/tasks/data";
import { Avatar } from "@/shared/components/Avatar";

type Sort = "priority" | "due" | "title";

const sortOptions = [
  { value: "priority", label: "Sort: Priority" },
  { value: "due", label: "Sort: Due date" },
  { value: "title", label: "Sort: Title" },
];
function sortTasks(tasks: Column["tasks"], sort: Sort) {
  const copy = [...tasks];
  if (sort === "title") copy.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "due") copy.sort((a, b) => a.due.localeCompare(b.due, undefined, { numeric: true }));
  return copy;
}

export function Kanban() {
  const [sort, setSort] = useState<Sort>("priority");

  return (
    <Card
      title="My Tasks (Kanban)"
      action={
        <div className="tui-w-48">
          <Dropdown
            aria-label="Sort tasks"
            size="sm"
            value={sort}
            options={sortOptions}
            onChange={(v) => v && setSort(v as Sort)}
          />
        </div>
      }
    >
      <div className="tui-grid tui-grid-cols-1 sm:tui-grid-cols-2 lg:tui-grid-cols-4 tui-gap-3">
        {columns.map((col) => (
          <div key={col.id} className={`tui-rounded-lg tui-overflow-hidden ${col.contentBg || "tui-bg-white"} tui-border-1 ${col.borderBg || "tui-border-coal-200"}`}>
            <div className={`tui-flex tui-justify-between tui-items-center tui-px-3 tui-py-2 tui-text-sm tui-font-semibold ${col.headerBg} tui-border-b-1 ${col.borderBg || "tui-border-coal-200"}`}>
              <span>{col.title}</span>
              <Text size="xs">{col.count}</Text>
            </div>
            <div className="tui-flex tui-flex-col tui-gap-2 tui-p-2">
              {sortTasks(col.tasks, sort).map((task) => (
                <article
                  key={task.id}
                  className="tui-flex tui-flex-col tui-gap-2 tui-px-3 tui-py-2 tui-bg-white tui-rounded-md tui-border-1 tui-border-coal-200"
                >
                  <div className="tui-flex tui-items-center tui-gap-2 tui-text-xs tui-font-semibold">
                    <span className={`tui-w-2 tui-h-2 tui-rounded-full tui-shrink-0 ${task.dot}`} />
                    {task.title}
                  </div>
                  <div>
                    <Tag label={task.tag} intent={task.tagIntent} size="sm" />
                  </div>
                  <div className="tui-flex tui-justify-between tui-items-center">
                    <Text size="2xs" color="secondary">{task.due}</Text>
                    <Avatar initials={task.assignee} />
                  </div>
                </article>
              ))}
              <Button variant="plain" size="sm" intent="indigo" fullWidth leadingIcon={<Icon name="add" />}>
                Add Task
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
