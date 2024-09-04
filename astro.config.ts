import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import db from "@astrojs/db";
import vercel from "@astrojs/vercel/serverless";
import auth from "auth-astro";
// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), db(), auth()],
  build: {
    inlineStylesheets: "always"
  },
  compressHTML: true,
  prefetch: true,
  devToolbar: {
    enabled: false
  },
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  vite:{
    build: {
			cssMinify: "lightningcss",
		},
		ssr: {
			noExternal: ["path-to-regexp"],
		}
  }
});
