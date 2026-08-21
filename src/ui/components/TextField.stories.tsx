import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatherSearch } from "@subframe/core";
import { TextField } from "./TextField";

const meta = {
  component: TextField,
  tags: ["ai-generated"],
  parameters: { layout: "padded" },
  args: {
    children: <TextField.Input placeholder="Beit Rima" />,
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
  args: {
    size: "large",
    children: <TextField.Input size="large" placeholder="Beit Rima" />,
  },
};

export const Error: Story = { args: { error: true } };

export const Disabled: Story = {
  args: {
    disabled: true,
    children: <TextField.Input placeholder="Beit Rima" disabled={true} />,
  },
};

export const WithSearchIcon: Story = {
  args: {
    children: (
      <>
        <TextField.IconSlot icon={<FeatherSearch />} />
        <TextField.Input type="search" placeholder="Search guests" />
      </>
    ),
  },
};

export const WithPrefixAndSuffix: Story = {
  args: {
    children: (
      <>
        <TextField.Prefix>$</TextField.Prefix>
        <TextField.Input type="number" placeholder="0" />
        <TextField.Suffix>USD</TextField.Suffix>
      </>
    ),
  },
};
