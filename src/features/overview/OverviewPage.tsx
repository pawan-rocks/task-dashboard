import { Header } from "@/shared/layout/Header";
import { Text } from "@/shared/ui";
import { OverviewKpis } from "@/features/overview/components/OverviewKpis";
import { ProjectPerformance } from "@/features/overview/components/ProjectPerformance";
import { RecentActivity } from "@/features/overview/components/RecentActivity";
import { OverviewProjects } from "@/features/overview/components/OverviewProjects";
import { WorkflowAutomation } from "@/features/overview/components/WorkflowAutomation";

export function OverviewPage() {
  return (
    <>
      <Header title="Overview" subtitle="A snapshot of your workspace" searchPlaceholder="Search anything..." />
      <main className="tui-flex tui-flex-col tui-gap-4 tui-p-4 md:tui-px-6">
        <div>
          <Text as="h2" size="3xl" weight="bold">Good morning, Daniel</Text>
          <Text as="p" size="sm" color="secondary">Here&apos;s what&apos;s happening across your workspace today.</Text>
        </div>
        <OverviewKpis />
        <div className="tui-grid tui-grid-cols-1 xl:tui-grid-cols-3 tui-gap-4">
          <div className="xl:tui-col-span-2 tui-min-w-0"><ProjectPerformance /></div>
          <div className="tui-min-w-0"><RecentActivity /></div>
        </div>
        <div className="tui-grid tui-grid-cols-1 xl:tui-grid-cols-3 tui-gap-4">
          <div className="xl:tui-col-span-2 tui-min-w-0"><OverviewProjects /></div>
          <div className="tui-min-w-0"><WorkflowAutomation /></div>
        </div>
      </main>
    </>
  );
}
