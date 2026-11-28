import { Button, Input, Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Avatar } from "@/shared/components/Avatar";

interface HeaderProps {
  title: string;
  subtitle: string;
  searchPlaceholder?: string;
  /** Show the Filter and Add Task buttons (tasks page only). */
  showTaskActions?: boolean;
}

export function Header({ title, subtitle, searchPlaceholder = "Search", showTaskActions = false }: HeaderProps) {
  return (
    <header className="tui-flex tui-items-center tui-justify-between tui-gap-4 tui-px-6 tui-py-4 tui-bg-white tui-border-b-1 tui-border-coal-200">
      <div>
        <Text as="h1" size="xl" weight="bold">{title}</Text>
        <Text as="p" size="xs" color="secondary">
          {subtitle}
        </Text>
      </div>
      <div className="tui-flex tui-items-center tui-gap-3">
        <div className="tui-hidden md:tui-block tui-w-[280px]">
          <Input
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            leadingIcon={<Icon name="search" size="sm" />}
          />
        </div>
        {showTaskActions && (
          <>
            <Button variant="outline" size="md" leadingIcon={<Icon name="filter_list" />}>
              Filter
            </Button>
            <Button intent="indigo" size="md" leadingIcon={<Icon name="add" />}>
              Add Task
            </Button>
          </>
        )}
        <Icon name="notifications" size="xl" className="tui-text-coal-600" />
        <Avatar initials="AJ" label="Alex Johnson" size="md" />
      </div>
    </header>
  );
}
