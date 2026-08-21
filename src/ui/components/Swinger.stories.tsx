import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { fn } from "storybook/test";
import { Swinger } from "./Swinger";

const meta = {
  component: Swinger,
  tags: ["ai-generated"],
  args: { onSettle: fn() },
} satisfies Meta<typeof Swinger>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { size: 28 } };

export const LargeTilted: Story = { args: { size: 64, defaultAngle: -35 } };

export const Disabled: Story = { args: { disabled: true } };
