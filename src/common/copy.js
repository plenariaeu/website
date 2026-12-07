const FEEDBACK_MS = 1800
const FIRST = 0

/**
 * Copies text to the clipboard.
 *
 * @param {string} text
 * @returns {Promise<boolean>} Whether it was copied.
 */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * Opens the system share sheet for a URL where there is one, or else copies it.
 *
 * @param {string} url
 * @returns {Promise<boolean>} Whether it was copied, so the button can say so.
 */
export async function shareOrCopy(url) {
  if (navigator.share) {
    await navigator.share({ url }).catch(() => {})
    return false
  }
  return copyText(url)
}

/**
 * Handlers that show "Copied" on a button for a moment: notify `copySuccess`
 * with a key naming the button, and render its label from `entity.copiedKey`.
 */
export const copyHandlers = {
  copySuccess(entity, key, api) {
    entity.copiedKey = key
    const { id } = entity
    setTimeout(() => api.notify(`#${id}:copyReset`, key), FEEDBACK_MS)
  },

  copyReset(entity, key) {
    if (entity.copiedKey === key) entity.copiedKey = null
  },
}

/**
 * Writes an address as HTML character references, so that it reads normally on
 * the page but plain-text harvesters don't find it in the source.
 *
 * @param {string} text
 * @returns {string}
 */
export function encodeEntities(text) {
  return [...text].map((char) => `&#${char.codePointAt(FIRST)};`).join("")
}
