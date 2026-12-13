import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// base is chosen by command so neither dev nor deploy needs manual editing:
//   build ("npm run deploy") -> "./"  relative paths that work in the GitHub
//                                     Pages subfolder (harpbelle.github.io/glissie/)
//   serve ("npm run dev")    -> "/"   plain root, so mobile testing over a
//                                     tunnel (allowedHosts + HMR on 443) works.
export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    // Installable, offline-capable build (the service worker is not used in dev).
    VitePWA({
      // A new deploy installs in the background and is used from the next load.
      // The plain registration script never reloads the page by itself, so an
      // update can't interrupt someone mid-phrase.
      registerType: "autoUpdate",
      injectRegister: "script-defer",
      includeManifestIcons: false, // already matched by globPatterns
      manifest: {
        name: "Glissie",
        short_name: "Glissie",
        description:
          "Find the pedal settings for any harp glissando, scale or chord, and hear it on a sampled concert harp.",
        lang: "en",
        // Relative to the manifest's own URL, so they resolve to /glissie/ on
        // GitHub Pages. Don't add an "id" of "./": ids resolve against the
        // origin, not the subfolder. Left out, it defaults to start_url.
        start_url: "./",
        scope: "./",
        display: "standalone",
        theme_color: "#fafafa",
        background_color: "#fafafa",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          // Same art, padded: Android crops maskable icons to a central circle.
          { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Needed explicitly: with the plain script, a new worker would otherwise
        // wait until every open Glissie tab had been closed. Safe because the
        // whole app is one bundle, so an open page never fetches old chunks.
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ["**/*.{js,css,html,ico,png,woff2}"],
        globIgnores: ["google*.html"], // Search Console verification file
        navigateFallbackDenylist: [/\/google[0-9a-f]+\.html$/],
        // The samples are inlined, so the JS bundle is ~4 MB. Over this limit a
        // file is left out of the precache, which would break offline use.
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
      },
    }),
  ],
  base: command === "build" ? "./" : "/",
  server: {
    allowedHosts: true,
    hmr: {
      clientPort: 443,
    },
  },
}));
