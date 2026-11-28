import type { ReactNode } from "react";
import { Box, Text } from "@/shared/ui";

interface CardProps {
  title?: string;
  action?: ReactNode;
  /** Background color token (e.g. "white", "coal-50") or any CSS color. Defaults to white. */
  bg?: string;
  className?: string;
  children: ReactNode;
}

export function Card({ title, action, bg = "white", className = "", children }: CardProps) {
  return (
    <Box
      as="section"
      p="4"
      rounded="xl"
      bg={bg}
      className={`tui-border-1 tui-border-coal-200 ${className}`}
    >
      {title && (
        <div className="tui-flex tui-items-center tui-justify-between tui-mb-3">
          <Text as="h2" size="md" weight="semibold" className="tui-whitespace-nowrap">
            {title}
          </Text>
          {action}
        </div>
      )}
      {children}
    </Box>
  );
}
