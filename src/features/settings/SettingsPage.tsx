import { Header } from "@/shared/layout/Header";
import { Card } from "@/shared/components/Card";
import { Button, Input, Text } from "@/shared/ui";

export function SettingsPage() {
  return (
    <>
      <Header title="Settings" subtitle="Manage your profile and workspace" searchPlaceholder="Search settings" />
      <main className="tui-p-4 md:tui-px-6">
        <Card title="Profile" className="tui-max-w-xl">
          <form className="tui-flex tui-flex-col tui-gap-3">
            <label className="tui-flex tui-flex-col tui-gap-1">
              <Text size="xs" weight="medium">Full name</Text>
              <Input defaultValue="Alex Johnson" aria-label="Full name" />
            </label>
            <label className="tui-flex tui-flex-col tui-gap-1">
              <Text size="xs" weight="medium">Email</Text>
              <Input type="email" defaultValue="alex@example.com" aria-label="Email" />
            </label>
            <div>
              <Button intent="indigo" size="md" type="button">Save changes</Button>
            </div>
          </form>
        </Card>
      </main>
    </>
  );
}
