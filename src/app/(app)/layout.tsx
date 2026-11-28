import { Sidebar } from "@/shared/layout/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tui-flex tui-min-h-screen">
      <Sidebar />
      <div className="tui-flex-1 tui-min-w-0 tui-flex tui-flex-col">{children}</div>
    </div>
  );
}
