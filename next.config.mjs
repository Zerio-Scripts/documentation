import nextra from "nextra";
import { redirects } from "./docs-redirects.mjs";

const withNextra = nextra({
  theme: "nextra-theme-docs",
  themeConfig: "./theme.config.tsx"
});

// Every page now lives in the store, under /docs
export default withNextra({
  redirects: async () => redirects
});
