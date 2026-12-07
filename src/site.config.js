import { afterBuild } from "./build-hooks.js"

// Only these pages are for search engines: the others are steps of a flow or unlisted.
const INDEXED = new Set(["/", "/waitlist", "/privacy"])

/** @type {import('@inglorious/ssx').SiteConfig} */
export default {
  lang: "en",
  title: "Plenaria",
  meta: {
    viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
    "theme-color": "#14213D",
  },
  // Netlify serves each page from its folder, with the slash.
  trailingSlash: true,
  // Every page in English at the root and in Italian and Romanian under /it/ and /ro/.
  // Visitors go to the language of their browser, then to the one they chose.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "it", "ro"],
    localeDetection: true,
  },
  sitemap: {
    hostname: "https://www.plenaria.eu",
    filter: (page) => INDEXED.has(page.pattern),
  },
  hooks: { afterBuild },
  vite: {
    server: {
      port: 3000,
    },
  },
}
