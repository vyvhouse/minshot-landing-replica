import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  viteFinal(viteConfig) {
    const rollupOptions = viteConfig.build?.rollupOptions;
    if (rollupOptions && !Array.isArray(rollupOptions)) {
      const { input: _ignoredInput, ...restRollup } = rollupOptions;
      return {
        ...viteConfig,
        build: {
          ...viteConfig.build,
          rollupOptions: restRollup,
        },
      };
    }
    return viteConfig;
  },
};

export default config;
