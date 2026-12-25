import type { Meta, StoryObj } from "@storybook/react-vite";
import { Features, Header, Pricing } from "./app";
import { getPageContent } from "./content";

const meta = {
  args: {
    page: getPageContent("en"),
  },
  component: Pricing,
  tags: ["autodocs"],
  title: "Landing/Sections",
} satisfies Meta<typeof Pricing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PricingEnglish: Story = {};

export const PricingChinese: Story = {
  args: {
    page: getPageContent("zh"),
  },
};

export const FeaturesSection: Story = {
  render: (args) => <Features page={args.page} />,
};

export const HeaderSection: Story = {
  render: (args) => <Header page={args.page} />,
};
