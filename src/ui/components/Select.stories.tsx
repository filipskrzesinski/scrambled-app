import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { FeatherClock } from "@subframe/core";
import { Select } from "./Select";

const timezones = (
  <>
    <Select.Item value="pt">Pacific Time (PT)</Select.Item>
    <Select.Item value="mt">Mountain Time (MT)</Select.Item>
    <Select.Item value="ct">Central Time (CT)</Select.Item>
    <Select.Item value="et">Eastern Time (ET)</Select.Item>
  </>
);

const meta = {
  component: Select,
  tags: ["ai-generated"],
  parameters: { layout: "padded" },
  args: {
    placeholder: "Select a time zone",
    children: timezones,
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = { args: { value: "pt" } };

export const WithLabelAndHelpText: Story = {
  args: {
    label: "Time zone",
    helpText: "Used for reservation times.",
  },
};

export const WithIcon: Story = { args: { icon: <FeatherClock /> } };

export const Filled: Story = { args: { variant: "filled" } };

export const Error: Story = { args: { error: true } };

export const Disabled: Story = { args: { disabled: true } };

export const OpensOnClick: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"));
    // Options render in a portal outside the story canvas.
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText("Pacific Time (PT)")).toBeVisible();
  },
};
