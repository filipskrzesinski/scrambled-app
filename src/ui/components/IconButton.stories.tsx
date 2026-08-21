import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatherMoreHorizontal } from "@subframe/core";
import { IconButton } from "./IconButton";

const meta = {
  component: IconButton,
  tags: ["ai-generated"],
  args: {
    icon: <FeatherMoreHorizontal />,
    "aria-label": "More actions",
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Secondary: Story = {};

export const Primary: Story = { args: { variant: "primary" } };

export const Tertiary: Story = { args: { variant: "tertiary" } };

export const Destructive: Story = {
  args: { variant: "primary-destructive" },
};

export const Small: Story = { args: { size: "small" } };

export const Large: Story = { args: { size: "large" } };

export const Loading: Story = { args: { loading: true } };

export const Disabled: Story = { args: { disabled: true } };
