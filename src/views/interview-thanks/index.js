import { html } from "@inglorious/web"

import button from "@/common/button.module.css"
import { copyHandlers, copyText, shareOrCopy } from "@/common/copy"
import { pageHead } from "@/common/head"
import { ROUTES } from "@/common/routes"
import { SoloPage } from "@/common/solo-page"
import { PARTNERS } from "@/views/interview/partners"

const T = {
  en: {
    title: "Plenaria · Thank you",
    heading: "Thank you, this really helps.",
    intro:
      "Your answers are in. If you know someone who invests, or would like to start, send them the interview: every extra answer teaches us something.",
    partner:
      "Coming from {nome}? Here is the code to enter on {nome} to get your points:",
    copyCode: "Copy code",
    link: "www.plenaria.eu/interview?da=passaparola",
    copyLink: "Copy link",
    copied: "Copied",
    cta: "Now that you have answered, we can tell you: we are building Plenaria, the place where you decide together and invest for real: in a group with a method, or on your own, in stocks and ETFs from your own account. Those starting from zero get there with short lessons and a demo portfolio. If you left your email or phone number, we will contact you about the benefits reserved for those who completed the interview. Opening is planned for 2028: join the waiting list and we will let you know when registration and lessons open.",
    join: "Join the waiting list",
    back: "Back to the site",
  },
  it: {
    title: "Plenaria · Grazie",
    heading: "Grazie, ci aiuti davvero.",
    intro:
      "Le risposte sono arrivate. Se conosci qualcuno che investe, o vorrebbe iniziare, mandagli l'intervista: ogni risposta in più ci insegna qualcosa.",
    partner:
      "Vieni da {nome}? Ecco il codice da inserire su {nome} per ricevere i punti:",
    copyCode: "Copia codice",
    link: "www.plenaria.eu/it/interview?da=passaparola",
    copyLink: "Copia link",
    copied: "Copiato",
    cta: "Ora che hai risposto possiamo dirtelo: stiamo costruendo Plenaria, il posto dove si decide insieme e si investe davvero: in gruppo con un metodo, oppure da soli, in azioni ed ETF dal proprio conto. Chi comincia da zero ci arriva con lezioni brevi e un portafoglio di prova. Se hai lasciato email o telefono, ti ricontatteremo per i vantaggi riservati a chi ha completato l'intervista. L'apertura è prevista nel 2028: iscriviti alla lista d'attesa e ti avvisiamo quando aprono registrazione e lezioni.",
    join: "Iscriviti alla lista d'attesa",
    back: "Torna al sito",
  },
  ro: {
    title: "Plenaria · Mulțumim",
    heading: "Mulțumim, ne ajuți cu adevărat.",
    intro:
      "Răspunsurile au ajuns. Dacă știi pe cineva care investește, sau ar vrea să înceapă, trimite-i interviul: fiecare răspuns în plus ne învață ceva.",
    partner:
      "Vii de pe {nome}? Acesta este codul pe care îl introduci pe {nome} ca să primești punctele:",
    copyCode: "Copiază codul",
    link: "www.plenaria.eu/ro/interview?da=passaparola",
    copyLink: "Copiază linkul",
    copied: "Copiat",
    cta: "Acum că ai răspuns, îți putem spune: construim Plenaria, locul unde se decide împreună și se investește cu adevărat: în grup, cu o metodă, sau pe cont propriu, în acțiuni și ETF-uri din contul propriu. Cei care încep de la zero ajung acolo cu lecții scurte și un portofoliu de probă. Dacă ne-ai lăsat e-mailul sau telefonul, te vom contacta pentru avantajele rezervate celor care au completat interviul. Deschiderea este prevăzută pentru 2028: înscrie-te pe lista de așteptare și te anunțăm când se deschid înregistrarea și lecțiile.",
    join: "Înscrie-te pe lista de așteptare",
    back: "Înapoi la site",
  },
}

/**
 * Where the interview lands: thanks, a link to pass the interview on and, for
 * respondents sent by a survey-exchange site (`#da=` in the URL), the code that
 * earns them their points there.
 *
 * @param {"en" | "it" | "ro"} lang
 */
export function createInterviewThanks(lang) {
  const t = T[lang]

  return {
    ...copyHandlers,

    create(entity) {
      entity.copiedKey = null
      entity.partner = null
    },

    init(entity) {
      const [, code] = /^#da=([A-Za-z0-9_-]{1,40})$/.exec(location.hash) ?? []
      if (!code) return
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      )
      entity.partner = code in PARTNERS ? code : null
    },

    async codeCopy(entity, payload, api) {
      const { id, partner } = entity
      if (await copyText(PARTNERS[partner].code)) {
        api.notify(`#${id}:copySuccess`, "code")
      }
    },

    async linkShare(entity, payload, api) {
      const { id } = entity
      if (await shareOrCopy(`https://${t.link}`)) {
        api.notify(`#${id}:copySuccess`, "link")
      }
    },

    render(entity, api) {
      const solo = SoloPage.styles
      const { id, copiedKey } = entity
      const partner = PARTNERS[entity.partner]

      return SoloPage.render({
        lang,
        head: html`<h1>${t.heading}</h1>
          <p>${t.intro}</p>`,
        content: html`${
            partner
              ? html`<div class="${solo.share} ${solo.code}">
                  <p>${t.partner.split("{nome}").join(partner.name)}</p>
                  <code>${partner.code}</code
                  ><button
                    type="button"
                    @click=${() => api.notify(`#${id}:codeCopy`)}
                  >
                    ${copiedKey === "code" ? t.copied : t.copyCode}
                  </button>
                </div>`
              : ""
          }
          <div class=${solo.share}>
            <code>${t.link}</code
            ><button
              type="button"
              @click=${() => api.notify(`#${id}:linkShare`)}
            >
              ${copiedKey === "link" ? t.copied : t.copyLink}
            </button>
          </div>
          <div class=${solo.cta}>
            <p>${t.cta}</p>
            <a
              class="${button.btn} ${button.primary}"
              href="${ROUTES.waitlist[lang]}?da=intervista"
              >${t.join}</a
            >
          </div>
          <p class=${solo.more}><a href=${ROUTES.home[lang]}>${t.back}</a></p>`,
      })
    },
  }
}

/** @param {"en" | "it" | "ro"} lang */
export const createInterviewThanksMetadata = (lang) => ({
  title: T[lang].title,
  lang,
  meta: { robots: "noindex" },
  head: pageHead(),
})
