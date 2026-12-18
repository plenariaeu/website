import { html } from "@inglorious/web"

// Survey-exchange sites that send respondents with a `?da=` code: after the interview,
// the thanks page shows the code to enter on that site to collect their points.
// `text`, by language, replaces the thanks page's generic line when the site asks
// for its own wording.
export const PARTNERS = {
  "principianti-web-surveycircle": {
    name: "SurveyCircle",
    code: "JQRG-6R9Q-VT67-HR9H",
  },
  "web-surveyswap": {
    name: "SurveySwap",
    code: "XQ1M-2SEL-F0U3",
    text: {
      en: html`The following code gives you Karma that can be used to get free
        research participants at SurveySwap.io. Go to:
        <a
          href="https://surveyswap.io/sr/XQ1M-2SEL-F0U3"
          target="_blank"
          rel="noopener"
          >https://surveyswap.io/sr/XQ1M-2SEL-F0U3</a
        >
        Or enter the code manually:`,
    },
  },
}
