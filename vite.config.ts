// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Deploying to Vercel (a static host), not Cloudflare Workers.
  cloudflare: false,
  // No server functions/loaders are used, so render as a client-side SPA.
  // This prerenders a static index.html shell that Vercel can serve.
  tanstackStart: {
    spa: {
      enabled: true,
    },
  },
});
