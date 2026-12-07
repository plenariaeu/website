import { html } from "@inglorious/web"

import { pageHead } from "@/common/head"
import { localizedHead } from "@/common/routes"
import { SoloPage } from "@/common/solo-page"

import { NOTICE } from "./notice.js"
import styles from "./privacy.module.css"

/**
 * The privacy notice.
 *
 * @param {"en" | "it" | "ro"} lang
 */
export function createPrivacy(lang) {
  return {
    render() {
      const { title, updated, sections } = NOTICE[lang]

      return SoloPage.render({
        lang,
        content: html`<article class=${styles.doc}>
          <h1>${title}</h1>
          <p class=${styles.updated}>${updated}</p>
          ${sections.map(
            ({ heading, paragraphs }) =>
              html`<h2>${heading}</h2>
                ${paragraphs.map((paragraph) => html`<p>${paragraph}</p>`)}`,
          )}
        </article>`,
      })
    },
  }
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

/** @param {"en" | "it" | "ro"} lang */
export const createPrivacyMetadata = (lang) => ({
  title: TITLES[lang],
  lang,
  meta: { description: DESCRIPTIONS[lang] },
  head: pageHead(localizedHead("privacy", lang)),
})
