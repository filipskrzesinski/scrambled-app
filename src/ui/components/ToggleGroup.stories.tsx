import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { FeatherLayoutGrid, FeatherList } from "@subframe/core";
import { ToggleGroup } from "./ToggleGroup";

const meta = {
  component: ToggleGroup,
  tags: ["ai-generated"],
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IconOnly: Story = {
  render: () => (
    <ToggleGroup defaultValue="gallery">
      <ToggleGroup.Item
        icon={<FeatherLayoutGrid />}
        value="gallery"
        aria-label="Gallery view"
      />
      <ToggleGroup.Item
        icon={<FeatherList />}
        value="list"
        aria-label="List view"
      />
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const listItem = canvas.getByRole("radio", { name: /list view/i });
    await expect(listItem).toHaveAttribute("aria-checked", "false");
    await userEvent.click(listItem);
    await expect(listItem).toHaveAttribute("aria-checked", "true");
  },
};

export const WithLabels: Story = {
  render: () => (
    <ToggleGroup defaultValue="today">
      <ToggleGroup.Item value="today">Today</ToggleGroup.Item>
      <ToggleGroup.Item value="week">This week</ToggleGroup.Item>
      <ToggleGroup.Item value="month">This month</ToggleGroup.Item>
    </ToggleGroup>
  ),
};
