import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatherUsers } from "@subframe/core";
import { IconWithBackground } from "./IconWithBackground";

const meta = {
  component: IconWithBackground,
  tags: ["ai-generated"],
  args: { icon: <FeatherUsers /> },
} satisfies Meta<typeof IconWithBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const XSmall: Story = {};

export const Medium: Story = { args: { size: "medium" } };

export const Large: Story = { args: { size: "large" } };

export const XLarge: Story = { args: { size: "x-large" } };

export const Square: Story = { args: { size: "large", square: true } };
