import "@/styles/base.css"

import { html, nothing } from "@inglorious/web"

import { BackToTop } from "./back-to-top.js"
import band from "./band.module.css"
import { Logo } from "./logo.js"
import { ROUTES } from "./routes.js"
import styles from "./solo-page.module.css"

const BACK = {
  en: "Back to the site",
  it: "Torna al sito",
  ro: "Înapoi la site",
}

/**
 * The frame of every page but the home: the navy band with the logo, a back link
 * and an optional heading, then the page content. `SoloPage.styles` has the
 * blocks these pages share: `more`, `share` (with `code`) and `cta`.
 */
export const SoloPage = {
  styles,

  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {import("lit-html").TemplateResult} [props.head] - Content of the band under the logo.
   * @param {string} [props.headClass] - Extra class for the band content.
   * @param {import("lit-html").TemplateResult} props.content - The page body.
   */
  render({ lang, head, headClass, content }) {
    const home = ROUTES.home[lang]

    return html`<div class=${styles.solo} lang=${lang}>
      <header class=${band.band}>
        <div class="wrap ${band.topbar}">
          <a href=${home} aria-label="Plenaria">${Logo.render(band.logo)}</a>
          <a class=${styles.back} href=${home}>${BACK[lang]}</a>
        </div>
        ${
          head
            ? html`<div class="wrap ${styles.head} ${headClass ?? ""}">
                ${head}
              </div>`
            : nothing
        }
      </header>
      <main><div class="wrap">${content}</div></main>
      ${BackToTop.render(lang)}
    </div>`
  },
}
