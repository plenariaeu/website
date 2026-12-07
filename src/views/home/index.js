import "@/styles/base.css"
import "./page.css"

import { copyText } from "@/common/copy"
import { pageHead, socialMeta } from "@/common/head"
import { LANGS, localizedHead, ROUTES } from "@/common/routes"
import { waitlistFormHandlers } from "@/common/waitlist-form"

import { SEAT_COUNT } from "./hemicycle.js"
import { CONTACT_EMAIL, template } from "./template.js"

const VOTE_DELAY_MS = 1600
const SEAT_DELAY_MS = 28
const RESULT_DELAY_MS = 250
const COPY_FEEDBACK_MS = 1800

// Timers live outside the entity, which stays serializable; one set per entity.
const timers = new Map()

function clearTimers(id) {
  timers.get(id)?.forEach(clearTimeout)
  timers.set(id, [])
}

function schedule(id, fn, ms) {
  timers.get(id).push(setTimeout(fn, ms))
}

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

/**
 * The home page, in English at `/`, in Italian at `/it/` and in Romanian at `/ro/`.
 * The EN/IT/RO switch changes language in place, as the page holds all three, and
 * moves the URL along.
 *
 * @param {"en" | "it" | "ro"} lang - The language the page is served in.
 */
export function createHome(lang) {
  return {
    ...template,
    ...waitlistFormHandlers,

    create(entity) {
      entity.lang = lang
      entity.revealed = 0
      entity.isClosed = false
      entity.isCopied = false
      entity.waitlist = {}
    },

    init(entity, payload, api) {
      api.notify(`#${entity.id}:voteStart`)
    },

    routeChange(entity, { route }, api) {
      if (route !== entity.id) return
      api.notify(`#${entity.id}:voteStart`)
    },

    destroy(entity) {
      clearTimers(entity.id)
    },

    langChange(entity, newLang) {
      entity.lang = newLang
      history.replaceState(history.state, "", ROUTES.home[newLang])
    },

    voteStart(entity, payload, api) {
      const { id } = entity
      clearTimers(id)
      entity.revealed = 0
      entity.isClosed = false

      if (prefersReducedMotion()) {
        entity.revealed = SEAT_COUNT
        entity.isClosed = true
        return
      }

      for (let i = 0; i < SEAT_COUNT; i++) {
        schedule(
          id,
          () => api.notify(`#${id}:seatReveal`),
          VOTE_DELAY_MS + i * SEAT_DELAY_MS,
        )
      }
      schedule(
        id,
        () => api.notify(`#${id}:voteClose`),
        VOTE_DELAY_MS + SEAT_COUNT * SEAT_DELAY_MS + RESULT_DELAY_MS,
      )
    },

    seatReveal(entity) {
      entity.revealed++
    },

    voteClose(entity) {
      entity.isClosed = true
    },

    async emailCopy(entity, payload, api) {
      const { id } = entity
      if (await copyText(CONTACT_EMAIL)) {
        api.notify(`#${id}:emailCopySuccess`)
      } else {
        selectEmail()
      }
    },

    emailCopySuccess(entity, payload, api) {
      entity.isCopied = true
      const { id } = entity
      setTimeout(() => api.notify(`#${id}:emailCopyReset`), COPY_FEEDBACK_MS)
    },

    emailCopyReset(entity) {
      entity.isCopied = false
    },

    render(entity, api) {
      const { id } = entity
      return this.renderHome({
        ...entity,
        onLangChange: (newLang) => api.notify(`#${id}:langChange`, newLang),
        onReplay: () => api.notify(`#${id}:voteStart`),
        onCopy: () => api.notify(`#${id}:emailCopy`),
        onWaitlistChange: (field) =>
          api.notify(`#${id}:waitlistFieldChange`, field),
      })
    },
  }
}

// Where the clipboard is out of reach, select the address so it can be copied by hand.
function selectEmail() {
  const range = document.createRange()
  range.selectNodeContents(document.getElementById("mail"))
  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
}

const META = {
  it: {
    title: "Plenaria · Impara a investire, da solo o con le persone che ami",
    // For search results, which cut it at about 155 characters; social
    // previews show the longer `description`.
    summary:
      "Impara a investire e decidi insieme: in gruppo con tesi, stime e voto, o da solo, in azioni ed ETF. Lezioni gratis. Apertura prevista nel 2028.",
    description:
      "Plenaria è il posto dove si decide insieme e si investe davvero: in gruppo con tesi, stime e voto, o da soli, in azioni ed ETF dal proprio conto. Lezioni gratis e conto demo per chi comincia. Apertura prevista nel 2028.",
  },
  en: {
    title:
      "Plenaria · Learn to invest, on your own or with the people you love",
    // For search results, which cut it at about 155 characters; social
    // previews show the longer `description`.
    summary:
      "Learn to invest and decide together: in a group with a thesis, estimates and a vote, or alone, in stocks and ETFs. Free lessons. Opening planned for 2028.",
    description:
      "Plenaria is the place where you decide together and invest for real: in a group with a thesis, estimates and a vote, or on your own, in stocks and ETFs from your own account. Free lessons and a demo account for beginners. Opening planned for 2028.",
  },
  ro: {
    title:
      "Plenaria · Învață să investești, singur sau cu oamenii pe care îi iubești",
    // For search results, which cut it at about 155 characters; social
    // previews show the longer `description`.
    summary:
      "Învață să investești și decide împreună: în grup, cu teză, estimări și vot, sau singur, în acțiuni și ETF-uri. Lecții gratuite. Deschidere prevăzută în 2028.",
    description:
      "Plenaria este locul unde se decide împreună și se investește cu adevărat: în grup, cu teză, estimări și vot, sau singur, în acțiuni și ETF-uri din contul propriu. Lecții gratuite și cont demo pentru începători. Deschidere prevăzută în 2028.",
  },
}

/**
 * The home page metadata. Title and description follow the language switch;
 * canonical URL and alternates stay those of the page served.
 *
 * @param {"en" | "it" | "ro"} servedLang
 */
export function createHomeMetadata(servedLang) {
  return (entity) => {
    const lang = entity?.lang ?? servedLang
    const { title, summary } = META[lang]

    return {
      title,
      lang,
      meta: {
        description: summary,
        ...socialMeta({
          ...META[servedLang],
          path: ROUTES.home[servedLang],
          lang: servedLang,
        }),
      },
      head: pageHead({
        ...localizedHead("home", servedLang),
        ogAlternates: LANGS.filter((code) => code !== servedLang),
        hasOrganization: true,
      }),
    }
  }
}
