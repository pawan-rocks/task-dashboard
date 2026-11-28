import type { Intent } from "@/shared/ui";

export const overviewKpis = [
  { label: "Active Projects", value: "24", change: "12.4%", icon: "folder", spark: [12, 14, 13, 16, 15, 18, 17, 20, 24] },
  { label: "Tasks Completed", value: "1,284", change: "18.7%", icon: "task_alt", spark: [8, 10, 9, 13, 12, 15, 17, 16, 20] },
  { label: "Team Productivity", value: "86%", change: "6.2%", icon: "monitoring", spark: [70, 72, 71, 76, 74, 80, 79, 83, 86] },
  { label: "Monthly Revenue", value: "$48,620", change: "14.8%", icon: "attach_money", spark: [30, 33, 32, 37, 36, 41, 40, 45, 48] },
] as const;

export const performance = {
  weekly: {
    categories: ["Mon 12", "Tue 13", "Wed 14", "Thu 15", "Fri 16", "Sat 17", "Sun 18"],
    completed: [42, 60, 58, 72, 84, 80, 90],
    active: [20, 32, 30, 40, 47, 43, 52],
    overdue: [5, 10, 9, 14, 20, 17, 23],
  },
  monthly: {
    categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
    completed: [210, 260, 300, 340],
    active: [120, 150, 170, 190],
    overdue: [30, 40, 45, 52],
  },
} as const;

export const recentActivity = [
  { name: "Sarah", initials: "SM", text: "completed “Homepage UI”", ago: "2 minutes ago" },
  { name: "Daniel", initials: "DC", text: "created a new project “Client Portal”", ago: "1 hour ago" },
  { name: "Michael", initials: "MC", text: "uploaded brand assets", ago: "3 hours ago" },
  { name: "Emma", initials: "ED", text: "commented on “Mobile App”", ago: "5 hours ago" },
  { name: "Alex", initials: "AJ", text: "joined the workspace", ago: "Yesterday" },
] as const;

export const overviewProjects: { name: string; sub: string; icon: string; iconBg: string; progress: number; tasks: string; due: string; team: string[]; status: string; intent: Intent }[] = [
  { name: "Website Redesign", sub: "Web Platform", icon: "language", iconBg: "tui-bg-indigo-600", progress: 78, tasks: "31 / 40 tasks", due: "May 24, 2024", team: ["AJ", "SM", "MC"], status: "In Progress", intent: "info" },
  { name: "Mobile App Launch", sub: "iOS & Android", icon: "smartphone", iconBg: "tui-bg-info-500", progress: 64, tasks: "28 / 44 tasks", due: "May 28, 2024", team: ["MC", "ED", "AJ"], status: "In Progress", intent: "info" },
  { name: "Marketing Automation", sub: "Growth Campaign", icon: "campaign", iconBg: "tui-bg-success-500", progress: 91, tasks: "41 / 45 tasks", due: "May 20, 2024", team: ["SM", "ED", "MC"], status: "On Track", intent: "success" },
  { name: "Brand Identity System", sub: "Design System", icon: "palette", iconBg: "tui-bg-indigo-400", progress: 42, tasks: "8 / 19 tasks", due: "Jun 4, 2024", team: ["ED", "SM"], status: "At Risk", intent: "danger" },
];

export const automationSteps = [
  { label: "When a task is completed", icon: "check_circle" },
  { label: "Notify project manager", icon: "notifications" },
  { label: "Update project status", icon: "sync" },
] as const;
