import { pageHead } from "@/common/head"
import { ROUTES } from "@/common/routes"

import { APP_NOTICE } from "./app-notice.js"
import { NoticePage } from "./notice-page.js"

/**
 * The privacy notice of the app, which links it at sign-up.
 * SSX publishes it in every language and sets `entity.locale`.
 */
export const PrivacyApp = {
  render(entity) {
    const { locale: lang } = entity
    return NoticePage.render({ lang, notice: APP_NOTICE[lang] })
  },
}

const TITLES = {
  it: "Plenaria · Informativa privacy dell'app",
  en: "Plenaria · App privacy notice",
  ro: "Plenaria · Nota de confidențialitate a aplicației",
}

const DESCRIPTIONS = {
  it: "Come l'app di Plenaria tratta i tuoi dati: quali raccoglie, chi li vede, perché, per quanto tempo e quali sono i tuoi diritti.",
  en: "How the Plenaria app handles your data: what it collects, who sees it, why, for how long, and what your rights are.",
  ro: "Cum tratează aplicația Plenaria datele tale: ce colectează, cine le vede, de ce, cât timp le păstrează și ce drepturi ai.",
}

/** @param {{ locale: "en" | "it" | "ro" }} entity */
export const privacyAppMetadata = ({ locale: lang }) => ({
  title: TITLES[lang],
  lang,
  meta: { description: DESCRIPTIONS[lang], robots: "noindex" },
  head: pageHead({ path: ROUTES.privacyApp[lang] }),
})
