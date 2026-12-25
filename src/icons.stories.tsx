import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckIcon, DownloadIcon, FeatureIcon } from "./icons";

const meta = {
  args: {
    name: "capture",
  },
  component: FeatureIcon,
  tags: ["autodocs"],
  title: "UI/Icons",
} satisfies Meta<typeof FeatureIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Capture: Story = {};

export const AllIcons: Story = {
  render: () => (
    <div style={{ alignItems: "center", display: "flex", gap: 16 }}>
      <FeatureIcon name="capture" />
      <FeatureIcon name="annotate" />
      <FeatureIcon name="arrow" />
      <FeatureIcon name="backdrop" />
      <FeatureIcon name="multiCapture" />
      <FeatureIcon name="recent" />
      <DownloadIcon />
      <CheckIcon />
    </div>
  ),
};
