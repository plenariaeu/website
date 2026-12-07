// English is the default language, at the root; Italian and Romanian sit under
// /it/ and /ro/, with the same slugs: only the prefix changes. Paths end with
// the slash of the folder each page is published in, as the host serves them:
// links don't go through a redirect, and the router matches them all the same.
export const LANGS = ["en", "it", "ro"]

const PREFIX = { en: "", it: "/it", ro: "/ro" }

/** @param {string} path - The English path, e.g. "/waitlist/". */
const localize = (path) =>
  Object.fromEntries(LANGS.map((lang) => [lang, `${PREFIX[lang]}${path}`]))

export const ROUTES = {
  home: localize("/"),
  waitlist: localize("/waitlist/"),
  waitlistThanks: localize("/thanks/"),
  privacy: localize("/privacy/"),
  interview: localize("/interview/"),
  interviewThanks: localize("/interview/thanks/"),
  materials: localize("/materials/"),
  prototype: localize("/prototype/"),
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
