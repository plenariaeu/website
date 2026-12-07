import { html } from "@inglorious/web"

import styles from "./back-to-top.module.css"

const LABEL = {
  en: "Back to top",
  it: "Torna su",
  ro: "Înapoi sus",
}

/**
 * The round button in the bottom right corner that scrolls back to the top. It
 * fades in once the page is scrolled, where the browser supports scroll-driven
 * animations, and stays in view where it doesn't. The page scrolls smoothly, as
 * `base.css` asks, unless the visitor prefers reduced motion.
 */
export const BackToTop = {
  /** @param {"en" | "it" | "ro"} lang */
  render(lang) {
    return html`<button
      type="button"
      class=${styles.toTop}
      aria-label=${LABEL[lang]}
      title=${LABEL[lang]}
      @click=${() => window.scrollTo({ top: 0 })}
    >
      <svg
        viewBox="0 0 16 16"
        width="18"
        height="18"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M8 13V3.5"></path>
        <path d="M3.5 8 8 3.5 12.5 8"></path>
      </svg>
    </button>`
  },
}
