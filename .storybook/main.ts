import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp"
  ],
  "framework": "@storybook/react-vite",
  // Storybook takes the first favicon.svg it finds in a static dir as its tab
  // icon, so this gives it the Yet wordmark the doc site and apps use.
  "staticDirs": ["../public"],
  // The Storybook MCP's `get-documentation` reads props from the components
  // manifest. Its default reader (react-docgen) failed on 48 of 100 entries —
  // every file importing tailwind-variants, whose package `exports` it cannot
  // resolve — so those components went out with no props at all. This reader
  // uses the TypeScript compiler, finds props on all 90 components, and drops
  // the inherited DOM attributes. It changes only the manifest: Controls and
  // the docs pages still use the default reader.
  "features": { "experimentalReactComponentMeta": true }
};
export default config;