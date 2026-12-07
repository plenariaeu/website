import { pageHead } from "@/common/head"
import { localizedHead } from "@/common/routes"
import { SoloPage } from "@/common/solo-page"
import { readSource, readSourceFromQuery } from "@/common/source"

import styles from "./interview.module.css"
import { PARTNERS } from "./partners.js"
import { FIRST_STEP, LAST_STEP, screenNumber } from "./questions.js"
import { template } from "./template.js"
import { TEXT } from "./text.js"

const DEFAULT_SOURCE = "sito"
const STAT_DIGITS = 2
const STEP = 1 // screens move one at a time

/** Sends a visit statistic, if Umami is there (see `pageHead`). */
function stat(name, source) {
  try {
    window.plStat?.(name, {
      da: source || DEFAULT_SOURCE,
      lingua: document.documentElement.lang || "",
    })
  } catch {
    // Statistics never get in the way of the interview.
  }
}

/**
 * The interview: twelve screens, one at a time, sent to Netlify Forms as
 * `intervista-2`. Statistics record the first time each screen is reached
 * (`intervista-s01`...) and the sending, never the answers.
 *
 * @param {"en" | "it" | "ro"} lang
 */
export function createInterview(lang) {
  return {
    ...template,

    create(entity) {
      entity.step = 0
      entity.maxStep = 0
      entity.source = DEFAULT_SOURCE
      entity.search = ""
      entity.isSending = false
      entity.answers = {}
    },

    init(entity) {
      entity.source = readSource() || DEFAULT_SOURCE
      entity.search = location.search
    },

    routeChange(entity, { route, query = {} }) {
      if (route !== entity.id) return
      entity.source = readSourceFromQuery(query) || DEFAULT_SOURCE
      const search = new URLSearchParams(query).toString()
      entity.search = search ? `?${search}` : ""
    },

    // The fields are controlled ui components, so the answers live here. Fields
    // that take several answers (`isMultiple`) toggle the value in a list.
    answerChange(entity, { name, value, isMultiple = false }) {
      if (!isMultiple) {
        entity.answers[name] = value
        return
      }
      const values = entity.answers[name] ?? []
      entity.answers[name] = values.includes(value)
        ? values.filter((item) => item !== value)
        : [...values, value]
    },

    stepNext(entity, payload, api) {
      api.notify(`#${entity.id}:stepChange`, entity.step + STEP)
    },

    stepBack(entity, payload, api) {
      api.notify(`#${entity.id}:stepChange`, entity.step - STEP)
    },

    stepChange(entity, step) {
      if (step < FIRST_STEP || step > LAST_STEP) return
      entity.step = step
      window.scrollTo({ top: 0 })

      if (step > entity.maxStep) {
        entity.maxStep = step
        const number = String(screenNumber(step)).padStart(STAT_DIGITS, "0")
        stat(`intervista-s${number}`, entity.source)
      }
    },

    // Netlify keeps one definition per form name, and so one `action`, for the
    // form on all three pages: sent natively, every answer would land on the same
    // thanks page. Sent with fetch, the page moves to its own thanks page, and
    // falls back to sending natively if fetch fails.
    async submit(entity, form, api) {
      const { id, source } = entity
      entity.isSending = true

      const thanks = form.getAttribute("action")
      try {
        const response = await fetch(thanks, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString(),
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        location.href = thanks + (PARTNERS[source] ? `#da=${source}` : "")
      } catch {
        api.notify(`#${id}:submitError`)
        form.submit()
      }
    },

    submitError(entity) {
      entity.isSending = false
    },

    render(entity, api) {
      const { id, step } = entity

      return SoloPage.render({
        lang,
        headClass: styles.ivh,
        head: this.renderHeader({ lang, search: entity.search }),
        content: this.renderInterview({
          ...entity,
          lang,
          onAnswer: (answer) => api.notify(`#${id}:answerChange`, answer),
          onBack: () => api.notify(`#${id}:stepBack`),
          onNext: () => api.notify(`#${id}:stepNext`),
          onKeyDown: (event) => {
            if (event.key !== "Enter" || step === LAST_STEP) return
            if (event.target.tagName === "TEXTAREA") return
            event.preventDefault()
            api.notify(`#${id}:stepNext`)
          },
          onSubmit: (event) => {
            stat("intervista-inviata", entity.source)
            if (!window.fetch || !window.FormData || !window.URLSearchParams) {
              return
            }
            event.preventDefault()
            api.notify(`#${id}:submit`, event.target)
          },
        }),
      })
    },
  }
}

/** @param {"en" | "it" | "ro"} lang */
export const createInterviewMetadata = (lang) => ({
  title: TEXT[lang].title,
  lang,
  meta: { robots: "noindex" },
  head: pageHead(localizedHead("interview", lang)),
})
