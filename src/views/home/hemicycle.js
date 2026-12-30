import { html, svg } from "@inglorious/web"

import styles from "./hemicycle.module.css"

// Three sectors of seats around the presiding desk, with aisles of the same
// width all the way out between them. Rows hold more seats the farther they are
// from the desk: 2, 3, 4 and 5 per sector, 42 in all, within the 50 members a
// group can have. The radii keep the seats of every row equally far apart.
const SECTORS = 3
const AISLES = 2
const ROWS = [
  { radius: 62, seats: 2 },
  { radius: 94, seats: 3 },
  { radius: 126, seats: 4 },
  { radius: 158, seats: 5 },
]
const AISLE = 46 // between the centres of the seats on either side
const ARC_GAP = 1 // a row of n seats spans its arc in n - 1 steps
const CX = 180
const CY = 185
const R = 9
const ABSENT_R = 3
const NO_R = 7.75 // hollow seats: with their stroke, as wide as the filled ones
const DECIMALS = 1

// Seats fill from the left (π) to the right (0), and from the desk out where
// two seats share an angle, like a vote counted across the chamber.
const POSITIONS = ROWS.flatMap(({ radius: r, seats }) => {
  const aisle = AISLE / r
  const sector = (Math.PI - AISLES * aisle) / SECTORS

  return Array.from({ length: SECTORS }, (_, i) =>
    Array.from({ length: seats }, (_, k) => {
      const a =
        Math.PI - i * (sector + aisle) - (k * sector) / (seats - ARC_GAP)
      return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a), a, r }
    }),
  ).flat()
}).sort((p, q) => q.a - p.a || p.r - q.r)

export const SEAT_COUNT = POSITIONS.length
const YES = 26
const NO = 11 // the remaining 5 did not vote
const VOTERS = YES + NO

const SEATS = POSITIONS.map((seat, i) => ({
  ...seat,
  kind: i < YES ? "yes" : i < VOTERS ? "no" : "abs",
}))

const TEXT = {
  it: {
    title: `Un gruppo di ${SEAT_COUNT} membri vota`,
    example: "Esempio",
    label: "Emiciclo di voto",
    open: `Voto in corso · hanno votato ${VOTERS} membri su ${SEAT_COUNT}`,
    openSub: "Il risultato si vede alla chiusura.",
    closed: `Voto chiuso · ${YES} sì, ${NO} no · proposta approvata`,
    closedSub: "Ora ogni membro decide se confermare e per quale importo.",
    yes: "Sì",
    no: "No",
    abs: "Non votanti",
    replay: "Rivedi il voto",
  },
  en: {
    title: `A group of ${SEAT_COUNT} members votes`,
    example: "Example",
    label: "Voting hemicycle",
    open: `Voting open · ${VOTERS} of ${SEAT_COUNT} members have voted`,
    openSub: "The result is shown when voting closes.",
    closed: `Voting closed · ${YES} yes, ${NO} no · proposal approved`,
    closedSub: "Now each member decides whether to confirm, and for how much.",
    yes: "Yes",
    no: "No",
    abs: "Did not vote",
    replay: "Replay the vote",
  },
  ro: {
    title: `Un grup de ${SEAT_COUNT} de membri votează`,
    example: "Exemplu",
    label: "Hemiciclu de vot",
    open: `Vot în desfășurare · au votat ${VOTERS} din ${SEAT_COUNT} de membri`,
    openSub: "Rezultatul se vede la închiderea votului.",
    closed: `Vot închis · ${YES} da, ${NO} nu · propunere aprobată`,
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
