import { html, nothing } from "@inglorious/web"

import { ROUTES } from "@/common/routes"

import s from "./prototype.module.css"
import { TEXT } from "./text.js"

// Screens are numbered from one, and move one at a time.
export const STEP = 1
export const FIRST = 0
const NONE = 0
const HALF = 2

// The screens in the order of the tour. `newProposal` is an optional branch off
// `group`, outside the count.
export const FLOW = [
  "registration",
  "door",
  "lesson",
  "demo",
  "assistant",
  "account",
  "invite",
  "group",
  "proposal",
  "estimate",
  "discussion",
  "vote",
  "result",
  "confirm",
  "execution",
  "diary",
  "solo",
  "end",
]
const MAP = [...FLOW]
MAP.splice(FLOW.indexOf("group") + STEP, NONE, "newProposal")

export const PRICE = 48.3 // the sample price of the world ETF
const FEE_RATE = 0.005
const FEE_MIN = 0.89
const FEE_MAX = 5
const PERCENT = 100
const GROUP_SIZE = 7
const OTHERS_TOTAL = 2028.6 // what the other four members invested
const ESTIMATE_MIN = 35
const ESTIMATE_MAX = 65
const DEMO_CASH = 10000
const RIGHT_ANSWER = 1
const LESSON_DAY = 3 // today's lesson completes the fourth day of the streak
const MEMBERS = ["S", "M", "L", "E", "G", "A"]
const EXECUTED = ["S", "M", "L", "A"]
const OTHERS = [
  { name: "Sara", price: 54 },
  { name: "Marco", price: 51 },
  { name: "Luca", price: 44 },
  { name: "Elena", price: 50 },
  { name: "Giulia", price: 49 },
  { name: "Andrea", price: 47 },
]
const DEMO_CHIPS = { small: 100, medium: 200, large: 500 }
const AMOUNT_CHIPS = { small: 100, medium: 300, large: 500, larger: 1000 }
const LEVELS = ["low", "medium", "high"]
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const MIN_NAME = 2

const fee = (amount) => Math.min(FEE_MAX, Math.max(FEE_MIN, amount * FEE_RATE))

const CENTS = 2

const eur = (value, locale, digits = CENTS) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    currencyDisplay: "narrowSymbol",
    useGrouping: "always",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)

const number = (value, locale) =>
  new Intl.NumberFormat(locale, { useGrouping: "always" }).format(value)

/** Whole units of the ETF an amount buys, their value and the fee. */
function order(amount) {
  const units = Math.floor(Math.max(amount, NONE) / PRICE)
  const value = units * PRICE
  return { units, value, fee: units > NONE ? fee(value) : NONE }
}

const isRegistered = ({ name, email, isAdult }) =>
  name.trim().length >= MIN_NAME && EMAIL.test(email.trim()) && isAdult

function isNextDisabled(props) {
  switch (props.screen) {
    case "registration":
      return !isRegistered(props)
    case "door":
      return !props.door
    case "lesson":
      return props.answer === null
    case "estimate":
      return !props.isEstimateSent
    case "vote":
      return !props.vote
    default:
      return false
  }
}

const value = (event) => event.target.value
const numberValue = (event) => parseFloat(event.target.value) || NONE

export const template = {
  /**
   * @param {Object} props - The entity, with:
   * @param {"en" | "it" | "ro"} props.lang
   * @param {(event: string, payload?: unknown) => void} props.notify
   * @param {(field: string, value: unknown) => void} props.onField
   */
  renderPrototype(props) {
    const { lang, screen, notify } = props
    const t = TEXT[lang]
    const i = FLOW.indexOf(screen)
    const isBranch = !FLOW.includes(screen)
    const n = (isBranch ? FLOW.indexOf("group") : i) + STEP

    return html`<div class=${s.stage} lang=${lang}>
      <div class=${s.phone}>
        <header class=${s.top}>
          <div class=${s.row}>
            <a class=${s.brand} href=${ROUTES.home[lang]}>Plenaria</a
            ><span class=${s.demoTag}>${t.demoTag}</span>
          </div>
          <div class=${s.prog}>
            <i style="width: ${(n / FLOW.length) * PERCENT}%"></i>
          </div>
          <div class=${s.step}>
            <span>${isBranch ? t.branch : t.stepOf(n, FLOW.length)}</span
            ><button type="button" @click=${() => notify("mapToggle", true)}>
              ${t.map}
            </button>
          </div>
        </header>

        <main class=${s.main}>${this.renderScreen({ ...props, t })}</main>

        <nav class=${s.navbar} aria-label=${t.navLabel}>
          <button
            type="button"
            class="${s.btn} ${s.ghost} ${s.back}"
            ?hidden=${screen === FLOW[FIRST]}
            @click=${() => notify("back")}
          >
            ${t.back}
          </button>
          <button
            type="button"
            class=${s.btn}
            ?disabled=${isNextDisabled(props)}
            @click=${() => notify("next")}
          >
            ${t.next[screen]}
          </button>
        </nav>

        <div
          class="${s.toast} ${props.isToastShown ? s.on : ""}"
          role="status"
          aria-live="polite"
        >
          ${props.toast}
        </div>
        ${props.isMapOpen ? this.renderMap(props, t) : nothing}
      </div>
    </div>`
  },

  renderMap({ screen, notify }, t) {
    return html`<div
      class=${s.map}
      @click=${(event) => {
        if (event.target === event.currentTarget) notify("mapToggle", false)
      }}
    >
      <div class=${s.sheet}>
        <h3>${t.mapTitle}</h3>
        ${MAP.map((id) => {
          const i = FLOW.indexOf(id)
          return html`<button
            type="button"
            class=${id === screen ? s.cur : ""}
            @click=${() => notify("screenChange", id)}
          >
            <i>${FLOW.includes(id) ? i + STEP : "+"}</i>${t.names[id]}
          </button>`
        })}
      </div>
    </div>`
  },

  renderScreen(props) {
    switch (props.screen) {
      case "registration":
        return this.renderRegistration(props)
      case "door":
        return this.renderDoor(props)
      case "lesson":
        return this.renderLesson(props)
      case "demo":
        return this.renderDemo(props)
      case "assistant":
        return this.renderAssistant(props)
      case "account":
        return this.renderAccount(props)
      case "invite":
        return this.renderInvite(props)
      case "group":
        return this.renderGroup(props)
      case "newProposal":
        return this.renderNewProposal(props)
      case "proposal":
        return this.renderProposal(props)
      case "estimate":
        return this.renderEstimate(props)
      case "discussion":
        return this.renderDiscussion(props)
      case "vote":
        return this.renderVote(props)
      case "result":
        return this.renderResult(props)
      case "confirm":
        return this.renderConfirm(props)
      case "execution":
        return this.renderExecution(props)
      case "diary":
        return this.renderDiary(props)
      case "solo":
        return this.renderSolo(props)
      default:
        return this.renderEnd(props)
    }
  },

  renderHead(eyebrow, title, id) {
    return html`<span class=${s.eyebrow}>${eyebrow}</span>
      <h1 id=${id ?? nothing}>${title}</h1>`
  },

  renderGuard(content) {
    return html`<div class=${s.guard}>${content}</div>`
  },

  renderKv(label, content, style) {
    return html`<div class=${s.kv} style=${style ?? nothing}>
      <span>${label}</span><b>${content}</b>
    </div>`
  },

  renderChips(options, selected, onSelect) {
    return html`<div class=${s.chips}>
      ${options.map(
        ([key, label]) =>
          html`<button
            type="button"
            class="${s.chip} ${key === selected ? s.sel : ""}"
            aria-pressed=${String(key === selected)}
            @click=${() => onSelect(key)}
          >
            ${label}
          </button>`,
      )}
    </div>`
  },

  renderAvatars(initials, you) {
    return html`<div class=${s.members}>
      ${initials.map((letter) => html`<span class=${s.av}>${letter}</span>`)}
      <span class="${s.av} ${s.me}">${you}</span>
    </div>`
  },

  renderRegistration({ t, name, email, isAdult, onField }) {
    const r = t.registration
    return html`<section class=${s.screen}>
      ${this.renderHead(r.eyebrow, r.title)}
      <p>${r.intro}</p>
      <div class=${s.card}>
        <label class=${s.field}
          >${r.name}<input
            type="text"
            .value=${name}
            placeholder=${r.namePlaceholder}
            autocomplete="off"
            @input=${(event) => onField("name", value(event))}
        /></label>
        <label class=${s.field}
          >${r.email}<input
            type="text"
            .value=${email}
            placeholder=${r.emailPlaceholder}
            inputmode="email"
            autocomplete="off"
            @input=${(event) => onField("email", value(event))}
        /></label>
        <label class=${s.field}
          >${r.country}<select>
            ${r.countries.map((country) => html`<option>${country}</option>`)}
          </select></label
        >
        <label class=${s.check}
          ><input
            type="checkbox"
            .checked=${isAdult}
            @change=${(event) => onField("isAdult", event.target.checked)}
          /><span>${r.age}</span></label
        >
        <p class=${s.muted}>${r.notSent}</p>
      </div>
      ${this.renderGuard(r.guard)}
    </section>`
  },

  renderDoor({ t, door, notify }) {
    const d = t.door
    return html`<section class=${s.screen}>
      ${this.renderHead(d.eyebrow, d.title)}
      <p>${d.intro}</p>
      <div class=${s.door}>
        ${Object.entries(d.doors).map(
          ([key, { name, text }]) =>
            html`<button
              type="button"
              class="${s.item} ${door === key ? s.sel : ""}"
              aria-pressed=${String(door === key)}
              @click=${() => notify("doorChoose", key)}
            >
              <span class=${s.n}>${name}</span><span class=${s.s}>${text}</span>
            </button>`,
        )}
      </div>
      <div class="${s.card} ${s.soft}">
        <h3>${d.insideTitle}</h3>
        ${d.inside.map(
          (content, i) =>
            html`<div class=${s.rule}>
              <span class=${s.ic}>${i + STEP}</span><span>${content}</span>
            </div>`,
        )}
      </div>
    </section>`
  },

  renderLesson({ t, door, answer, notify }) {
    const l = t.lesson
    const lesson = l.lessons[door ?? "zero"]
    const isAnswered = answer !== null
    const streak = isAnswered ? LESSON_DAY + STEP : LESSON_DAY

    return html`<section class=${s.screen}>
      ${this.renderHead(l.eyebrow, lesson.title)}
      <div class=${s.card}>
        <div class=${s.kv}>
          <span>${l.streak}</span
          ><span class=${s.streak}>
            ${l.days.map(
              (day, i) => html`<i class=${i < streak ? s.on : ""}>${day}</i>`,
            )}
          </span>
        </div>
        <p>${lesson.text}</p>
      </div>
      <div class=${s.card}>
        <h3>${l.question}</h3>
        <div class=${s.qa}>
          ${l.answers.map((text, i) => {
            let state = ""
            if (isAnswered && i === RIGHT_ANSWER) state = s.ok
            else if (isAnswered && i === answer) state = s.ko
            return html`<button
              type="button"
              class="${s.item} ${state}"
              ?disabled=${isAnswered}
              @click=${() => notify("quizAnswer", i)}
            >
              <span class=${s.n}>${text}</span>
            </button>`
          })}
        </div>
        ${
          isAnswered
            ? html`<p class=${s.muted}>
                ${answer === RIGHT_ANSWER ? l.right : l.wrong}
              </p>`
            : nothing
        }
      </div>
      ${this.renderGuard(l.guard)}
    </section>`
  },

  renderDemo({ t, demoAmount, isDemoDone, notify, onField }) {
    const d = t.demo
    const { locale } = t
    const { units, value: total, fee: cost } = order(demoAmount)

    return html`<section class=${s.screen}>
      ${this.renderHead(d.eyebrow, d.title)}
      <div class="${s.card} ${s.navy}">
        ${this.renderKv(d.cash, eur(DEMO_CASH, locale))}
        <p>${d.cashNote}</p>
      </div>
      <div class=${s.card}>
        <h3>${d.etf}</h3>
        <p class=${s.muted}>${d.price}</p>
        <label class=${s.field}
          >${d.amount}<input
            type="number"
            .value=${String(demoAmount)}
            min="0"
            step="10"
            @input=${(event) => onField("demoAmount", numberValue(event))}
        /></label>
        ${this.renderChips(
          Object.values(DEMO_CHIPS).map((amount) => [
            amount,
            eur(amount, locale, NONE),
          ]),
          demoAmount,
          (amount) => onField("demoAmount", amount),
        )}
        ${this.renderKv(d.units, units)}
        ${this.renderKv(d.value, eur(total, locale))}
        ${this.renderKv(d.fee, eur(cost, locale))}
        <button
          type="button"
          class=${s.btn}
          ?disabled=${units === NONE || isDemoDone}
          @click=${() => notify("demoBuy")}
        >
          ${isDemoDone ? d.bought : d.buy}
        </button>
      </div>
      ${
        isDemoDone
          ? html`<div class="${s.card} ${s.soft}">
              <h3>${d.doneTitle}</h3>
              <p>${d.done}</p>
            </div>`
          : nothing
      }
    </section>`
  },

  renderAssistant({ t, chat, notify }) {
    const a = t.assistant
    const asked = new Set(chat.map(({ question }) => question))

    return html`<section class=${s.screen}>
      ${this.renderHead(a.eyebrow, a.title)}
      <div class=${s.card}>
        <div class=${s.chat}>
          <div class="${s.bub} ${s.ai}">
            <span class=${s.lab}>${a.label}</span>${a.hello}
          </div>
          ${chat.map(({ question, isAnswered }) => {
            const { question: text, answer, note } = a.questions[question]
            return html`<div class="${s.bub} ${s.me}">${text}</div>
              ${
                isAnswered
                  ? html`<div class="${s.bub} ${s.ai}">
                      <span class=${s.lab}>${a.label}</span>${answer}<span
                        class=${s.note}
                        >${note}</span
                      >
                    </div>`
                  : nothing
              }`
          })}
        </div>
      </div>
      <div class=${s.qa}>
        ${a.questions.map(
          ({ question }, i) =>
            html`<button
              type="button"
              class=${s.item}
              ?disabled=${asked.has(i)}
              @click=${() => notify("ask", i)}
            >
              <span class=${s.n}>${question}</span>
            </button>`,
        )}
      </div>
      ${this.renderGuard(a.guard)}
    </section>`
  },

  renderAccount({ t }) {
    const a = t.account
    return html`<section class=${s.screen}>
      ${this.renderHead(a.eyebrow, a.title)}
      <p>${a.intro}</p>
      <div class="${s.card} ${s.soft}">
        ${a.steps.map(
          (content, i) =>
            html`<div class=${s.rule}>
              <span class=${s.ic}>${i + STEP}</span><span>${content}</span>
            </div>`,
        )}
      </div>
      ${this.renderGuard(a.guard)}
    </section>`
  },

  renderInvite({ t }) {
    const v = t.invite
    return html`<section class=${s.screen}>
      ${this.renderHead(v.eyebrow, v.title)}
      <div class=${s.card}>
        ${this.renderAvatars(MEMBERS, t.you)}
        <p>${v.intro}</p>
      </div>
      <div class="${s.card} ${s.soft}">
        <h3>${v.rulesTitle}</h3>
        ${v.rules.map(
          ([icon, content]) =>
            html`<div class=${s.rule}>
              <span class=${s.ic}>${icon}</span><span>${content}</span>
            </div>`,
        )}
      </div>
      ${this.renderGuard(v.guard)}
    </section>`
  },

  renderGroup({ t, notify }) {
    const g = t.group
    const DONE_PHASES = 2 // thesis and estimates
    return html`<section class=${s.screen}>
      ${this.renderHead(g.eyebrow, g.title)}
      <div class=${s.card} style="border-color: var(--acc2)">
        <div class=${s.kv}>
          <span>${g.proposalBy}</span
          ><span class="${s.pill} ${s.warn}">${g.open}</span>
        </div>
        <h3>${g.etf}</h3>
        <p class=${s.muted}>${g.quote}</p>
        <div class=${s.steps}>
          ${g.phases.map(
            (phase, i) =>
              html`<div class=${i < DONE_PHASES ? s.on : ""}>${phase}</div>`,
          )}
        </div>
      </div>
      <div class=${s.card}>
        ${this.renderKv(g.used, g.usedValue)}
        ${this.renderKv(
          g.last,
          html`<span style="white-space: normal">${g.lastValue}</span>`,
        )}
        ${this.renderKv(g.devil, "Luca")}
      </div>
      <button
        type="button"
        class="${s.btn} ${s.sec}"
        @click=${() => notify("screenChange", "newProposal")}
      >
        ${g.write}
      </button>
    </section>`
  },

  renderNewProposal({ t, horizon, onField, notify }) {
    const p = t.newProposal
    return html`<section class=${s.screen}>
      ${this.renderHead(p.eyebrow, p.title)}
      <p class=${s.muted}>${p.intro}</p>
      <label
        >${p.instrument}
        <select>
          ${p.instruments.map((item) => html`<option>${item}</option>`)}
        </select></label
      >
      <label>${p.facts} <textarea>${p.factsText}</textarea></label>
      <label>${p.opinion} <textarea>${p.opinionText}</textarea></label>
      <label>${p.horizon}</label>
      ${this.renderChips(
        p.horizons.map((label, i) => [i, label]),
        horizon,
        (i) => onField("horizon", i),
      )}
      <label>${p.risk} <input type="text" value=${p.riskText} /></label>
      <label
        >${p.amount} <input type="number" value="200" min="25" step="25"
      /></label>
      <label
        >${p.conflicts}
        <select>
          ${p.conflictOptions.map((item) => html`<option>${item}</option>`)}
        </select></label
      >
      <button
        type="button"
        class=${s.btn}
        @click=${() => notify("proposalPublish")}
      >
        ${p.publish}
      </button>
      <p class=${s.muted}>${p.note}</p>
    </section>`
  },

  renderProposal({ t }) {
    const p = t.proposal
    return html`<section class=${s.screen}>
      ${this.renderHead(p.eyebrow, p.title)}
      <div class=${s.card}>
        ${p.facts.map(([label, content]) => this.renderKv(label, content))}
      </div>
      <div class="${s.card} ${s.soft}">
        <h3>${p.factsTitle}</h3>
        <p>${p.factsText}</p>
        <h3>${p.opinionTitle}</h3>
        <p>${p.opinionText}</p>
      </div>
      <p class=${s.muted}>${p.signature}</p>
    </section>`
  },

  renderEstimate({ t, estimate, isEstimateSent, confidence, onField, notify }) {
    const e = t.estimate
    const { locale } = t
    const all = [...OTHERS.map(({ price }) => price), estimate].sort(
      (a, b) => a - b,
    )
    const median = all[Math.floor(all.length / HALF)]
    const range = ESTIMATE_MAX - ESTIMATE_MIN

    return html`<section class=${s.screen}>
      ${this.renderHead(e.eyebrow, e.title)}
      <div class=${s.hiddenNote}>
        <span class=${s.ic}>?</span><span>${e.hidden}</span>
      </div>
      ${
        isEstimateSent
          ? html`<div class=${s.card}>
              ${this.renderKv(
                e.mine,
                e.mineValue(eur(estimate, locale), e.levels[confidence]),
              )}
              <h3>${e.groupTitle}</h3>
              <div class=${s.est}>
                ${OTHERS.map(
                  ({ name, price }) =>
                    html`<div class=${s.row}>
                        <span>${name}</span><b>${eur(price, locale)}</b>
                      </div>
                      <div class=${s.bar}>
                        <i
                          style="width: ${Math.round(
                            ((price - ESTIMATE_MIN) / range) * PERCENT,
                          )}%"
                        ></i>
                      </div>`,
                )}
              </div>
              ${this.renderKv(e.median, eur(median, locale))}
              <p class=${s.muted}>${e.note}</p>
            </div>`
          : html`<div class=${s.card}>
              <label>${e.question}</label>
              <div class=${s.big}>${eur(estimate, locale)}</div>
              <input
                type="range"
                min=${ESTIMATE_MIN}
                max=${ESTIMATE_MAX}
                step="0.5"
                .value=${String(estimate)}
                aria-label=${e.rangeLabel}
                @input=${(event) => onField("estimate", numberValue(event))}
              />
              <label>${e.confidence}</label>
              ${this.renderChips(
                LEVELS.map((level) => [level, e.levels[level]]),
                confidence,
                (level) => onField("confidence", level),
              )}
              <button
                type="button"
                class=${s.btn}
                @click=${() => notify("estimateSend")}
              >
                ${e.send}
              </button>
            </div>`
      }
    </section>`
  },

  renderDiscussion({ t }) {
    const d = t.discussion
    return html`<section class=${s.screen}>
      ${this.renderHead(d.eyebrow, d.title)}
      <p class=${s.muted}>${d.intro}</p>
      ${d.messages.map(
        ({ name, text, isDevil }) =>
          html`<div class="${s.msg} ${isDevil ? s.devil : ""}">
            <span class=${s.av}>${name.charAt(FIRST)}</span>
            <div class=${s.b}><b>${name}</b>${text}</div>
          </div>`,
      )}
      <div class="${s.card} ${s.soft}">
        <label
          >${d.comment}
          <textarea placeholder=${d.placeholder}></textarea>
        </label>
        <p class=${s.muted}>${d.note}</p>
      </div>
    </section>`
  },

  renderVote({ t, vote, notify }) {
    const v = t.vote
    return html`<section class=${s.screen}>
      ${this.renderHead(v.eyebrow, v.title)}
      <div class=${s.hiddenNote}>
        <span class=${s.ic}>∙</span><span>${v.hidden}</span>
      </div>
      <div class=${s.vote}>
        ${[
          ["yes", v.yesButton],
          ["no", v.noButton],
        ].map(
          ([key, label]) =>
            html`<button
              type="button"
              class=${vote === key ? s.sel : ""}
              aria-pressed=${String(vote === key)}
              @click=${() => notify("voteCast", key)}
            >
              ${label}
            </button>`,
        )}
      </div>
      ${
        vote
          ? html`<div class=${s.card}>
              ${this.renderKv(v.mine, v[vote])}
              ${this.renderKv(v.voters, v.reserved)}
              ${this.renderKv(v.result, v.atClose)}
              <p class=${s.muted}>${v.change}</p>
              <button
                type="button"
                class="${s.btn} ${s.orange}"
                @click=${() => notify("screenChange", "result")}
              >
                ${v.close}
              </button>
            </div>`
          : nothing
      }
    </section>`
  },

  renderResult({ t, vote }) {
    const r = t.result
    const OTHER_YES = 4
    const OTHER_NO = 2
    const yes = OTHER_YES + (vote === "yes" ? STEP : NONE)
    const no = OTHER_NO + (vote === "no" ? STEP : NONE)
    const width = (count) => Math.round((count / GROUP_SIZE) * PERCENT)

    return html`<section class=${s.screen}>
      ${this.renderHead(r.eyebrow, r.title)}
      <div class=${s.card}>
        <div class=${s.est}>
          <div class=${s.row}><span>${t.vote.yes}</span><b>${yes}</b></div>
          <div class=${s.bar}><i style="width: ${width(yes)}%"></i></div>
          <div class=${s.row}><span>${t.vote.no}</span><b>${no}</b></div>
          <div class=${s.bar}>
            <i style="width: ${width(no)}%; background: var(--muted)"></i>
          </div>
        </div>
        <div class=${s.kv}>
          <span>${r.quorum}</span
          ><span class="${s.pill} ${s.ok}">${r.quorumReached}</span>
        </div>
        <div class=${s.kv}>
          <span>${r.majority}</span
          ><span class="${s.pill} ${s.ok}">${r.majorityReached}</span>
        </div>
      </div>
      ${this.renderGuard(r.guard)}
    </section>`
  },

  renderConfirm({ t, amount, isConfirmed, onField, notify }) {
    const c = t.confirm
    const { locale } = t
    const { units, value: total, fee: cost } = order(amount)
    const rest = Math.max(amount - total - cost, NONE)

    return html`<section class=${s.screen}>
      ${this.renderHead(c.eyebrow, c.title)}
      <div class=${s.card}>
        ${this.renderKv(c.buy, "ETF MSCI World")}
        ${this.renderKv(c.price, eur(PRICE, locale))}
        <label>${c.amount}</label>
        ${this.renderChips(
          Object.values(AMOUNT_CHIPS).map((chip) => [
            chip,
            number(chip, locale),
          ]),
          amount,
          (chip) => onField("amount", chip),
        )}
        <input
          type="number"
          .value=${String(amount)}
          min="25"
          step="5"
          aria-label=${c.amountLabel}
          @input=${(event) => onField("amount", numberValue(event))}
        />
        ${this.renderKv(c.units, units)}
        ${this.renderKv(c.value, eur(total, locale))}
        ${this.renderKv(c.fee, eur(cost, locale))}
        ${this.renderKv(c.rest, eur(rest, locale))}
        <div class=${s.kv} style="font-size: 16px">
          <span><b>${c.total}</b></span
          ><b>${eur(total + cost, locale)}</b>
        </div>
      </div>
      ${this.renderGuard(c.guard)}
      <button
        type="button"
        class=${s.btn}
        ?disabled=${units === NONE || isConfirmed}
        @click=${() => notify("orderConfirm")}
      >
        ${isConfirmed ? c.confirmed : c.button}
      </button>
    </section>`
  },

  renderExecution({ t, amount }) {
    const x = t.execution
    const { locale } = t
    const { units, value: total, fee: cost } = order(amount)
    const EXECUTION_PRICE = 48.42
    const onNavy = "color: var(--onnavy2)"
    const white = "color: #fff"
    const navyKv = (label, content) =>
      html`<div class=${s.kv}>
        <span style=${onNavy}>${label}</span><b style=${white}>${content}</b>
      </div>`

    return html`<section class=${s.screen}>
      ${this.renderHead(x.eyebrow, x.title)}
      <div class="${s.card} ${s.navy}">
        ${navyKv(x.confirmedBy, x.confirmedValue)}
        ${navyKv(x.aggregate, eur(OTHERS_TOTAL + total, locale))}
        ${navyKv(x.price, eur(EXECUTION_PRICE, locale))}
        ${navyKv(x.time, x.timeValue)}
      </div>
      <div class=${s.card}>
        <h3>${x.yourAccount}</h3>
        ${this.renderKv(x.units, units)}
        ${this.renderKv(x.paid, eur(EXECUTION_PRICE, locale))}
        ${this.renderKv(x.fee, eur(cost, locale))}
        ${this.renderKv(
          x.holder,
          html`<span style="white-space: normal">${x.holderValue}</span>`,
        )}
        <p class=${s.muted}>${x.note}</p>
      </div>
      ${this.renderAvatars(EXECUTED, t.you)}
    </section>`
  },

  renderDiary({ t, estimate }) {
    const d = t.diary
    const CALIBRATION = 72
    const CLOSE_ESTIMATES = 7

    return html`<section class=${s.screen}>
      ${this.renderHead(d.eyebrow, d.title)}
      <div class=${s.cal}>
        <div class=${s.card}>
          <span class=${s.muted}>${d.calibration}</span
          ><span class=${s.big}>${CALIBRATION}</span
          ><span class=${s.muted}>${d.calibrationNote}</span>
        </div>
        <div class=${s.card}>
          <span class=${s.muted}>${d.close}</span
          ><span class=${s.big}>${CLOSE_ESTIMATES}</span
          ><span class=${s.muted}>${d.closeNote}</span>
        </div>
      </div>
      <div class=${s.card}>
        <h3>${d.closedTitle}</h3>
        <div class=${s.tl}>
          ${d.entries.map(
            ({ date, name, text, isClose }) =>
              html`<div class=${s.e}>
                <span class=${s.d}>${date}</span
                ><span
                  ><b>${name}</b> · ${text} ·
                  <span class="${s.pill} ${isClose ? s.ok : s.no}"
                    >${isClose ? d.near : d.far}</span
                  ></span
                >
              </div>`,
          )}
          <div class=${s.e}>
            <span class=${s.d}>${d.today}</span
            ><span
              ><b>ETF MSCI World</b> ·
              ${d.todayText(eur(estimate, t.locale))}</span
            >
          </div>
        </div>
      </div>
      <div class="${s.card} ${s.soft}">
        <h3>${d.boardTitle}</h3>
        ${d.board.map(({ name, score }) => this.renderKv(name, score))}
        <p class=${s.muted}>${d.boardNote}</p>
      </div>
    </section>`
  },

  renderSolo({ t, solo, soloAmount, hasThesis, isSoloSent, onField, notify }) {
    const o = t.solo
    return html`<section class=${s.screen}>
      ${this.renderHead(o.eyebrow, o.title)}
      <p class=${s.muted}>${o.intro}</p>
      <div class=${s.list}>
        ${o.items.map(
          ({ name, kind, price }, i) =>
            html`<button
              type="button"
              class="${s.item} ${solo === i ? s.sel : ""}"
              aria-pressed=${String(solo === i)}
              @click=${() => onField("solo", i)}
            >
              <span
                ><span class=${s.n}>${name}</span><br /><span class=${s.s}
                  >${kind}</span
                ></span
              ><span class=${s.p}>${price}</span>
            </button>`,
        )}
      </div>
      <div class=${s.card}>
        <label
          >${o.amount}<input
            type="number"
            .value=${String(soloAmount)}
            min="25"
            step="5"
            @input=${(event) => onField("soloAmount", numberValue(event))}
        /></label>
        ${this.renderKv(
          o.fee,
          eur(soloAmount > NONE ? fee(soloAmount) : NONE, t.locale),
        )}
        <label class=${s.sw}
          ><span>${o.addThesis}</span
          ><input
            type="checkbox"
            .checked=${hasThesis}
            @change=${(event) => onField("hasThesis", event.target.checked)}
        /></label>
        ${
          hasThesis
            ? html`<label
                >${o.thesis}<textarea
                  placeholder=${o.thesisPlaceholder}
                ></textarea>
              </label>`
            : nothing
        }
        <button type="button" class=${s.btn} @click=${() => notify("soloSend")}>
          ${isSoloSent ? o.sent : o.button}
        </button>
      </div>
      ${this.renderGuard(o.guard)}
    </section>`
  },

  renderEnd({ t, lang, notify }) {
    const e = t.end
    const waitlist = ROUTES.waitlist[lang]
    const link = html`<a href=${waitlist}>www.plenaria.eu${waitlist}</a>`

    return html`<section class=${s.screen}>
      ${this.renderHead(e.eyebrow, e.title)}
      <div class=${s.end}>
        ${e.rows.map(
          ([icon, content]) =>
            html`<div class=${s.row}>
              <span class=${s.ic}>${icon}</span><span>${content}</span>
            </div>`,
        )}
      </div>
      <div class="${s.card} ${s.soft}">
        <h3>${e.missingTitle}</h3>
        <p>${e.missing}</p>
      </div>
      <div class="${s.card} ${s.navy}">
        <h3 style="color: #fff">${e.ctaTitle}</h3>
        <p>${e.cta(link)}</p>
      </div>
      <button
        type="button"
        class="${s.btn} ${s.sec}"
        @click=${() => notify("restart")}
      >
        ${e.restart}
      </button>
    </section>`
  },
}
