// The values are what the forms send, in Italian, whatever the page language.
const COUNTRIES = [
  { value: "Italia", it: "Italia", en: "Italy", ro: "Italia" },
  { value: "Spagna", it: "Spagna", en: "Spain", ro: "Spania" },
  { value: "Francia", it: "Francia", en: "France", ro: "Franța" },
  { value: "Germania", it: "Germania", en: "Germany", ro: "Germania" },
  { value: "Romania", it: "Romania", en: "Romania", ro: "România" },
  {
    value: "Altro paese UE",
    it: "Altro paese dell'UE",
    en: "Another EU country",
    ro: "Altă țară din UE",
  },
  {
    value: "Fuori dall'UE",
    it: "Fuori dall'UE",
    en: "Outside the EU",
    ro: "În afara UE",
  },
]

// Romanian visitors find their own country right after Italy.
const ORDER = { ro: ["Italia", "Romania"] }

export const CHOOSE = { it: "Scegli", en: "Choose", ro: "Alege" }

/**
 * The countries a form offers, labelled in the page language.
 *
 * @param {"it" | "en" | "ro"} lang
 * @returns {Array<{ value: string, label: string }>}
 */
export function getCountries(lang) {
  const first = ORDER[lang] ?? []
  const sorted = [
    ...first.map((value) => COUNTRIES.find((c) => c.value === value)),
    ...COUNTRIES.filter((c) => !first.includes(c.value)),
  ]
  return sorted.map((country) => ({
    value: country.value,
    label: country[lang],
  }))
}
