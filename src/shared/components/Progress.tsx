export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="tui-block tui-w-full tui-h-1_5 tui-rounded-full tui-bg-indigo-100 tui-overflow-hidden"
    >
      <span className="tui-block tui-h-full tui-rounded-full tui-bg-indigo-600" style={{ width: `${value}%` }} />
    </span>
  );
}
