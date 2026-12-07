export const ORIGIN = "https://www.plenaria.eu"

export const SOCIAL = [
  ["LinkedIn", "https://www.linkedin.com/company/plenariaeu"],
  ["Facebook", "https://www.facebook.com/plenariaue"],
  ["Instagram", "https://www.instagram.com/plenariaeu/"],
]

/**
 * Structured data for search engines: Plenaria as an organization, with its logo
 * and profiles, and the site it publishes. The contact email stays out, as the
 * pages only show it as character references, away from address harvesters.
 */
export const ORGANIZATION_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${ORIGIN}/#organization`,
      name: "Plenaria",
      url: `${ORIGIN}/`,
      logo: `${ORIGIN}/apple-touch-icon.png`,
      sameAs: SOCIAL.map(([, url]) => url),
    },
    {
      "@type": "WebSite",
      "@id": `${ORIGIN}/#website`,
      name: "Plenaria",
      url: `${ORIGIN}/`,
      inLanguage: ["en", "it", "ro"],
      publisher: { "@id": `${ORIGIN}/#organization` },
    },
  ],
})
