import "@/styles/base.css"

import { html } from "@inglorious/web"

import { pageHead } from "@/common/head"

import styles from "./materials.module.css"

const FOLDER = "/materiali-k4r8"
const VERSION = "5.2"

const SECTIONS = [
  {
    title: "English",
    files: [
      [
        "Pitch deck",
        `Plenaria_Pitch_deck_v${VERSION}_EN.pdf`,
        "20 slides · PDF",
      ],
      ["One-pager", `Plenaria_One-pager_v${VERSION}_EN.pdf`, "1 page · PDF"],
    ],
  },
  {
    title: "Italiano",
    files: [
      ["Pitch deck", `Plenaria_Pitch_deck_v${VERSION}.pdf`, "20 slide · PDF"],
      ["One-pager", `Plenaria_One-pager_v${VERSION}.pdf`, "1 pagina · PDF"],
    ],
  },
]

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
 * Investor materials, at an unlisted URL. The PDFs live in `public/materiali-k4r8/`;
 * links to them skip the client router, as they are files, not pages.
 */
export const Materials = {
  render() {
    return html`<div class=${styles.materials}>
      <header class=${styles.top}>
        <div class=${styles.wrap}>
          <a class=${styles.brand} href="https://www.plenaria.eu" data-external
            >Plenaria</a
          >
          <h1>Thank you for your interest in Plenaria</h1>
          <p>
            Here are our materials, version ${VERSION} (November 2026). Please
            treat them as confidential.
          </p>
          <p class=${styles.italian}>
            Grazie per l'interesse: qui trovi i nostri materiali, versione
            ${VERSION} (novembre 2026), in inglese e in italiano.
          </p>
        </div>
      </header>
      <main>
        <div class=${styles.wrap}>
          ${SECTIONS.map(
            ({ title, files }) =>
              html`<section>
                <h2>${title}</h2>
                <ul>
                  ${files.map(
                    ([name, file, info]) =>
                      html`<li>
                        <div>
                          <a
                            class=${styles.title}
                            href="${FOLDER}/${file}"
                            data-external
                            >${name}</a
                          ><span class=${styles.meta}>${info}</span>
                        </div>
                        <a class=${styles.btn} href="${FOLDER}/${file}" download
                          >${DOWNLOAD_ICON}<span>Download</span></a
                        >
                      </li>`,
                  )}
                </ul>
              </section>`,
          )}
          <p class=${styles.note}>
            <strong>On request:</strong> financial model (monthly, three
            scenarios), cap table and white paper. Just reply and we will send
            them.<br />
            Gualtiero Alberto Grimaldi, Founder &amp; CEO ·
            <a href="mailto:gualtiero@plenaria.eu">gualtiero@plenaria.eu</a> ·
            +39 342 1803694 ·
            <a href="https://www.plenaria.eu" data-external>www.plenaria.eu</a>
          </p>
        </div>
      </main>
    </div>`
  },
}

export const metadata = {
  title: "Plenaria · Investor materials",
  lang: "en",
  meta: {
    robots: "noindex, nofollow",
    description:
      "Plenaria investor materials, version 5.2: pitch deck and one-pager.",
  },
  head: pageHead(),
}
