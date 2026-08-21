import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Accordion } from "./Accordion";

const trigger = (
  <div className="flex w-full items-center gap-2 px-4 py-3">
    <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-primary-text">
      Opening hours
    </span>
    <Accordion.Chevron />
  </div>
);

const content = (
  <div className="flex w-full flex-col items-start gap-1 px-4 pb-4">
    <span className="text-body font-body text-secondary-text">
      Tuesday to Sunday, 8am until 3pm.
    </span>
  </div>
);

const meta = {
  component: Accordion,
  tags: ["ai-generated"],
  parameters: { layout: "padded" },
  args: { trigger, children: content },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Opening hours"));
    await expect(await canvas.findByText(/8am until 3pm/i)).toBeVisible();
  },
};

export const Open: Story = { args: { open: true } };
