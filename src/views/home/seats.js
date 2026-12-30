import { html, svg } from "@inglorious/web"

import styles from "./seats.module.css"

const PITCH = 10 // between the centres of two seats
const HALF = 2
const R = 3.6
const HOLLOW_R = 3 // with its stroke, as wide as a filled seat
const ROWS = 5
const HUNDRED = 100
const MIDDLE = PITCH / HALF
const INSET = MIDDLE - R // so that the first seat lines up with the text

const center = (index) => index * PITCH + MIDDLE

/** The seats of the hemicycle, lined up to count something: steps, shares, votes. */
export const Seats = {
  /**
   * A row of seats, the first ones or a single one taken.
   *
   * @param {Object} props
   * @param {number} props.total
   * @param {number} props.taken - How many seats are filled, from the left.
   * @param {string} [props.label] - What the row says; without it, it is decorative.
   */
  renderRow({ total, taken, label }) {
    const seats = Array.from({ length: total }, (_, i) =>
      i < taken
        ? svg`<circle class=${styles.taken} cx=${center(i)} cy=${MIDDLE} r=${R}></circle>`
        : svg`<circle class=${styles.free} cx=${center(i)} cy=${MIDDLE} r=${HOLLOW_R}></circle>`,
    )
    const viewBox = `${INSET} 0 ${total * PITCH} ${PITCH}`

    return label
      ? html`<svg
          class=${styles.row}
          viewBox=${viewBox}
          role="img"
          aria-label=${label}
        >
          ${seats}
        </svg>`
      : html`<svg class=${styles.row} viewBox=${viewBox} aria-hidden="true">
          ${seats}
        </svg>`
  },

  /**
   * A share of a hundred seats, filled column by column from the left, as the
   * hemicycle does. Decorative: the exact figure is written next to it.
   *
   * @param {number} percent - Rounded to whole seats.
   */
  renderShare(percent) {
    const taken = Math.round(percent)
    const seats = Array.from(
      { length: HUNDRED },
      (_, i) =>
        svg`<circle class=${i < taken ? styles.taken : styles.empty} cx=${center(Math.floor(i / ROWS))} cy=${center(i % ROWS)} r=${R}></circle>`,
    )

    return html`<svg
      class=${styles.share}
      viewBox="${INSET} 0 ${(HUNDRED / ROWS) * PITCH} ${ROWS * PITCH}"
      preserveAspectRatio="xMinYMid meet"
      aria-hidden="true"
    >
      ${seats}
    </svg>`
  },
}
