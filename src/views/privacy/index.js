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

/** @param {"en" | "it" | "ro"} lang */
export const createPrivacyMetadata = (lang) => ({
  title: TITLES[lang],
  lang,
  head: pageHead(localizedHead("privacy", lang)),
})
