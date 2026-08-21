import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Avatar } from "./Avatar";

const AVATAR_URL =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop";

const meta = {
  component: Avatar,
  tags: ["ai-generated"],
  args: { children: "SM" },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithImage: Story = { args: { image: AVATAR_URL } };

export const Initials: Story = {};

export const Small: Story = { args: { size: "small" } };

export const XLarge: Story = { args: { size: "x-large", image: AVATAR_URL } };

export const Square: Story = { args: { square: true, image: AVATAR_URL } };
