import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
	stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
	addons: ["@storybook/addon-a11y"],
	framework: {
		name: "@storybook/react-vite",
		options: {},
	},
	staticDirs: ["../public"],
	// Storybook copies public/ through staticDirs. Turn off Vite's own copy of the
	// same folder: both write into storybook-static at once and can fail with EEXIST.
	viteFinal: (config) => ({ ...config, publicDir: false }),
};
export default config;
