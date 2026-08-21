import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./Badge";

const meta = {
  component: Badge,
  tags: ["ai-generated"],
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { args: { children: "Pending" } };

export const Success: Story = {
  args: { variant: "success", children: "Confirmed" },
};

export const Error: Story = {
  args: { variant: "error", children: "Cancelled" },
};

export const Notice: Story = {
  args: { variant: "notice", children: "3 pending" },
};

export const Reservation: Story = {
  args: { variant: "reservation", children: "Reservation" },
};

export const Beta: Story = { args: { variant: "beta", children: "Beta" } };
