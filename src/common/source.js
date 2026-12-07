const CODE_GROUP = 1
const START = 0
const MAX_LENGTH = 40

/**
 * The code of the link a visitor came from (`?da=...`), cleaned up as the forms send it.
 *
 * @param {string} [search] - A query string; the current one by default.
 * @returns {string} The code, or an empty string.
 */
export function readSource(search = globalThis.location?.search ?? "") {
  try {
    const match = /[?&]da=([^&#]*)/.exec(search)
    if (!match) return ""
    return decodeURIComponent(match[CODE_GROUP])
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "")
      .slice(START, MAX_LENGTH)
  } catch {
    return ""
  }
}

/**
 * The same code, from the query of a `routeChange` payload.
 *
 * @param {Object<string, string>} [query]
 * @returns {string}
 */
export function readSourceFromQuery(query = {}) {
  return query.da ? readSource(`?da=${encodeURIComponent(query.da)}`) : ""
}
