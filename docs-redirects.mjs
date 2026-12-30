// Redirects from docs.zerio-scripts.com to /docs in the store.
// Copied from scripts/docs/old-site-redirects.mjs in the store's repository,
// where `pnpm test:docs` checks it against every old page. Change both.
// Query strings are kept by Next.js, #hashes by the browser.
const STORE = "https://store.zerio-scripts.com";

// Folders and old addresses that lead straight to a page, instead of redirecting twice
const EXACT = {
  "/": "/docs",
  "/index": "/docs",
  "/radio": "/docs/radio/description",
  "/radio/v2": "/docs/radio/v2/description",
  "/radio/v3": "/docs/radio/installationguide",
  "/chat": "/docs/chat/description",
  "/garage": "/docs/garage/description",
  "/bossmenu": "/docs/bossmenu/description",
  "/multijobs": "/docs/multijobs/description",
  "/cardealer": "/docs/cardealer/description",
  "/dispatch": "/docs/dispatch/description",
  "/invoice": "/docs/invoice/description",
  "/parking": "/docs/parking/description",
  "/characters": "/docs/characters/description",
  "/crafting": "/docs/crafting/description",
  // Printed or linked by released scripts, although these pages never existed or are gone
  "/zerio-dispatch": "/docs/dispatch/description",
  "/common-issues/introduction": "/docs/commonissues",
  // Pause Menu's pages are not in the docs yet
  "/pausemenu": "/docs",
  "/pausemenu/:path*": "/docs",
  "/logo.png": "/icon.png",
  "/favicon.ico": "/favicon.ico"
};

export const redirects = [
  ...Object.entries(EXACT).map(([source, path]) => ({
    source,
    destination: STORE + path,
    // Pause Menu's own pages will replace this one
    permanent: !source.startsWith("/pausemenu")
  })),
  {
    source: "/radio/v3/:path*",
    destination: `${STORE}/docs/radio/:path*`,
    permanent: true
  },
  // Every page and file (/eggs/egg-zerio-voice.json too) keeps its path under /docs
  {
    source: "/:path((?!_next/).*)",
    destination: `${STORE}/docs/:path`,
    permanent: true
  }
];
