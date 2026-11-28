import type { Metadata } from "next";
import "material-symbols/outlined.css";
import "@tantuui/tokens/css/base"; // reset + all --tui-* variables
import "@tantuui/tokens/css/utilities"; // tui-* utility classes
import "@tantuui/react/css"; // component styles
import { TantuRuntime } from "@/shared/components/TantuRuntime";

export const metadata: Metadata = {
  title: "Task Dashboard",
  description: "Manage and track your team's work",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="tui-bg-coal-100">
        <TantuRuntime />
        {children}
      </body>
    </html>
  );
}
