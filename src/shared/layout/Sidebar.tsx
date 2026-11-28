"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";

const items = [
  ["Overview", "grid_view", "/"],
  ["Projects", "folder", "/projects"],
  ["Tasks", "checklist", "/tasks"],
  ["Calendar", "calendar_month", "/calendar"],
  ["Analytics", "bar_chart", "/analytics"],
  ["Documents", "description", "/documents"],
  ["Messages", "mail", "/messages"],
  ["Team", "group", "/team"],
  ["Settings", "settings", "/settings"],
] as const;

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside
      aria-label="Primary"
      className="tui-hidden lg:tui-flex tui-flex-col tui-gap-1 tui-p-4 tui-bg-white tui-border-r-1 tui-border-coal-200 tui-h-screen tui-sticky tui-top-0"
    >
      <Text as="div" size="lg" weight="bold" className="tui-px-3 tui-pb-4">
        Workspace
      </Text>
      <nav className="tui-flex tui-flex-col tui-gap-1">
        {items.map(([label, icon, href]) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`tui-flex tui-items-center tui-gap-3 tui-px-3 tui-py-2 tui-rounded-md tui-text-sm tui-font-medium tui-no-underline tui-transition-colors tui-outline-none focus-visible:tui-ring-2 ${
                active
                  ? "tui-bg-indigo-600 tui-text-white hover:tui-bg-indigo-700 hover:tui-text-white"
                  : "tui-text-coal-700 hover:tui-bg-indigo-50 hover:tui-text-indigo-700"
              }`}
            >
              <Icon name={icon} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
