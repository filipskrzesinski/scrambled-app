import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatherArrowLeft, FeatherPlus } from "@subframe/core";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { PageHeader } from "./PageHeader";

const meta = {
  component: PageHeader,
  tags: ["ai-generated"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Guests",
    rightSlot: (
      <Button variant="primary" icon={<FeatherPlus />}>
        Add guest
      </Button>
    ),
  },
};

export const WithBackButton: Story = {
  args: {
    leftSlot: (
      <IconButton
        variant="tertiary"
        icon={<FeatherArrowLeft />}
        aria-label="Back"
      />
    ),
    title: "Guest profile",
  },
};

export const TitleOnly: Story = { args: { title: "Settings" } };
