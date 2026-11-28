import type { Intent } from "@/shared/ui";

export const projects: { name: string; desc: string; progress: number; status: string; intent: Intent; due: string; team: string[] }[] = [
  { name: "Website Redesign", desc: "New marketing site and design system", progress: 72, status: "On track", intent: "success", due: "Sep 12", team: ["AJ", "SM", "MC"] },
  { name: "Mobile App", desc: "iOS and Android client for customers", progress: 45, status: "At risk", intent: "warning", due: "Oct 03", team: ["MC", "ED"] },
  { name: "Brand Refresh", desc: "Logo, color and typography update", progress: 90, status: "On track", intent: "success", due: "Aug 28", team: ["SM", "ED"] },
  { name: "API Platform", desc: "Public REST API and developer docs", progress: 30, status: "Planning", intent: "info", due: "Nov 15", team: ["AJ", "MC"] },
];
