import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { FeatherPlus } from "@subframe/core";
import { Button } from "./Button";

const meta = {
  component: Button,
  tags: ["ai-generated"],
  args: { children: "Add guest" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Secondary: Story = {};

export const Primary: Story = { args: { variant: "primary" } };

export const Tertiary: Story = { args: { variant: "tertiary" } };

export const SecondaryOutline: Story = {
  args: { variant: "secondary-outline" },
};

export const Destructive: Story = {
  args: { variant: "primary-destructive", children: "Remove guest" },
};

export const Live: Story = {
  args: { variant: "primary-live", children: "Start service" },
};

export const Reservation: Story = {
  args: { variant: "primary-reservation", children: "Book table" },
};

export const WithIcon: Story = {
  args: { variant: "primary", icon: <FeatherPlus /> },
};

export const Large: Story = { args: { size: "large" } };

export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvas }) => {
    // The label is swapped out for the spinner while loading.
    await expect(canvas.getByText("Add guest")).not.toBeVisible();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: /add guest/i })
    ).toBeDisabled();
  },
};

export const CssCheck: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: /add guest/i });
    // Default secondary variant uses bg-neutral-container-emphasis from
    // src/ui/theme.css — fails if Tailwind/global CSS did not load.
    await expect(getComputedStyle(button).backgroundColor).toBe(
      "rgb(237, 233, 228)"
    );
  },
};
