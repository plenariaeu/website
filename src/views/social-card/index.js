import { html } from "@inglorious/web"

import { Logo } from "@/common/logo"
import tokens from "@/styles/tokens.css?inline"
import { Hemicycle, SEAT_COUNT } from "@/views/home/hemicycle"
import hemicycle from "@/views/home/hemicycle.module.css?inline"

import styles from "./card.module.css"
import card from "./card.module.css?inline"

// The card is a document of its own: it takes the styles it needs inline.
const css = [tokens, hemicycle, card].join("\n")

const TEXT = {
  en: {
    title: "Learn to invest. On your own or with the people you love.",
    body: "Sharing always makes it better. The place where you decide together and invest for real: stocks and ETFs from your own account, in a group or on your own. Free lessons for beginners. Opening planned for 2028.",
  },
  it: {
    title: "Impara a investire. Da solo o con le persone che ami.",
    body: "Condividere è sempre più bello. Il posto dove si decide insieme e si investe davvero: azioni ed ETF dal proprio conto, in gruppo o da soli. Lezioni gratis per chi comincia. Apertura prevista nel 2028.",
  },
  ro: {
    title: "Învață să investești. Singur sau cu oamenii pe care îi iubești.",
    body: "Împreună e întotdeauna mai frumos. Locul unde se decide împreună și se investește cu adevărat: acțiuni și ETF-uri din contul propriu, în grup sau singur. Lecții gratuite pentru începători. Deschidere prevăzută în 2028.",
  },
}

/**
 * The images link previews show, one per language, drawn with the logo and the
 * voting hemicycle of the site. `pnpm social-cards` writes them to
 * public/og-<lang>.png (see src/social-cards.js).
 */
export const socialCards = Object.entries(TEXT).map(
  ([lang, { title, body }]) => ({
    file: `og-${lang}.png`,
    lang,
    css,
    body: html`<div class=${styles.card}>
      ${Logo.render(styles.logo)}
      <h1 class=${styles.title}>${title}</h1>
      <p class=${styles.text}>${body}</p>
      <svg class=${styles.chamber} viewBox="0 0 360 200" aria-hidden="true">
        ${Hemicycle.renderSeats(SEAT_COUNT)}
      </svg>
    </div>`,
  }),
)
