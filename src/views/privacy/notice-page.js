import { html } from "@inglorious/web"

import { SoloPage } from "@/common/solo-page"

import styles from "./privacy.module.css"

/** A privacy notice: its title, what it covers and since when, its sections. */
export const NoticePage = {
  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {{ title: string, updated: string, sections: { heading: string, paragraphs: string[] }[] }} props.notice
   */
  render({ lang, notice: { title, updated, sections } }) {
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
