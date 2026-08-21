import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import * as SubframeCore from "@subframe/core";
import {
  FeatherCalendar,
  FeatherEdit2,
  FeatherGift,
  FeatherMoreHorizontal,
  FeatherUser,
} from "@subframe/core";
import { DropdownMenu } from "./DropdownMenu";
import { IconButton } from "./IconButton";

const items = (
  <DropdownMenu>
    <DropdownMenu.DropdownItem icon={<FeatherUser />}>
      View profile
    </DropdownMenu.DropdownItem>
    <DropdownMenu.DropdownItem icon={<FeatherCalendar />}>
      New reservation
    </DropdownMenu.DropdownItem>
    <DropdownMenu.DropdownItem icon={<FeatherGift />}>
      Offer comp
    </DropdownMenu.DropdownItem>
    <DropdownMenu.DropdownDivider />
    <DropdownMenu.DropdownItem icon={<FeatherEdit2 />}>
      Edit
    </DropdownMenu.DropdownItem>
  </DropdownMenu>
);

const meta = {
  component: DropdownMenu,
  tags: ["ai-generated"],
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  render: () => (
    <SubframeCore.DropdownMenu.Root defaultOpen={true}>
      <SubframeCore.DropdownMenu.Trigger asChild={true}>
        <IconButton
          size="small"
          icon={<FeatherMoreHorizontal />}
          aria-label="Guest actions"
        />
      </SubframeCore.DropdownMenu.Trigger>
      <SubframeCore.DropdownMenu.Portal>
        <SubframeCore.DropdownMenu.Content
          side="bottom"
          align="start"
          sideOffset={4}
          asChild={true}
        >
          {items}
        </SubframeCore.DropdownMenu.Content>
      </SubframeCore.DropdownMenu.Portal>
    </SubframeCore.DropdownMenu.Root>
  ),
};

export const OpensFromTrigger: Story = {
  render: () => (
    <SubframeCore.DropdownMenu.Root>
      <SubframeCore.DropdownMenu.Trigger asChild={true}>
        <IconButton
          size="small"
          icon={<FeatherMoreHorizontal />}
          aria-label="Guest actions"
        />
      </SubframeCore.DropdownMenu.Trigger>
      <SubframeCore.DropdownMenu.Portal>
        <SubframeCore.DropdownMenu.Content
          side="bottom"
          align="start"
          sideOffset={4}
          asChild={true}
        >
          {items}
        </SubframeCore.DropdownMenu.Content>
      </SubframeCore.DropdownMenu.Portal>
    </SubframeCore.DropdownMenu.Root>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /guest actions/i })
    );
    // The menu renders in a portal outside the story canvas.
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText("View profile")).toBeVisible();
  },
};
