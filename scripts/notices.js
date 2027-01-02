import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import process from "node:process"

const OUTPUT = "THIRD-PARTY-NOTICES.md"
const FONTS = [
  { name: "DM Sans", file: "licenses/DM-Sans-OFL.txt" },
  { name: "Space Grotesk", file: "licenses/Space-Grotesk-OFL.txt" },
]
// Development dependencies whose code ends up in the native apps.
const NATIVE = ["@capacitor/android", "@capacitor/ios"]
const FORGE = "@inglorious/"
const FONT_AWESOME = "@iconify-icons/fa7-"
const LICENSE_FILE = /^(licen[cs]e|copying|notice)/i
const FENCE = "```"

const all = installed()
const production = new Set(installed("--prod").map(({ id }) => id))
const isShipped = ({ id, name }) => production.has(id) || NATIVE.includes(name)
const shipped = all.filter(isShipped)
const tools = all.filter((component) => !isShipped(component))

writeFileSync(
  OUTPUT,
  `${[
    intro(),
    forge(),
    icons(),
    fonts(),
    section(
      "Components",
      `The packages installed with the product, unmodified: some only run while it is
built. Where a package offers a choice with the GPL, the other license applies.
The source of each is on <https://www.npmjs.com>.\n\n${table(shipped)}`,
    ),
    section(
      "Development tools",
      `They build and check the product, and are not part of it.\n\n${table(tools)}`,
    ),
    section("License texts", texts(shipped)),
  ]
    .filter(Boolean)
    .join("\n\n")}\n`,
)
process.stdout.write(
  `${OUTPUT}: ${shipped.length} components, ${tools.length} development tools\n`,
)

/** The installed packages, one entry for each version. */
function installed(...flags) {
  const byLicense = JSON.parse(
    execFileSync("pnpm", ["licenses", "list", "--json", ...flags], {
      encoding: "utf8",
    }),
  )
  return Object.values(byLicense)
    .flat()
    .flatMap(({ name, versions, paths, license }) =>
      versions.map((version, i) => ({
        id: `${name}@${version}`,
        name,
        version,
        license,
        folder: paths[i],
      })),
    )
    .sort((a, b) => a.id.localeCompare(b.id, "en"))
}

function section(title, body) {
  return `## ${title}\n\n${body}`
}

function intro() {
  return `# Third-party notices

Plenaria's own code is covered by [LICENSE](LICENSE). The components below belong
to their authors and keep their own licenses.

\`pnpm notices\` writes this file from the installed packages: run it after
changing a dependency.`
}

function forge() {
  return section(
    "Inglorious Forge",
    `Copyright © 2025 Inglorious Coderz Srl, MIT License. This project uses its
\`${FORGE}*\` packages and was generated with \`@inglorious/create-app\`: the
generated files that remain are covered by the same license, whose text is below.
Source: <https://github.com/IngloriousCoderz/inglorious-forge>`,
  )
}

function icons() {
  if (!shipped.some(({ name }) => name.startsWith(FONT_AWESOME))) return null
  return section(
    "Icons",
    `Font Awesome Free 7 icons by [Fonticons, Inc.](https://fontawesome.com),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), packaged by
[Iconify](https://iconify.design). Shown in the app's colors and sizes. Brand icons
are trademarks of their owners.`,
  )
}

function fonts() {
  const licenses = FONTS.filter(({ file }) => existsSync(file))
  return section(
    "Fonts",
    licenses
      .map(({ name, file }) => `### ${name}\n\n${quote(readText(file))}`)
      .join("\n\n"),
  )
}

function table(components) {
  const rows = components.map(
    ({ name, version, license }) => `| ${name} | ${version} | ${license} |`,
  )
  return [
    "| Package | Version | License |",
    "| --- | --- | --- |",
    ...rows,
  ].join("\n")
}

/** Each license text once, with the packages it comes with. */
function texts(components) {
  const byText = new Map()
  const without = []
  for (const component of components) {
    const files = licenseFiles(component.folder)
    if (!files.length) without.push(component)
    for (const file of files) {
      const text = readText(file)
      const key = createHash("sha256")
        .update(text.replace(/\s+/g, " "))
        .digest("hex")
      const entry = byText.get(key) ?? { text, ids: [] }
      entry.ids.push(component.id)
      byText.set(key, entry)
    }
  }
  const quoted = [...byText.values()].map(
    ({ text, ids }) => `### ${ids.join(", ")}\n\n${quote(text)}`,
  )
  if (without.length) {
    quoted.push(
      `### Packages that come without a license text\n\n${table(without)}`,
    )
  }
  return quoted.join("\n\n")
}

function licenseFiles(folder) {
  return readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile() && LICENSE_FILE.test(entry.name))
    .map(({ name }) => path.join(folder, name))
}

function readText(file) {
  return readFileSync(file, "utf8").replaceAll("\r\n", "\n").trim()
}

// Some license files are Markdown with code of their own.
function quote(text) {
  return `${FENCE}text\n${text.replaceAll(FENCE, "'''")}\n${FENCE}`
}
