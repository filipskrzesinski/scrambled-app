import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect } from "storybook/test";
import { Switch } from "./Switch";

const meta = {
  component: Switch,
  tags: ["ai-generated"],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = { args: { checked: false } };

export const On: Story = { args: { checked: true } };

export const Disabled: Story = { args: { checked: false, disabled: true } };

const ToggleDemo = () => {
  const [checked, setChecked] = useState(false);
  return <Switch checked={checked} onCheckedChange={setChecked} />;
};

export const Toggles: Story = {
  render: () => <ToggleDemo />,
  play: async ({ canvas, userEvent }) => {
    const switchEl = canvas.getByRole("switch");
    await expect(switchEl).toHaveAttribute("aria-checked", "false");
    await userEvent.click(switchEl);
    await expect(switchEl).toHaveAttribute("aria-checked", "true");
  },
};
