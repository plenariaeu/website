import "@/styles/base.css"

import { Button } from "@inglorious/ui/button"
import { Card } from "@inglorious/ui/card"
import { Flex } from "@inglorious/ui/flex"
import { html, nothing } from "@inglorious/web"

import { BackToTop } from "./back-to-top.js"
import band from "./band.module.css"
import { Logo } from "./logo.js"
import { ROUTES } from "./routes.js"
import styles from "./solo-page.module.css"
import { THEME, Wrap } from "./theme.js"

const BACK = {
  en: "Back to the site",
  it: "Torna al sito",
  ro: "Înapoi la site",
}

/**
 * The frame of every page but the home: the navy band with the logo, a back link
 * and an optional heading, then the page content. `SoloPage.styles` has the
 * `more` link these pages share; `renderShare` and `renderCta` draw their cards.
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

    return html`<div class="${THEME} ${styles.solo}" lang=${lang}>
      <header class=${band.band}>
        ${Wrap.render({
          children: Flex.render({
            className: band.topbar,
            justify: "between",
            align: "center",
            wrap: "wrap",
            gap: "md",
            children: html`<a href=${home} aria-label="Plenaria"
                >${Logo.render(band.logo)}</a
              >
              <a class=${styles.back} href=${home}>${BACK[lang]}</a>`,
          }),
        })}
        ${
          head
            ? Wrap.render({
                className: `${styles.head} ${headClass ?? ""}`,
                children: head,
              })
            : nothing
        }
      </header>
      <main>${Wrap.render({ children: content })}</main>
      ${BackToTop.render(lang)}
    </div>`
  },

  /**
   * A card with something to copy or pass on: a link or a code.
   *
   * @param {Object} props
   * @param {string} props.value - What to copy, shown as code.
   * @param {string} props.label - The button label.
   * @param {() => void} props.onClick
   * @param {import("lit-html").TemplateResult | string} [props.text] - A line above the value.
   * @param {boolean} [props.isCode=false] - Whether the value is a code, drawn bigger and marked.
   */
  renderShare({ value, label, onClick, text, isCode = false }) {
    return Card.render({
      element: "div",
      className: `${styles.share} ${isCode ? styles.code : ""}`,
      children: Flex.render({
        direction: isCode ? "column" : "row",
        align: isCode ? "start" : "center",
        wrap: "wrap",
        gap: "sm",
        children: html`${text ? html`<p>${text}</p>` : nothing}
          <code>${value}</code>
          ${Button.render({
            variant: "outline",
            size: "sm",
            onClick,
            children: label,
          })}`,
      }),
    })
  },

  /**
   * A tinted card that leads on, with a line and a button.
   *
   * @param {Object} props
   * @param {import("lit-html").TemplateResult | string} props.text
   * @param {string} props.href
   * @param {string} props.label
   */
  renderCta({ text, href, label }) {
    return Card.render({
      element: "div",
      variant: "sunk",
      className: styles.cta,
      children: Flex.render({
        direction: "column",
        align: "start",
        gap: "sm",
        children: html`<p>${text}</p>
          ${Button.render({ color: "primary", href, children: label })}`,
      }),
    })
  },
}
