import { afterBuild } from "./build-hooks.js"

/** @type {import('@inglorious/ssx').SiteConfig} */
export default {
  lang: "en",
  title: "Plenaria",
  meta: {
    viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
    "theme-color": "#14213D",
  },
  hooks: { afterBuild },
  vite: {
    server: {
      port: 3000,
    },
  },
}
