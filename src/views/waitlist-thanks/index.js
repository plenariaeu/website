import { html } from "@inglorious/web"

import { copyHandlers, shareOrCopy } from "@/common/copy"
import { pageHead } from "@/common/head"
import { ROUTES } from "@/common/routes"
import { SoloPage } from "@/common/solo-page"

const T = {
  it: {
    title: "Plenaria · Grazie",
    heading: "Sei in lista.",
    intro:
      "Grazie. Ti scriveremo quando aprono registrazione, lezioni e portafoglio di prova. Si impara meglio insieme: manda questo link a chi vorresti al tuo fianco.",
    link: "www.plenaria.eu/it/waitlist",
    copy: "Copia link",
    copied: "Copiato",
    cta: "Hai cinque minuti? Rispondi a dodici domande: ci aiutano a costruire Plenaria.",
    interview: "Vai all'intervista",
    back: "Torna al sito",
  },
  en: {
    title: "Plenaria · Thank you",
    heading: "You are on the list.",
    intro:
      "Thank you. We will write when registration, lessons and the demo portfolio open. Learning works better together: send this link to the people you would like by your side.",
    link: "www.plenaria.eu/waitlist",
    copy: "Copy link",
    copied: "Copied",
    cta: "Got five minutes? Answer twelve questions: they help us build Plenaria.",
    interview: "Go to the interview",
    back: "Back to the site",
  },
  ro: {
    title: "Plenaria · Mulțumim",
    heading: "Ești pe listă.",
    intro:
      "Mulțumim. Îți vom scrie când se deschid înregistrarea, lecțiile și portofoliul de probă. Se învață mai bine împreună: trimite acest link celor pe care i-ai vrea alături.",
    link: "www.plenaria.eu/ro/waitlist",
    copy: "Copiază linkul",
    copied: "Copiat",
    cta: "Ai cinci minute? Răspunde la douăsprezece întrebări: ne ajută să construim Plenaria.",
    interview: "Mergi la interviu",
    back: "Înapoi la site",
  },
}

/**
 * Where the waiting-list form lands: thanks, and a link to pass on.
 * SSX publishes it in every language and sets `entity.locale`.
 */
export const WaitlistThanks = {
  ...copyHandlers,

  create(entity) {
    entity.copiedKey = null
  },

  async linkShare(entity, payload, api) {
    const { id } = entity
    if (await shareOrCopy(`https://${T[entity.locale].link}`)) {
      api.notify(`#${id}:copySuccess`, "link")
    }
  },

  render(entity, api) {
    const lang = entity.locale
    const t = T[lang]

    return SoloPage.render({
      lang,
      head: html`<h1>${t.heading}</h1>
        <p>${t.intro}</p>`,
      content: html`${SoloPage.renderShare({
          value: t.link,
          label: entity.copiedKey === "link" ? t.copied : t.copy,
          onClick: () => api.notify(`#${entity.id}:linkShare`),
        })}
        ${SoloPage.renderCta({
          text: t.cta,
          href: ROUTES.interview[lang],
          label: t.interview,
        })}
        <p class=${SoloPage.styles.more}>
          <a href=${ROUTES.home[lang]}>${t.back}</a>
        </p>`,
    })
  },
}

/** @param {{ locale: "en" | "it" | "ro" }} entity */
export const waitlistThanksMetadata = ({ locale: lang }) => ({
  title: T[lang].title,
  lang,
  meta: { robots: "noindex" },
  head: pageHead(),
})
