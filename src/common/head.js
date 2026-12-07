import { ORGANIZATION_LD, ORIGIN } from "./organization.js"

export const OG_LOCALES = { it: "it_IT", en: "en_GB", ro: "ro_RO" }

// Umami counts visits without cookies. `plStat` sends an event only once Umami is there,
// and a `?da=` code in the URL (the link the visitor came from) is sent as an `arrivo` event.
const ANALYTICS = `<script defer src="https://cloud.umami.is/script.js" data-website-id="27468872-bfae-4363-b514-b3ebd09e3a69" data-domains="www.plenaria.eu,plenaria.eu"></script>
<script>
window.plStat = function (n, d) { try { if (window.umami && window.umami.track) window.umami.track(n, d); } catch (e) {} };
(function () { var v = ''; try { var m = /[?&]da=([^&#]*)/.exec(window.location.search);
  if (m) v = decodeURIComponent(m[1]).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40); } catch (e) {}
  if (v) window.addEventListener('load', function () { window.plStat('arrivo', { da: v, pagina: window.location.pathname }); });
})();
</script>`

const ICONS = `<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`

/**
 * The raw `<head>` content every page shares: icons and analytics, plus the canonical
 * URL and the language alternates when the page has them.
 *
 * @param {Object} [options]
 * @param {string} [options.path] - The canonical path, e.g. "/it/".
 * @param {Object<string, string>} [options.alternates] - Paths by language, e.g. `{ en: "/", it: "/it/" }`.
 * @param {string} [options.defaultPath] - The `x-default` alternate.
 * @param {boolean} [options.hasIcons=true] - Whether to link all the icons, or the SVG one only.
 * @param {string[]} [options.ogAlternates] - Languages of the alternate versions, for Open Graph.
 * @param {boolean} [options.hasOrganization=false] - Whether to describe Plenaria to search engines, see `ORGANIZATION_LD`.
 * @returns {string}
 */
export function pageHead({
  path,
  alternates = {},
  defaultPath,
  hasIcons = true,
  ogAlternates = [],
  hasOrganization = false,
} = {}) {
  const links = [
    // Open Graph allows several alternate locales, which `meta` can't repeat.
    ...ogAlternates.map(
      (lang) =>
        `<meta property="og:locale:alternate" content="${OG_LOCALES[lang]}">`,
    ),
    path && `<link rel="canonical" href="${ORIGIN}${path}">`,
    ...Object.entries(alternates).map(
      ([lang, href]) =>
        `<link rel="alternate" hreflang="${lang}" href="${ORIGIN}${href}">`,
    ),
    defaultPath &&
      `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${defaultPath}">`,
    hasIcons
      ? ICONS
      : `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`,
    hasOrganization &&
      `<script type="application/ld+json">${ORGANIZATION_LD}</script>`,
    ANALYTICS,
  ]

  return links.filter(Boolean).join("\n")
}

/**
 * Open Graph and Twitter meta tags for a shareable page.
 *
 * @param {Object} options
 * @param {string} options.title
 * @param {string} options.description
 * @param {string} options.path - The page's canonical path.
 * @param {string} options.lang - The page language.
 * @returns {Object<string, string>}
 */
export function socialMeta({ title, description, path, lang }) {
  return {
    "og:type": "website",
    "og:site_name": "Plenaria",
    "og:title": title,
    "og:description": description,
    "og:url": `${ORIGIN}${path}`,
    // `pnpm social-cards` draws them (see src/views/social-card).
    "og:image": `${ORIGIN}/og-${lang}.png`,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:locale": OG_LOCALES[lang],
    "twitter:card": "summary_large_image",
  }
}
