import "@/styles/base.css"

import { pageHead } from "@/common/head"
import { localizedHead } from "@/common/routes"

import { FIRST, FLOW, PRICE, STEP, template } from "./template.js"
import { TEXT } from "./text.js"

const TOAST_MS = 2600
const ANSWER_DELAY_MS = 450
const CONFIRM_DELAY_MS = 700
const PUBLISH_DELAY_MS = 900

const DEFAULT_ESTIMATE = 50
const DEFAULT_DEMO_AMOUNT = 200
const DEFAULT_AMOUNT = 300
const DEFAULT_SOLO_AMOUNT = 150

// Timers live outside the entity, which stays serializable; one set per entity.
const timers = new Map()

function schedule(id, key, fn, ms) {
  const entityTimers = timers.get(id) ?? new Map()
  timers.set(id, entityTimers)
  clearTimeout(entityTimers.get(key))
  entityTimers.set(key, setTimeout(fn, ms))
}

function clearTimers(id) {
  timers.get(id)?.forEach(clearTimeout)
  timers.delete(id)
}

/** The state of a tour from the start: what `create` and `restart` set. */
function reset(entity) {
  entity.screen = FLOW[FIRST]
  entity.name = ""
  entity.email = ""
  entity.isAdult = false
  entity.door = null
  entity.answer = null // the index of the quiz answer chosen
  entity.demoAmount = DEFAULT_DEMO_AMOUNT
  entity.isDemoDone = false
  entity.chat = [] // the questions asked: { question, isAnswered }
  entity.estimate = DEFAULT_ESTIMATE
  entity.isEstimateSent = false
  entity.confidence = "medium"
  entity.horizon = 1
  entity.vote = null
  entity.amount = DEFAULT_AMOUNT
  entity.isConfirmed = false
  entity.solo = 0
  entity.soloAmount = DEFAULT_SOLO_AMOUNT
  entity.hasThesis = false
  entity.isSoloSent = false
  entity.isMapOpen = false
  entity.toast = ""
  entity.isToastShown = false
}

/**
 * The clickable prototype: a tour of the app, one screen at a time, with sample
 * data. Nothing is sent anywhere.
 *
 * @param {"en" | "it" | "ro"} lang
 */
export function createPrototype(lang) {
  const t = TEXT[lang]

  return {
    ...template,

    create(entity) {
      reset(entity)
    },

    destroy(entity) {
      clearTimers(entity.id)
    },

    screenChange(entity, screen) {
      entity.screen = screen
      entity.isMapOpen = false
      window.scrollTo({ top: 0 })
    },

    next(entity, payload, api) {
      const { id, screen } = entity
      if (screen === "newProposal") {
        api.notify(`#${id}:screenChange`, "group")
      } else if (screen === "end") {
        api.notify(`#${id}:restart`)
      } else if (screen === "confirm" && !entity.isConfirmed) {
        api.notify(`#${id}:orderConfirm`)
      } else {
        const i = FLOW.indexOf(screen)
        if (i < FLOW.length - STEP) {
          api.notify(`#${id}:screenChange`, FLOW[i + STEP])
        }
      }
    },

    back(entity, payload, api) {
      const { id, screen } = entity
      if (screen === "newProposal") {
        api.notify(`#${id}:screenChange`, "group")
        return
      }
      const i = FLOW.indexOf(screen)
      if (i > FIRST) api.notify(`#${id}:screenChange`, FLOW[i - STEP])
    },

    restart(entity) {
      clearTimers(entity.id)
      reset(entity)
      window.scrollTo({ top: 0 })
    },

    mapToggle(entity, isOpen) {
      entity.isMapOpen = isOpen
    },

    toastShow(entity, text, api) {
      entity.toast = text
      entity.isToastShown = true
      const { id } = entity
      schedule(id, "toast", () => api.notify(`#${id}:toastHide`), TOAST_MS)
    },

    toastHide(entity) {
      entity.isToastShown = false
    },

    fieldChange(entity, { field, value }) {
      entity[field] = value
    },

    doorChoose(entity, door, api) {
      entity.door = door
      api.notify(`#${entity.id}:toastShow`, t.door.doors[door].toast)
    },

    quizAnswer(entity, answer, api) {
      if (entity.answer !== null) return
      entity.answer = answer
      api.notify(`#${entity.id}:toastShow`, t.lesson.toast)
    },

    demoBuy(entity, payload, api) {
      entity.isDemoDone = true
      api.notify(`#${entity.id}:toastShow`, t.demo.toast)
    },

    ask(entity, question, api) {
      if (entity.chat.some((entry) => entry.question === question)) return
      entity.chat.push({ question, isAnswered: false })
      const { id } = entity
      schedule(
        id,
        `answer${question}`,
        () => api.notify(`#${id}:answer`, question),
        ANSWER_DELAY_MS,
      )
    },

    answer(entity, question) {
      const entry = entity.chat.find((item) => item.question === question)
      if (entry) entry.isAnswered = true
    },

    proposalPublish(entity, payload, api) {
      const { id } = entity
      api.notify(`#${id}:toastShow`, t.newProposal.toast)
      schedule(
        id,
        "screen",
        () => api.notify(`#${id}:screenChange`, "group"),
        PUBLISH_DELAY_MS,
      )
    },

    estimateSend(entity, payload, api) {
      entity.isEstimateSent = true
      api.notify(`#${entity.id}:toastShow`, t.estimate.toast)
    },

    voteCast(entity, vote) {
      entity.vote = vote
    },

    orderConfirm(entity, payload, api) {
      const { id } = entity
      if (entity.amount < PRICE) {
        api.notify(`#${id}:toastShow`, t.confirm.tooLow)
        return
      }
      entity.isConfirmed = true
      api.notify(`#${id}:toastShow`, t.confirm.toast)
      schedule(
        id,
        "screen",
        () => api.notify(`#${id}:screenChange`, "execution"),
        CONFIRM_DELAY_MS,
      )
    },

    soloSend(entity, payload, api) {
      const item = t.solo.items[entity.solo]
      entity.isSoloSent = true
      api.notify(
        `#${entity.id}:toastShow`,
        t.solo.toast(item.short ?? item.name),
      )
    },

    render(entity, api) {
      const { id } = entity
      const notify = (event, payload) => api.notify(`#${id}:${event}`, payload)

      return this.renderPrototype({
        ...entity,
        lang,
        notify,
        onField: (field, value) => notify("fieldChange", { field, value }),
      })
    },
  }
}

/** @param {"en" | "it" | "ro"} lang */
export const createPrototypeMetadata = (lang) => ({
  title: TEXT[lang].title,
  lang,
  meta: {
    robots: "noindex, nofollow",
    description: TEXT[lang].description,
  },
  head: pageHead(localizedHead("prototype", lang)),
})
