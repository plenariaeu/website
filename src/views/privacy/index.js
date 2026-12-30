import { pageHead } from "@/common/head"
import { ROUTES } from "@/common/routes"

import { NOTICE } from "./notice.js"
import { NoticePage } from "./notice-page.js"

/**
 * The privacy notice of the site; the app has its own, see `app.js`.
 * SSX publishes it in every language and sets `entity.locale`.
 */
export const Privacy = {
  render(entity) {
    const { locale: lang } = entity
    return NoticePage.render({ lang, notice: NOTICE[lang] })
  },
}

const TITLES = {
  it: "Plenaria · Informativa privacy",
  en: "Plenaria · Privacy notice",
  ro: "Plenaria · Notă de confidențialitate",
}

const DESCRIPTIONS = {
  it: "Come Plenaria tratta i dati della lista d'attesa, dell'intervista e dei contatti: quali dati raccoglie, perché, per quanto tempo e quali sono i tuoi diritti.",
  en: "How Plenaria handles data from the waiting list, the interview and contacts: what it collects, why, for how long, and what your rights are.",
  ro: "Cum tratează Plenaria datele din lista de așteptare, din interviu și din contacte: ce colectează, de ce, cât timp le păstrează și ce drepturi ai.",
}

/** @param {{ locale: "en" | "it" | "ro" }} entity */
export const privacyMetadata = ({ locale: lang }) => ({
  title: TITLES[lang],
  lang,
  meta: { description: DESCRIPTIONS[lang] },
  head: pageHead({ path: ROUTES.privacy[lang] }),
})
