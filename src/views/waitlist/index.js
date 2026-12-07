import { html } from "@inglorious/web"

import { pageHead, socialMeta } from "@/common/head"
import { LANGS, localizedHead, ROUTES } from "@/common/routes"
import { SoloPage } from "@/common/solo-page"
import { readSource, readSourceFromQuery } from "@/common/source"
import { WaitlistForm, waitlistFormHandlers } from "@/common/waitlist-form"

const DEFAULT_SOURCE = "link"

const T = {
  it: {
    title: "Plenaria · Lista d'attesa",
    description:
      "Iscriviti alla lista d'attesa di Plenaria: decidi insieme e investi davvero, in gruppo o da solo. Lezioni gratis per chi inizia. Apertura prevista nel 2028.",
    heading: "Impara a investire. Da solo o con le persone che ami.",
    intro:
      "Condividere è sempre più bello. Plenaria è il posto dove si decide insieme e si investe davvero: in gruppo con un metodo, o da solo, in azioni ed ETF dal tuo conto. Se cominci da zero ci arrivi con una lezione al giorno e un portafoglio di prova. L'apertura è prevista nel 2028: iscriviti alla lista d'attesa, ti avvisiamo quando aprono registrazione e lezioni.",
    more: "Scopri come funziona",
  },
  en: {
    title: "Plenaria · Waiting list",
    description:
      "Join the Plenaria waiting list: decide together and invest for real, in a group or on your own. Free lessons for beginners. Opening planned for 2028.",
    heading: "Learn to invest. On your own or with the people you love.",
    intro:
      "Sharing always makes it better. Plenaria is the place where you decide together and invest for real: in a group with a method, or on your own, in stocks and ETFs from your own account. If you are starting from zero you get there with one lesson a day and a demo portfolio. Opening is planned for 2028: join the waiting list and we will let you know when registration and lessons open.",
    more: "See how it works",
  },
  ro: {
    title: "Plenaria · Lista de așteptare",
    description:
      "Înscrie-te pe lista de așteptare Plenaria: investește cu adevărat, în grup sau singur. Lecții gratuite pentru începători. Deschidere prevăzută în 2028.",
    heading: "Învață să investești. Singur sau cu oamenii pe care îi iubești.",
    intro:
      "Împreună e întotdeauna mai frumos. Plenaria este locul unde se decide împreună și se investește cu adevărat: în grup, cu o metodă, sau singur, în acțiuni și ETF-uri din contul tău. Dacă pornești de la zero, ajungi acolo cu o lecție pe zi și un portofoliu de probă. Deschiderea este prevăzută pentru 2028: înscrie-te pe lista de așteptare și te anunțăm când se deschid înregistrarea și lecțiile.",
    more: "Află cum funcționează",
  },
}

/**
 * The waiting list on a page of its own, for links shared outside the site.
 * The `?da=` code of the link is sent with the form as its source.
 *
 * @param {"en" | "it" | "ro"} lang
 */
export function createWaitlist(lang) {
  return {
    ...waitlistFormHandlers,

    create(entity) {
      entity.source = DEFAULT_SOURCE
      entity.waitlist = {}
    },

    init(entity) {
      entity.source = readSource() || DEFAULT_SOURCE
    },

    routeChange(entity, { route, query }) {
      if (route !== entity.id) return
      entity.source = readSourceFromQuery(query) || DEFAULT_SOURCE
    },

    render(entity, api) {
      const t = T[lang]

      return SoloPage.render({
        lang,
        head: html`<h1>${t.heading}</h1>
          <p>${t.intro}</p>`,
        content: html`${WaitlistForm.render({
            lang,
            source: entity.source,
            values: entity.waitlist,
            onChange: (field) =>
              api.notify(`#${entity.id}:waitlistFieldChange`, field),
          })}
          <p class=${SoloPage.styles.more}>
            <a href=${ROUTES.home[lang]}>${t.more}</a>
          </p>`,
      })
    },
  }
}

/** @param {"en" | "it" | "ro"} lang */
export function createWaitlistMetadata(lang) {
  const { title, description } = T[lang]
  const head = localizedHead("waitlist", lang)

  return {
    title,
    lang,
    meta: {
      description,
      ...socialMeta({ title, description, path: head.path, lang }),
    },
    head: pageHead({
      ...head,
      ogAlternates: LANGS.filter((code) => code !== lang),
    }),
  }
}
