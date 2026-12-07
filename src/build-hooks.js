import fs from "node:fs/promises"
import path from "node:path"

const OUT_DIR = "dist"

/**
 * Netlify answers unknown URLs with `/404.html`. SSX writes the page to
 * `/404/index.html` and hydrates it as the `/404` route, which an unknown URL
 * doesn't match, so the copy at `/404.html` is left static, without scripts.
 * It holds all three languages, so it doesn't move the visitor to theirs, nor
 * link versions in other languages: SSX's `/it/404/` and `/ro/404/` go.
 */
export async function afterBuild() {
  const source = path.join(OUT_DIR, "404", "index.html")
  const html = await fs.readFile(source, "utf-8").catch(() => null)
  if (html == null) return

  const staticHtml = html
    .replace(
      /<script type="application\/json" id="__SSX_PAGE__">.*?<\/script>/s,
      "",
    )
    .replace(/<script type="module"[^>]*><\/script>/g, "")
    .replace(/<script>\(function detectLocale.*?<\/script>\n?/s, "")
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n?/g, "")
  await fs.writeFile(path.join(OUT_DIR, "404.html"), staticHtml, "utf-8")
  await Promise.all(
    ["404", "it/404", "ro/404"].map((dir) =>
      fs.rm(path.join(OUT_DIR, dir), { recursive: true, force: true }),
    ),
  )
}
