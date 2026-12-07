import { Button } from "@inglorious/ui/button"
import { Checkbox } from "@inglorious/ui/checkbox"
import { Flex } from "@inglorious/ui/flex"
import { Input } from "@inglorious/ui/input"
import { Progress } from "@inglorious/ui/progress"
import { RadioGroup } from "@inglorious/ui/radio-group"
import { Select } from "@inglorious/ui/select"
import { html, nothing } from "@inglorious/web"

import { CHOOSE, getCountries } from "@/common/countries"
import { ROUTES } from "@/common/routes"

import styles from "./interview.module.css"
import { FIRST_STEP, LAST_STEP, screenNumber, STEPS } from "./questions.js"
import { LANGUAGES, TEXT } from "./text.js"

// Email and phone fields autocomplete and bring up the matching keyboard.
const CONTACT_TYPES = new Set(["email", "tel"])
const PERCENT = 100

/** An id from a field name, without the `[]` of the multiple ones. */
const toId = (...parts) => parts.join("-").replace(/\[\]/g, "")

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
   * @param {Object<string, string | string[] | boolean>} props.answers - The answers, by field name.
   * @param {(answer: { name: string, value: string | boolean, isMultiple?: boolean }) => void} props.onAnswer
   * @param {() => void} props.onBack
   * @param {() => void} props.onNext
   * @param {(event: KeyboardEvent) => void} props.onKeyDown
   * @param {(event: SubmitEvent) => void} props.onSubmit
   */
  renderInterview(props) {
    const { lang, step, source, isSending, answers, onAnswer } = props
    const ctx = { lang, answers, onAnswer }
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
        ${Progress.render({
          color: "primary",
          value: (screenNumber(step) / STEPS.length) * PERCENT,
          ariaLabel: progress,
        })}
      </div>
      ${STEPS.map(
        (screen, i) =>
          html`<fieldset class=${styles.step} ?hidden=${i !== step}>
            <legend>${screen.legend[lang]}</legend>
            ${screen.blocks.map((block) => this.renderBlock(block, ctx))}
          </fieldset>`,
      )}
      ${Flex.render({
        className: styles.nav,
        align: "center",
        gap: "sm",
        children: html`${Button.render({
            variant: "outline",
            hidden: step === FIRST_STEP,
            onClick: props.onBack,
            children: t.back,
          })}
          <span class=${styles.spacer}></span>
          ${Button.render({
            color: "primary",
            hidden: isLast,
            onClick: props.onNext,
            children: t.next,
          })}
          ${Button.render({
            color: "primary",
            buttonType: "submit",
            hidden: !isLast,
            isDisabled: isSending,
            children: t.send,
          })}`,
      })}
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

  renderBlock(block, ctx) {
    const { lang, answers, onAnswer } = ctx

    switch (block.kind) {
      case "hint":
        return html`<p class=${styles.hint}>${block.text[lang]}</p>`
      case "options":
        return this.renderOptions(block, ctx)
      case "field": {
        const isContact = CONTACT_TYPES.has(block.type)
        return Input.render({
          id: toId(block.name),
          name: block.name,
          inputType: block.type,
          label: html`${block.label[lang]} ${this.renderNote(block, lang)}`,
          placeholder: block.placeholder?.[lang] ?? "",
          value: answers[block.name] ?? "",
          isFullWidth: true,
          autocomplete: isContact ? block.type : undefined,
          inputmode: isContact ? block.type : undefined,
          onChange: (value) => onAnswer({ name: block.name, value }),
        })
      }
      case "select":
        return Select.render({
          id: toId(block.name),
          name: block.name,
          label: block.label[lang],
          value: answers[block.name] ?? "",
          options: this.getSelectOptions(block, lang),
          isFullWidth: true,
          onChange: (value) => onAnswer({ name: block.name, value }),
        })
      case "group":
        return html`<div class=${styles.sub}>
          ${block.label[lang]} ${this.renderNote(block, lang)}
          <div class=${styles[block.layout]}>
            ${this.renderOptions(block, ctx)}
          </div>
        </div>`
      case "row":
        return html`<div class=${styles.row2}>
          ${block.blocks.map((child) => this.renderBlock(child, ctx))}
        </div>`
      case "perk":
        return html`<p class=${styles.perk}>
          <b>${block.strong[lang]}</b> ${block.text[lang]}
        </p>`
      case "note":
        return html`<p class=${styles.note}>${block.text[lang]}</p>`
      case "consent": {
        const { before, href, link, after } = block.text[lang]
        return Checkbox.render({
          name: "consenso",
          value: "sì",
          label: html`${before}<a href=${href} target="_blank" rel="noopener"
              >${link}</a
            >${after}`,
          isChecked: !!answers.consenso,
          isRequired: true,
          onChange: (value) => onAnswer({ name: "consenso", value }),
        })
      }
    }
  },

  renderNote(block, lang) {
    return block.note
      ? html`<span class=${styles.optl}>${block.note[lang]}</span>`
      : nothing
  },

  // Radios are a ui RadioGroup; checkboxes, which allow several answers, a
  // column of ui Checkboxes. Both are drawn as cards.
  renderOptions({ input, name, options }, { lang, answers, onAnswer }) {
    if (input === "radio") {
      return RadioGroup.render({
        name,
        variant: "card",
        value: answers[name],
        options: options.map(({ value, label }) => ({
          value,
          label: label[lang],
        })),
        onChange: (value) => onAnswer({ name, value }),
      })
    }

    const checked = answers[name] ?? []
    return Flex.render({
      direction: "column",
      gap: "sm",
      children: options.map(({ value, label }) =>
        Checkbox.render({
          id: toId(name, value),
          name,
          value,
          variant: "card",
          label: label[lang],
          isChecked: checked.includes(value),
          onChange: () => onAnswer({ name, value, isMultiple: true }),
        }),
      ),
    })
  },

  getSelectOptions(block, lang) {
    return block.countries
      ? [{ value: "", label: CHOOSE[lang] }, ...getCountries(lang)]
      : block.options[lang]
  },
}
