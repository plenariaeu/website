import { Button } from "@inglorious/ui/button"
import { Card } from "@inglorious/ui/card"
import { Checkbox } from "@inglorious/ui/checkbox"
import { Flex } from "@inglorious/ui/flex"
import { Grid } from "@inglorious/ui/grid"
import { Input } from "@inglorious/ui/input"
import { Select } from "@inglorious/ui/select"
import { html } from "@inglorious/web"

import { CHOOSE, getCountries } from "./countries.js"
import { ROUTES } from "./routes.js"
import styles from "./waitlist-form.module.css"

const T = {
  it: {
    country: "Paese in cui vivi",
    who: "Con chi investiresti?",
    optional: "(facoltativo)",
    chat: "Sono disponibile per una chiacchierata di 20 minuti per aiutarvi a costruire Plenaria.",
    consent: ["Ho almeno 18 anni e ho letto l'", "informativa privacy", "."],
    submit: "Iscrivimi",
    note: "Ti scriviamo solo per l'apertura e il pilota. Puoi cancellarti quando vuoi.",
    with: [
      ["Amici", "Con gli amici"],
      ["Famiglia", "Con la famiglia"],
      ["Colleghi", "Con i colleghi"],
      ["Community o club", "Con una community o un club"],
      ["Da solo per ora", "Da solo, per ora"],
    ],
  },
  en: {
    country: "Country you live in",
    who: "Who would you invest with?",
    optional: "(optional)",
    chat: "I am happy to have a 20-minute chat to help you build Plenaria.",
    consent: ["I am at least 18 and have read the ", "privacy notice", "."],
    submit: "Sign me up",
    note: "We will only write about the opening and the pilot. You can unsubscribe at any time.",
    with: [
      ["Amici", "With friends"],
      ["Famiglia", "With family"],
      ["Colleghi", "With colleagues"],
      ["Community o club", "With a community or club"],
      ["Da solo per ora", "On my own, for now"],
    ],
  },
  ro: {
    country: "Țara în care locuiești",
    who: "Cu cine ai investi?",
    optional: "(opțional)",
    chat: "Sunt disponibil pentru o discuție de 20 de minute ca să vă ajut să construiți Plenaria.",
    consent: [
      "Am cel puțin 18 ani și am citit ",
      "nota de confidențialitate",
      ".",
    ],
    submit: "Înscrie-mă",
    note: "Îți scriem doar despre deschidere și despre pilot. Te poți dezabona oricând.",
    with: [
      ["Amici", "Cu prietenii"],
      ["Famiglia", "Cu familia"],
      ["Colleghi", "Cu colegii"],
      ["Community o club", "Cu o comunitate sau un club"],
      ["Da solo per ora", "Singur, deocamdată"],
    ],
  },
}

/**
 * The handlers of a type that shows the waiting-list form: the fields are
 * controlled, so their values live in `entity.waitlist`.
 */
export const waitlistFormHandlers = {
  waitlistFieldChange(entity, { name, value }) {
    entity.waitlist ??= {}
    entity.waitlist[name] = value
  },
}

/**
 * The waiting-list form, collected by Netlify Forms as `lista-attesa`.
 */
export const WaitlistForm = {
  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {string} props.source - Where the sign-up comes from: `sito`, `link` or a `?da=` code.
   * @param {Object<string, string | boolean>} [props.values] - The field values, by name.
   * @param {(field: { name: string, value: string | boolean }) => void} props.onChange
   */
  render({ lang, source, values = {}, onChange }) {
    const t = T[lang]
    const [beforeLink, link, afterLink] = t.consent
    const change = (name) => (value) => onChange({ name, value })
    const choose = { value: "", label: CHOOSE[lang] }

    return html`<form
      class=${styles.wl}
      id="wl"
      name="lista-attesa"
      method="POST"
      action=${ROUTES.waitlistThanks[lang]}
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="lista-attesa" />
      <input type="hidden" name="lingua" value=${lang} />
      <input type="hidden" name="fonte" value=${source} />
      <p class="hp">
        <label
          >Non compilare / Do not fill in
          <input name="bot-field" tabindex="-1" autocomplete="off"
        /></label>
      </p>
      ${Card.render({
        element: "div",
        bodyPadding: "lg",
        children: Grid.render({
          columns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
          gap: "lg",
          children: html`${Input.render({
              id: "wl-email",
              name: "email",
              label: "Email",
              inputType: "email",
              value: values.email ?? "",
              isRequired: true,
              isFullWidth: true,
              autocomplete: "email",
              inputmode: "email",
              onChange: change("email"),
            })}
            ${Select.render({
              id: "wl-paese",
              name: "paese",
              label: t.country,
              value: values.paese ?? "",
              options: [choose, ...getCountries(lang)],
              isRequired: true,
              isFullWidth: true,
              onChange: change("paese"),
            })}
            <div class=${styles.full}>
              ${Select.render({
                id: "wl-chi",
                name: "con_chi",
                label: html`${t.who}
                  <span class=${styles.opt}>${t.optional}</span>`,
                value: values.con_chi ?? "",
                options: [
                  choose,
                  ...t.with.map(([value, label]) => ({ value, label })),
                ],
                isFullWidth: true,
                onChange: change("con_chi"),
              })}
            </div>
            <div class=${styles.full}>
              ${Checkbox.render({
                name: "intervista",
                value: "sì",
                label: t.chat,
                isChecked: !!values.intervista,
                onChange: change("intervista"),
              })}
            </div>
            <div class=${styles.full}>
              ${Checkbox.render({
                name: "consenso",
                value: "sì",
                label: html`${beforeLink}<a href=${ROUTES.privacy[lang]}
                    >${link}</a
                  >${afterLink}`,
                isChecked: !!values.consenso,
                isRequired: true,
                onChange: change("consenso"),
              })}
            </div>
            ${Flex.render({
              className: styles.full,
              align: "center",
              wrap: "wrap",
              gap: "md",
              children: html`${Button.render({
                  buttonType: "submit",
                  color: "primary",
                  size: "lg",
                  children: t.submit,
                })}
                <p class=${styles.note}>${t.note}</p>`,
            })}`,
        }),
      })}
    </form>`
  },
}
