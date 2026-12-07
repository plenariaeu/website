import { html, nothing } from "@inglorious/web"

import button from "@/common/button.module.css"
import { CHOOSE, getCountries } from "@/common/countries"
import { ROUTES } from "@/common/routes"

import styles from "./interview.module.css"
import { FIRST_STEP, LAST_STEP, screenNumber, STEPS } from "./questions.js"
import { LANGUAGES, TEXT } from "./text.js"

// Email and phone fields autocomplete and bring up the matching keyboard.
const CONTACT_TYPES = new Set(["email", "tel"])
const PERCENT = 100

export const template = {
  render(props) {
    return this.renderInterview(props)
  },

  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {number} props.step - The screen shown, from 0.
   * @param {string} props.source - The `?da=` code, or `sito`.
   * @param {string} props.search - The query string, passed on to the other languages.
   * @param {boolean} props.isSending
   * @param {() => void} props.onBack
   * @param {() => void} props.onNext
   * @param {(event: KeyboardEvent) => void} props.onKeyDown
   * @param {(event: SubmitEvent) => void} props.onSubmit
   */
  renderInterview(props) {
    const { lang, step, source, isSending } = props
    const t = TEXT[lang]
    const isLast = step === LAST_STEP
    const progress = t.progress
      .replace("{n}", screenNumber(step))
      .replace("{tot}", STEPS.length)

    return html`<form
      class=${styles.iv}
      id="iv"
      name="intervista-2"
      method="POST"
      action=${ROUTES.interviewThanks[lang]}
      data-netlify="true"
      netlify-honeypot="bot-field"
      @keydown=${props.onKeyDown}
      @submit=${props.onSubmit}
    >
      <input type="hidden" name="form-name" value="intervista-2" />
      <input type="hidden" name="lingua" value=${lang} />
      <input type="hidden" name="fonte" value=${source} />
      <p class="hp">
        <label
          >Do not fill in
          <input name="bot-field" tabindex="-1" autocomplete="off"
        /></label>
      </p>
      <div class=${styles.prog}>
        <span class=${styles.lbl}>${progress}</span>
        <div class=${styles.bar}>
          <i
            style="width: ${(screenNumber(step) / STEPS.length) * PERCENT}%"
          ></i>
        </div>
      </div>
      ${STEPS.map(
        (screen, i) =>
          html`<fieldset class=${styles.step} ?hidden=${i !== step}>
            <legend>${screen.legend[lang]}</legend>
            ${screen.blocks.map((block) => this.renderBlock(block, lang))}
          </fieldset>`,
      )}
      <div class=${styles.nav}>
        <button
          type="button"
          class="${button.btn} ${button.ghost} ${styles.back}"
          ?hidden=${step === FIRST_STEP}
          @click=${props.onBack}
        >
          ${t.back}
        </button>
        <span class=${styles.spacer}></span>
        <button
          type="button"
          class="${button.btn} ${button.primary}"
          ?hidden=${isLast}
          @click=${props.onNext}
        >
          ${t.next}
        </button>
        <button
          type="submit"
          class="${button.btn} ${button.primary}"
          ?hidden=${!isLast}
          ?disabled=${isSending}
        >
          ${t.send}
        </button>
      </div>
    </form>`
  },

  renderHeader({ lang, search }) {
    const t = TEXT[lang]

    return html`<h1 class=${styles.title}>${t.heading}</h1>
      <p class=${styles.intro}>${t.intro}</p>
      <p class=${styles.perkTop}>${t.perk}</p>
      <p class=${styles.langs}>
        ${LANGUAGES.map(([code, name]) =>
          code === lang
            ? html`<span>${name}</span> `
            : html`<a href="${ROUTES.interview[code]}${search}" hreflang=${code}
                >${name}</a
              > `,
        )}
      </p>`
  },

  renderBlock(block, lang) {
    switch (block.kind) {
      case "hint":
        return html`<p class=${styles.hint}>${block.text[lang]}</p>`
      case "options":
        return html`<div class=${styles.opts}>
          ${this.renderOptions(block, lang)}
        </div>`
      case "field":
        return html`<label class=${styles.sub}
          >${block.label[lang]} ${this.renderNote(block, lang)}<input
            type=${block.type}
            name=${block.name}
            placeholder=${block.placeholder?.[lang] ?? nothing}
            autocomplete=${CONTACT_TYPES.has(block.type) ? block.type : nothing}
            inputmode=${CONTACT_TYPES.has(block.type) ? block.type : nothing}
        /></label>`
      case "select":
        return html`<label class=${styles.sub}
          >${block.label[lang]}<select name=${block.name}>
            ${this.renderSelectOptions(block, lang)}
          </select></label
        >`
      case "group":
        return html`<div class=${styles.sub}>
          ${block.label[lang]} ${this.renderNote(block, lang)}
          <div class=${styles[block.layout]}>
            ${this.renderOptions(block, lang)}
          </div>
        </div>`
      case "row":
        return html`<div class=${styles.row2}>
          ${block.blocks.map((child) => this.renderBlock(child, lang))}
        </div>`
      case "perk":
        return html`<p class=${styles.perk}>
          <b>${block.strong[lang]}</b> ${block.text[lang]}
        </p>`
      case "note":
        return html`<p class=${styles.note}>${block.text[lang]}</p>`
      case "consent": {
        const { before, href, link, after } = block.text[lang]
        return html`<label class=${styles.check}
          ><input type="checkbox" name="consenso" value="sì" required /><span
            >${before}<a href=${href} target="_blank" rel="noopener">${link}</a
            >${after}</span
          ></label
        >`
      }
    }
  },

  renderNote(block, lang) {
    return block.note
      ? html`<span class=${styles.optl}>${block.note[lang]}</span>`
      : nothing
  },

  renderOptions({ input, name, options }, lang) {
    return options.map(
      ({ value, label }) =>
        html`<label class=${styles.opt}
          ><input type=${input} name=${name} value=${value} /><span
            >${label[lang]}</span
          ></label
        >`,
    )
  },

  renderSelectOptions(block, lang) {
    const options = block.countries
      ? [{ value: "", label: CHOOSE[lang] }, ...getCountries(lang)]
      : block.options[lang]

    return options.map(
      ({ value, label }) => html`<option value=${value}>${label}</option>`,
    )
  },
}
