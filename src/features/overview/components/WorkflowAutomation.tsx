import { Fragment } from "react";
import { Pill, Text } from "@/shared/ui";
import { Icon } from "@/shared/components/Icon";
import { Card } from "@/shared/components/Card";
import { automationSteps } from "@/features/overview/data";

export function WorkflowAutomation() {
  return (
    <Card title="Workflow Automation" action={<Pill label="Active" intent="success" size="sm" />}>
      <div className="tui-flex tui-flex-col tui-items-center tui-gap-1">
        {automationSteps.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && <Icon name="arrow_downward" className="tui-text-coal-400" />}
            <div className="tui-w-full tui-flex tui-items-center tui-gap-3 tui-px-3 tui-py-2 tui-rounded-lg tui-border-1 tui-border-coal-200">
              <span className="tui-text-indigo-600"><Icon name={s.icon} size="xl" /></span>
              <Text size="sm" weight="medium">{s.label}</Text>
            </div>
          </Fragment>
        ))}
        <div className="tui-w-full tui-flex tui-items-center tui-justify-between tui-px-3 tui-py-2 tui-mt-2 tui-rounded-lg tui-border-1 tui-border-coal-200">
          <Text size="sm" weight="medium">View automation</Text>
          <Icon name="arrow_forward" />
        </div>
      </div>
    </Card>
  );
}
