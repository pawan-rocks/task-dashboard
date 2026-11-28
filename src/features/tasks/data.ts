import type { Intent } from "@/shared/ui";

export type ColumnId = "todo" | "progress" | "review" | "done";
export type Priority = "High" | "Medium" | "Low";

export interface Task {
  id: string;
  title: string;
  tag: string;
  tagIntent: Intent;
  due: string;
  assignee: string;
  /** tui-bg-* class for the status dot */
  dot: string;
}

export interface Column {
  id: ColumnId;
  title: string;
  count: number;
  /** tui-bg-* class for the column header */
  headerBg: string;
  contentBg: string;
  borderBg: string;
  tasks: Task[];
}

const t = (
  id: string,
  title: string,
  tag: string,
  tagIntent: Intent,
  due: string,
  assignee: string,
  dot: string,
): Task => ({ id, title, tag, tagIntent, due, assignee, dot });

export const columns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    count: 8,
    headerBg: "tui-bg-brand-tertiary-100",
    contentBg:"tui-bg-brand-tertiary-50",
    borderBg: "tui-border-brand-tertiary-200",
    tasks: [
      t("1", "Design Homepage", "Design", "info", "Aug 19", "AJ", "tui-bg-danger-500"),
      t("2", "Prepare Wireframe", "UI/UX", "indigo", "Aug 17", "SM", "tui-bg-warning-500"),
      t("3", "Client Requirements", "Research", "success", "Aug 18", "MC", "tui-bg-indigo-500"),
      t("4", "Setup Style Guide", "Design", "info", "Aug 22", "ED", "tui-bg-info-500"),
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    count: 5,
    headerBg: "tui-bg-warning-100",
    contentBg:"tui-bg-warning-50",
    borderBg: "tui-border-warning-200",
    tasks: [
      t("5", "Dashboard UI", "Interface", "info", "Aug 18", "AJ", "tui-bg-danger-500"),
      t("6", "Mobile Layout", "UI/UX", "indigo", "Aug 17", "SM", "tui-bg-warning-500"),
      t("7", "Design System", "Design", "info", "Aug 20", "MC", "tui-bg-success-500"),
      t("8", "API Integration", "Development", "warning", "Aug 23", "ED", "tui-bg-info-500"),
    ],
  },
  {
    id: "review",
    title: "In Review",
    count: 3,
    headerBg: "tui-bg-info-100",
    contentBg:"tui-bg-info-50",
    borderBg: "tui-border-info-200",
    tasks: [
      t("9", "Landing Page", "Review", "indigo", "Aug 15", "SM", "tui-bg-success-500"),
      t("10", "Mobile Prototype", "Prototype", "indigo", "Aug 17", "AJ", "tui-bg-warning-500"),
      t("11", "Logo Revision", "Branding", "warning", "Aug 20", "MC", "tui-bg-info-500"),
    ],
  },
  {
    id: "done",
    title: "Done",
    count: 12,
    headerBg: "tui-bg-success-100",
    contentBg:"tui-bg-success-50",
    borderBg: "tui-border-success-200",
    tasks: [
      t("12", "User Research", "Research", "success", "Aug 12", "ED", "tui-bg-success-500"),
      t("13", "Sitemap Structure", "Planning", "success", "Aug 11", "SM", "tui-bg-success-500"),
      t("14", "Color System", "Design", "info", "Aug 10", "AJ", "tui-bg-success-500"),
      t("15", "Typography Setup", "Design", "info", "Aug 9", "MC", "tui-bg-success-500"),
    ],
  },
];

export const stats = [
  { label: "Total Task", value: 48, note: "↑ 8 this week", noteColor: "success", icon: "fact_check", iconBg: "tui-bg-info-100", iconColor: "tui-text-info-600" },
  { label: "In Progress", value: 16, note: "↓ due today", noteColor: "warning", icon: "monitoring", iconBg: "tui-bg-success-100", iconColor: "tui-text-success-600" },
  { label: "Completed", value: 24, note: "↑ 12 this week", noteColor: "success", icon: "task_alt", iconBg: "tui-bg-indigo-100", iconColor: "tui-text-indigo-600" },
] as const;

export const completion = [
  { name: "To Do", y: 28, tone: "brandTertiary200" },
  { name: "In Progress", y: 18, tone: "warning500" },
  { name: "In Review", y: 11, tone: "info500" },
  { name: "Done", y: 43, tone: "success500" },
] as const;

export const todayTasks = [
  { id: "a", title: "Design Homepage", tag: "Design", intent: "info", time: "9:00 AM", done: true },
  { id: "b", title: "Update Components", tag: "Design", intent: "info", time: "10:30 AM", done: true },
  { id: "c", title: "Review Prototype", tag: "Review", intent: "indigo", time: "1:00 PM", done: false },
  { id: "d", title: "Review Dashboard", tag: "Review", intent: "indigo", time: "2:00 PM", done: false },
  { id: "e", title: "Client Meeting", tag: "Meeting", intent: "warning", time: "3:15 PM", done: false },
  { id: "f", title: "Send Invoice", tag: "Finance", intent: "success", time: "4:30 PM", done: false },
] as const;

export const upcoming: { date: string; title: string; priority: Priority }[] = [
  { date: "Aug 14", title: "Design Homepage", priority: "High" },
  { date: "Aug 15", title: "Client Meeting", priority: "Medium" },
  { date: "Aug 17", title: "Review Prototype", priority: "Low" },
];

export type ActivityTone = "info" | "success" | "indigo" | "danger";
export const timeline: { time: string; who: string; initials: string; text: string; ago: string; icon: string; tone: ActivityTone }[] = [
  { time: "09:20", who: "Alex", initials: "AJ", text: "moved “Dashboard UI” → In Progress", ago: "2m ago", icon: "arrow_forward", tone: "info" },
  { time: "10:15", who: "Sarah", initials: "SM", text: "completed “wireframe”", ago: "15m ago", icon: "check", tone: "success" },
  { time: "11:40", who: "Mike", initials: "MC", text: "added comment to “Mobile App Layout”", ago: "30m ago", icon: "chat_bubble", tone: "indigo" },
  { time: "13:10", who: "Emma", initials: "ED", text: "changed Priority → High", ago: "1h ago", icon: "flag", tone: "danger" },
];

export const workload = [
  { name: "Alex Johnson", initials: "AJ", pct: 80 },
  { name: "Sarah Miller", initials: "SM", pct: 65 },
  { name: "Mike Chen", initials: "MC", pct: 48 },
  { name: "Emma Davis", initials: "ED", pct: 72 },
];

export const priorities = [
  { label: "High", count: 6, text: "tui-text-danger-700", tone: "danger500" },
  { label: "Medium", count: 14, text: "tui-text-warning-700", tone: "warning500" },
  { label: "Low", count: 28, text: "tui-text-info-700", tone: "brandBlue600" },
] as const;
