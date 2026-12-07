import "@/styles/base.css"

import { Button } from "@inglorious/ui/button"
import { html } from "@inglorious/web"

import { pageHead } from "@/common/head"
import { localizedHead, ROUTES } from "@/common/routes"
import { THEME } from "@/common/theme"

import styles from "./materials.module.css"

const FOLDER = "/materials"
const VERSION = "5.2"

// Each page lists the documents in its own language first.
const FILES = {
  en: [
    ["Pitch deck", `Plenaria_Pitch_deck_v${VERSION}_EN.pdf`],
    ["One-pager", `Plenaria_One-pager_v${VERSION}_EN.pdf`],
  ],
  it: [
    ["Pitch deck", `Plenaria_Pitch_deck_v${VERSION}.pdf`],
    ["One-pager", `Plenaria_One-pager_v${VERSION}.pdf`],
  ],
  ro: [
    ["Pitch deck", `Plenaria_Pitch_deck_v${VERSION}_RO.pdf`],
    ["One-pager", `Plenaria_One-pager_v${VERSION}_RO.pdf`],
  ],
}

const DOC_LANGS = {
  en: ["en", "it", "ro"],
  it: ["it", "en", "ro"],
  ro: ["ro", "en", "it"],
}

const TEXT = {
  en: {
    title: "Plenaria · Investor materials",
    description: `Plenaria investor materials, version ${VERSION}: pitch deck and one-pager.`,
    heading: "Thank you for your interest in Plenaria",
    intro: `Here are our materials, version ${VERSION} (November 2026), in English, Italian and Romanian. Please treat them as confidential.`,
    sections: { en: "English", it: "Italian", ro: "Romanian" },
    info: { pitch: "20 slides · PDF", onePager: "1 page · PDF" },
    download: "Download",
    onRequest: "On request:",
    onRequestText:
      "financial model (monthly, three scenarios), cap table and white paper. Just reply and we will send them.",
  },
  it: {
    title: "Plenaria · Materiali per investitori",
    description: `Materiali per investitori di Plenaria, versione ${VERSION}: pitch deck e one-pager.`,
    heading: "Grazie per l'interesse in Plenaria",
    intro: `Qui trovi i nostri materiali, versione ${VERSION} (novembre 2026), in italiano, inglese e rumeno. Ti chiediamo di trattarli come riservati.`,
    sections: { en: "Inglese", it: "Italiano", ro: "Rumeno" },
    info: { pitch: "20 slide · PDF", onePager: "1 pagina · PDF" },
    download: "Scarica",
    onRequest: "Su richiesta:",
    onRequestText:
      "modello finanziario (mensile, tre scenari), cap table e white paper. Basta rispondere e te li mandiamo.",
  },
  ro: {
    title: "Plenaria · Materiale pentru investitori",
    description: `Materialele Plenaria pentru investitori, versiunea ${VERSION}: pitch deck și one-pager.`,
    heading: "Îți mulțumim pentru interesul față de Plenaria",
    intro: `Aici găsești materialele noastre, versiunea ${VERSION} (noiembrie 2026), în română, engleză și italiană. Te rugăm să le tratezi ca fiind confidențiale.`,
    sections: { en: "Engleză", it: "Italiană", ro: "Română" },
    info: { pitch: "20 de slide-uri · PDF", onePager: "1 pagină · PDF" },
    download: "Descarcă",
    onRequest: "La cerere:",
    onRequestText:
      "modelul financiar (lunar, trei scenarii), cap table și white paper. Răspunde-ne și ți le trimitem.",
  },
}

const DOWNLOAD_ICON = html`<svg
  viewBox="0 0 16 16"
  width="15"
  height="15"
  aria-hidden="true"
  fill="none"
  stroke="currentColor"
  stroke-width="1.6"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2.5v8"></path>
  <path d="M4.5 7.5 8 11l3.5-3.5"></path>
  <path d="M2.5 13.5h11"></path>
</svg>`

/**
 * Investor materials, at an unlisted URL. The PDFs live in `public/materials/`;
 * links to them skip the client router, as they are files, not pages.
 *
 * @param {"en" | "it" | "ro"} lang
 */
export function createMaterials(lang) {
  return {
    render() {
      const t = TEXT[lang]
      const info = [t.info.pitch, t.info.onePager]

      return html`<div class="${THEME} ${styles.materials}" lang=${lang}>
        <header class=${styles.top}>
          <div class=${styles.wrap}>
            <a class=${styles.brand} href=${ROUTES.home[lang]}>Plenaria</a>
            <h1>${t.heading}</h1>
            <p>${t.intro}</p>
          </div>
        </header>
        <main>
          <div class=${styles.wrap}>
            ${DOC_LANGS[lang].map(
              (docLang) =>
                html`<section>
                  <h2>${t.sections[docLang]}</h2>
                  <ul>
                    ${FILES[docLang].map(
                      ([name, file], i) =>
                        html`<li>
                          <div>
                            <a
                              class=${styles.title}
                              href="${FOLDER}/${file}"
                              data-external
                              >${name}</a
                            ><span class=${styles.meta}>${info[i]}</span>
                          </div>
                          ${Button.render({
                            color: "primary",
                            className: styles.btn,
                            href: `${FOLDER}/${file}`,
                            download: true,
                            children: html`${DOWNLOAD_ICON}<span
                                >${t.download}</span
                              >`,
                          })}
                        </li>`,
                    )}
                  </ul>
                </section>`,
            )}
            <p class=${styles.note}>
              <strong>${t.onRequest}</strong> ${t.onRequestText}<br />
              Gualtiero Alberto Grimaldi, Founder &amp; CEO ·
              <a href="mailto:gualtiero@plenaria.eu">gualtiero@plenaria.eu</a> ·
              +39 342 1803694 ·
              <a href="https://www.plenaria.eu" data-external
                >www.plenaria.eu</a
              >
            </p>
          </div>
        </main>
      </div>`
    },
  }
}

/** @param {"en" | "it" | "ro"} lang */
export const createMaterialsMetadata = (lang) => ({
  title: TEXT[lang].title,
  lang,
  meta: {
    robots: "noindex, nofollow",
    description: TEXT[lang].description,
  },
  head: pageHead(localizedHead("materials", lang)),
})
