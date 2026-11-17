// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
  ],
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/inter-regular.woff2"],
          },
        ],
      },
    },
    {
      name: "Geist",
      cssVariable: "--font-geist",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["./src/assets/fonts/geist-variable.woff2"],
          },
        ],
      },
    },
    {
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["./src/assets/fonts/geist-mono-variable.woff2"],
          },
        ],
      },
    },
    {
      name: "PP Migra",
      cssVariable: "--font-pp-migra",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/pp-migra-regular.otf"],
          },
        ],
      },
    },
    {
      name: "PP Neue Corp Compact",
      cssVariable: "--font-pp-neue-corp-compact",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 500,
            style: "normal",
            src: ["./src/assets/fonts/pp-neue-corp-compact-medium.otf"],
          },
        ],
      },
    },
    {
      name: "PP Neue Corp Tight",
      cssVariable: "--font-pp-neue-corp-tight",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 800,
            style: "normal",
            src: ["./src/assets/fonts/pp-neue-corp-tight-ultrabold.otf"],
          },
        ],
      },
    },
    {
      name: "Rock Salt",
      cssVariable: "--font-rock-salt",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
