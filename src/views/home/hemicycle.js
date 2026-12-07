import { html, svg } from "@inglorious/web"

import styles from "./hemicycle.module.css"

// 35 seats on four arcs, around the presiding desk: radius and seats of each.
const ROWS = [
  { radius: 70, seats: 5 },
  { radius: 100, seats: 8 },
  { radius: 130, seats: 10 },
  { radius: 160, seats: 12 },
]
const CX = 180
const CY = 185
const R = 9
const ABSENT_R = 3.5
const NO_R = 7.5 // hollow seats: with their stroke, as wide as the filled ones
const DECIMALS = 1
const YES = 22
const NO = 9 // the remaining 4 did not vote

export const SEAT_COUNT = ROWS.map(({ seats }) => seats).reduce((a, b) => a + b)

const ARC_GAP = 1 // a row of n seats spans its half circle in n - 1 steps

// Seats fill from the left, row by row, like a vote counted across the chamber.
const SEATS = ROWS.flatMap(({ radius: r, seats }) =>
  Array.from({ length: seats }, (_, k) => {
    const a = Math.PI - (k * Math.PI) / (seats - ARC_GAP)
    return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a), a, r }
  }),
)
  .sort((p, q) => q.a - p.a || p.r - q.r)
  .map((seat, i) => ({
    ...seat,
    kind: i < YES ? "yes" : i < YES + NO ? "no" : "abs",
  }))

const TEXT = {
  it: {
    title: "Un gruppo di 35 membri vota",
    example: "Esempio",
    label: "Emiciclo di voto",
    open: "Voto in corso · hanno votato 31 membri su 35",
    openSub: "Il risultato si vede alla chiusura.",
    closed: "Voto chiuso · 22 sì, 9 no · proposta approvata",
    closedSub: "Ora ogni membro decide se confermare e per quale importo.",
    yes: "Sì",
    no: "No",
    abs: "Non votanti",
    replay: "Rivedi il voto",
  },
  en: {
    title: "A group of 35 members votes",
    example: "Example",
    label: "Voting hemicycle",
    open: "Voting open · 31 of 35 members have voted",
    openSub: "The result is shown when voting closes.",
    closed: "Voting closed · 22 yes, 9 no · proposal approved",
    closedSub: "Now each member decides whether to confirm, and for how much.",
    yes: "Yes",
    no: "No",
    abs: "Did not vote",
    replay: "Replay the vote",
  },
  ro: {
    title: "Un grup de 35 de membri votează",
    example: "Exemplu",
    label: "Hemiciclu de vot",
    open: "Vot în desfășurare · au votat 31 din 35 de membri",
    openSub: "Rezultatul se vede la închiderea votului.",
    closed: "Vot închis · 22 da, 9 nu · propunere aprobată",
    closedSub: "Acum fiecare membru decide dacă confirmă și pentru ce sumă.",
    yes: "Da",
    no: "Nu",
    abs: "Nu au votat",
    replay: "Revezi votul",
  },
}

/**
 * The voting chamber in the hero: hidden ballots while the vote is open, revealed
 * one seat at a time when it closes.
 */
export const Hemicycle = {
  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {number} props.revealed - How many seats show their vote.
   * @param {boolean} props.isClosed - Whether the result is announced.
   * @param {() => void} props.onReplay
   */
  render({ lang, revealed, isClosed, onReplay }) {
    const t = TEXT[lang]

    return html`<figure
      class=${styles.chamber}
      style="margin:0"
      aria-describedby="vote-status"
    >
      <div class=${styles.chamberHead}>
        <span class=${styles.chamberTitle}>${t.title}</span>
        <span class="eyebrow">${t.example}</span>
      </div>
      <svg
        id="hemicycle"
        viewBox="0 0 360 200"
        role="img"
        aria-label=${t.label}
      >
        ${this.renderSeats(revealed)}
      </svg>
      <div class=${styles.status} id="vote-status" aria-live="polite">
        <span class=${styles.statusLine}>${isClosed ? t.closed : t.open}</span>
        <span class=${styles.statusSub}
          >${isClosed ? t.closedSub : t.openSub}</span
        >
      </div>
      <div class=${styles.legend}>
        <span><i class="${styles.dot} ${styles.yes}"></i>${t.yes}</span>
        <span><i class="${styles.dot} ${styles.no}"></i>${t.no}</span>
        <span><i class="${styles.dot} ${styles.abs}"></i>${t.abs}</span>
        <button type="button" class=${styles.replay} @click=${onReplay}>
          ${t.replay}
        </button>
      </div>
    </figure>`
  },

  /**
   * The seats and the presiding desk, for an SVG with a `0 0 360 200` view box.
   * The social cards draw them too.
   *
   * @param {number} revealed - How many seats show their vote.
   */
  renderSeats(revealed) {
    return svg`${SEATS.map((seat, i) => this.renderSeat(seat, i < revealed))}
      <rect x="160" y="178" width="40" height="10" rx="3" style="fill: var(--navy-line)"></rect>`
  },

  renderSeat({ x, y, kind }, isShown) {
    let r = R
    let className = styles.seat
    if (kind === "abs") {
      r = ABSENT_R
      className = `${styles.seat} ${styles.abs}`
    } else if (isShown) {
      r = kind === "yes" ? R : NO_R
      className = `${styles.seat} ${styles[kind]}`
    }

    return svg`<circle cx=${x.toFixed(DECIMALS)} cy=${y.toFixed(DECIMALS)} r=${r} class=${className}></circle>`
  },
}
