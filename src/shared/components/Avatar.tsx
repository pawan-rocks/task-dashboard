interface AvatarProps {
  initials: string;
  label?: string;
  size?: "sm" | "md";
}

export function Avatar({ initials, label, size = "sm" }: AvatarProps) {
  const dims = size === "md" ? "tui-w-8 tui-h-8 tui-text-xs" : "tui-w-5 tui-h-5 tui-text-3xs";
  return (
    <span
      title={label}
      className={`tui-inline-flex tui-items-center tui-justify-center tui-rounded-full tui-bg-indigo-100 tui-text-indigo-700 tui-font-semibold tui-shrink-0 ${dims}`}
    >
      {initials}
    </span>
  );
}
