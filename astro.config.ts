import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import db from "@astrojs/db";
import vercel from "@astrojs/vercel/serverless";
import auth from "auth-astro";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), db(), auth(), react()],
  build: {
    inlineStylesheets: "always"
  },
  compressHTML: true,
  prefetch: true,
  devToolbar: {
    enabled: false
  },
  output: 'server',
  adapter: vercel(),
  vite: {
    build: {
      cssMinify: "lightningcss"
    },
    ssr: {
      noExternal: ["path-to-regexp"]
    },
    assetsInclude: ["**/*.glb","**/*.gltf"]
  }
});