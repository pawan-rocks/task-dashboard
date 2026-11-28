export const analyticsStats = [
  { label: "Tasks completed", value: "128", note: "↑ 14% vs last month" },
  { label: "Avg. cycle time", value: "3.2 days", note: "↓ 0.4 days" },
  { label: "On-time delivery", value: "91%", note: "↑ 3%" },
  { label: "Overdue tasks", value: "7", note: "↓ 2 this week" },
] as const;

export const weeklyThroughput = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 15 },
  { label: "Thu", value: 22 },
  { label: "Fri", value: 17 },
] as const;
