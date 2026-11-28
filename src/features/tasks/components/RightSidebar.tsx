import { CompletionCard } from "./CompletionCard";
import { TodayTasks } from "./TodayTasks";
import { Upcoming } from "./Upcoming";
import { PriorityOverview } from "./PriorityOverview";
/** Right column. On xl+ it is a fixed-width, full-height panel; below xl it stacks under the main content. */
export function RightSidebar() {
  return (
    <aside
      aria-label="Summary"
      className="tui-flex tui-flex-col tui-gap-4 tui-py-4 xl:tui-w-96 xl:tui-shrink-0 xl:tui-h-screen xl:tui-sticky xl:tui-top-0 xl:tui-overflow-y-auto"
    >
      <CompletionCard />
      <TodayTasks />
      <Upcoming />
      <PriorityOverview />
    </aside>
  );
}
