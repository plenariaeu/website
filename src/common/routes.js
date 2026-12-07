// English is the default language, at the root; Italian and Romanian sit under
// /it/ and /ro/, with slugs in their own language. Paths end with the slash of
// the folder each page is published in, as the host serves them: links don't
// go through a redirect, and the router matches them all the same.
export const LANGS = ["en", "it", "ro"]

export const ROUTES = {
  home: { en: "/", it: "/it/", ro: "/ro/" },
  waitlist: { en: "/waitlist/", it: "/it/lista/", ro: "/ro/lista/" },
  waitlistThanks: { en: "/thanks/", it: "/it/grazie/", ro: "/ro/multumim/" },
  privacy: {
    en: "/privacy/",
    it: "/it/privacy/",
    ro: "/ro/confidentialitate/",
  },
  interview: { en: "/interview/", it: "/it/intervista/", ro: "/ro/interviu/" },
  interviewThanks: {
    en: "/interview/thanks/",
    it: "/it/intervista/grazie/",
    ro: "/ro/interviu/multumim/",
  },
}

/**
 * Canonical and alternate paths of a page in every language.
 *
 * @param {keyof typeof ROUTES} page
 * @param {"en" | "it" | "ro"} lang
 */
export function localizedHead(page, lang) {
  const routes = ROUTES[page]
  return {
    path: routes[lang],
    alternates: Object.fromEntries(LANGS.map((code) => [code, routes[code]])),
    defaultPath: routes.en,
  }
}
