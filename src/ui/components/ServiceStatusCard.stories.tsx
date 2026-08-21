import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ServiceStatusCard } from "./ServiceStatusCard";

const meta = {
  component: ServiceStatusCard,
  tags: ["ai-generated"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof ServiceStatusCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {
  args: {
    inProgress: true,
    statusLabel: "Service in progress",
    seatedCount: "Seated 42",
    dueIn: "Due in 15m 6",
    avgTime: "Avg 1h 12m",
    tablesBehind: "2 tables behind",
  },
};

export const Upcoming: Story = {
  args: {
    inProgress: false,
    statusLabel: "Dinner starts at 5pm",
    seatedCount: "Seated 0",
    dueIn: "Due in 15m 8",
    avgTime: "Avg 1h 05m",
    tablesBehind: "On pace",
  },
};
