import { html } from "@inglorious/web"

import button from "./button.module.css"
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
 * The waiting-list form, collected by Netlify Forms as `lista-attesa`.
 */
export const WaitlistForm = {
  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {string} props.source - Where the sign-up comes from: `sito`, `link` or a `?da=` code.
   */
  render({ lang, source }) {
    const t = T[lang]
    const [beforeLink, link, afterLink] = t.consent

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
      <div class=${styles.field}>
        <label class=${styles.lbl} for="wl-email">Email</label>
        <input
          type="email"
          id="wl-email"
          name="email"
          required
          autocomplete="email"
          inputmode="email"
        />
      </div>
      <div class=${styles.field}>
        <label class=${styles.lbl} for="wl-paese">${t.country}</label>
        <select id="wl-paese" name="paese" required>
          <option value="">${CHOOSE[lang]}</option>
          ${getCountries(lang).map(
            ({ value, label }) =>
              html`<option value=${value}>${label}</option>`,
          )}
        </select>
      </div>
      <div class="${styles.field} ${styles.full}">
        <label class=${styles.lbl} for="wl-chi"
          >${t.who} <span class=${styles.opt}>${t.optional}</span></label
        >
        <select id="wl-chi" name="con_chi">
          <option value="">${CHOOSE[lang]}</option>
          ${t.with.map(
            ([value, label]) => html`<option value=${value}>${label}</option>`,
          )}
        </select>
      </div>
      <label class="${styles.check} ${styles.full}"
        ><input type="checkbox" name="intervista" value="sì" /><span
          >${t.chat}</span
        ></label
      >
      <label class="${styles.check} ${styles.full}"
        ><input type="checkbox" name="consenso" value="sì" required /><span
          >${beforeLink}<a href=${ROUTES.privacy[lang]}>${link}</a
          >${afterLink}</span
        ></label
      >
      <div class="${styles.actions} ${styles.full}">
        <button
          type="submit"
          class="${button.btn} ${button.primary} ${styles.submit}"
        >
          ${t.submit}
        </button>
        <p class=${styles.note}>${t.note}</p>
      </div>
    </form>`
  },
}
