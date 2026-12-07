import "@/styles/base.css"

import { html } from "@inglorious/web"

import { pageHead } from "@/common/head"
import { Logo } from "@/common/logo"
import { ROUTES } from "@/common/routes"

import styles from "./not-found.module.css"

/**
 * The page for unknown URLs, in all three languages as it can't tell which one
 * the visitor reads. The build publishes it as a static `/404.html`.
 */
export const NotFound = {
  render() {
    return html`<div class=${styles.notFound}>
      <main>
        <a href="/" aria-label="Plenaria">${Logo.render(styles.logo)}</a>
        <h1>
          Page not found<br /><span lang="it">Pagina non trovata</span
          ><br /><span lang="ro">Pagina nu a fost găsită</span>
        </h1>
        <p>
          The page you are looking for does not exist. ·
          <span lang="it">La pagina che cerchi non esiste.</span> ·
          <span lang="ro">Pagina pe care o cauți nu există.</span>
        </p>
        <nav>
          <a href=${ROUTES.home.en}>Go to the home page</a
          ><a href=${ROUTES.home.it} lang="it">Torna alla home</a
          ><a href=${ROUTES.home.ro} lang="ro">Mergi la pagina principală</a>
        </nav>
      </main>
    </div>`
  },
}

export const metadata = {
  title: "Plenaria · Page not found",
  lang: "en",
  meta: { robots: "noindex" },
  head: pageHead({ hasIcons: false }),
}
