import type { Meta, StoryObj } from "@storybook/react-vite";
import { App } from "./app";

const meta = {
  component: App,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "Landing/App",
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
