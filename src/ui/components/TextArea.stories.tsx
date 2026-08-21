import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextArea } from "./TextArea";

const meta = {
  component: TextArea,
  tags: ["ai-generated"],
  parameters: { layout: "padded" },
  args: {
    children: (
      <TextArea.Input placeholder="Tell guests about your restaurant..." />
    ),
  },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabel: Story = {
  args: {
    label: "Description",
    helpText: "Shown on your public profile.",
  },
};

export const Filled: Story = { args: { variant: "filled" } };

export const Error: Story = {
  args: {
    label: "Description",
    error: true,
    helpText: "A description is required.",
  },
};
