import { Badge } from "@inglorious/ui/badge"
import { Button } from "@inglorious/ui/button"
import { Card } from "@inglorious/ui/card"
import { Flex } from "@inglorious/ui/flex"
import { Grid } from "@inglorious/ui/grid"
import { html } from "@inglorious/web"
import { unsafeHTML } from "@inglorious/web/directives/unsafe-html"

import { BackToTop } from "@/common/back-to-top"
import band from "@/common/band.module.css"
import { encodeEntities } from "@/common/copy"
import { Logo } from "@/common/logo"
import { SOCIAL } from "@/common/organization"
import { LANGS, ROUTES } from "@/common/routes"
import { THEME, Wrap } from "@/common/theme"
import { WaitlistForm } from "@/common/waitlist-form"

import { Hemicycle } from "./hemicycle.js"
import styles from "./home.module.css"
import { Seats } from "./seats.js"

export const CONTACT_EMAIL = "gualtiero@plenaria.eu"
const PHONE = "+393391253684"
const WHATSAPP = "https://wa.me/393391253684"
const PHONE_LABEL = "+39 339 1253684"

/** Picks the text in the page language from the English, Italian and Romanian ones. */
const tr = (lang) => (en, it, ro) => ({ en, it, ro })[lang]

// The classes of a small outline ui Button, for the links written as raw HTML.
const LINK_BUTTON = "iw-button iw-button-outline iw-button-default iw-button-sm"

// Columns at least `min` wide, as many as fit.
const columns = (min) => `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))`

/** A mailto link whose address is written as character references, see `encodeEntities`. */
const mailLink = (address, className, label = encodeEntities(address)) =>
  unsafeHTML(
    `<a class="${className}" href="${encodeEntities(`mailto:${address}`)}">${label}</a>`,
  )

// The shares in the problem section, in percent.
const SHARES = { deposits: 70, literacy: 18, poorerHalf: 7.2 }

// The example group in the rules: with eight seats, every majority is a whole
// number of votes.
const GROUP = 8
const ONE_SEAT = 1
const SIMPLE_MAJORITY = 5
const THREE_QUARTERS = 6

const PHONE_ICON = html`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path
    d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
  ></path>
</svg>`

const CHAT_ICON = html`<svg
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"></path>
</svg>`

export const template = {
  render(props) {
    return this.renderHome(props)
  },

  /**
   * @param {Object} props
   * @param {"en" | "it" | "ro"} props.lang
   * @param {number} props.revealed
   * @param {boolean} props.isClosed
   * @param {boolean} props.isCopied
   * @param {(lang: "en" | "it" | "ro") => void} props.onLangChange
   * @param {() => void} props.onReplay
   * @param {() => void} props.onCopy
   * @param {(field: { name: string, value: string | boolean }) => void} props.onWaitlistChange
   */
  renderHome(props) {
    return html`<div id="site" class="${THEME} home" lang=${props.lang}>
      <header class=${band.band}>
        ${this.renderTopbar(props)} ${this.renderHero(props)}
      </header>
      <main>
        ${this.renderProblem(props)} ${this.renderGroups(props)}
        ${this.renderPath(props)} ${this.renderOffer(props)}
        ${this.renderRules(props)} ${this.renderEurope(props)}
        ${this.renderAbout(props)} ${this.renderWaitlist(props)}
        ${this.renderContact(props)}
      </main>
      ${this.renderFooter(props)} ${BackToTop.render(props.lang)}
    </div>`
  },

  renderTopbar({ lang, onLangChange }) {
    const t = tr(lang)
    const links = [
      ["gruppi", t("In a group", "In gruppo", "În grup")],
      ["come-funziona", t("The path", "Il percorso", "Parcursul")],
      [
        "cosa-puoi-fare",
        t("What you can do", "Cosa puoi fare", "Ce poți face"),
      ],
      ["regole", t("Rules", "Regole", "Reguli")],
      ["europa", t("Europe", "Europa", "Europa")],
      ["chi-siamo", t("About", "Chi siamo", "Despre noi")],
      ["lista", t("Waiting list", "Lista d'attesa", "Lista de așteptare")],
      ["contatti", t("Contact", "Contatti", "Contact")],
    ]

    return Wrap.render({
      children: Flex.render({
        className: band.topbar,
        justify: "between",
        align: "center",
        wrap: "wrap",
        gap: "md",
        children: html`<a href=${ROUTES.home[lang]} aria-label="Plenaria"
            >${Logo.render(band.logo)}</a
          >
          ${Flex.render({
            element: "nav",
            className: styles.topnav,
            align: "center",
            wrap: "wrap",
            gap: "lg",
            "aria-label": "Menu",
            children: html`${Flex.render({
                element: "span",
                className: styles.navlinks,
                wrap: "wrap",
                gap: "lg",
                children: links.map(
                  ([id, label]) => html`<a href="#${id}">${label}</a>`,
                ),
              })}
              <span
                class=${styles.lang}
                role="group"
                aria-label="Language / Lingua / Limba"
              >
                ${LANGS.map((code) =>
                  Button.render({
                    variant: "ghost",
                    size: "xs",
                    shape: "pill",
                    className: "on-navy",
                    isPressed: lang === code,
                    isAriaPressed: lang === code,
                    lang: code,
                    onClick: () => onLangChange(code),
                    children: code.toUpperCase(),
                  }),
                )}
              </span>`,
          })}`,
      }),
    })
  },

  renderHero({ lang, revealed, isClosed, onReplay }) {
    const t = tr(lang)

    return Wrap.render({
      id: "top",
      className: styles.hero,
      children: html`<div>
          <p class="eyebrow">
            ${t(
              "Deciding together, investing for real · opening planned for 2028",
              "Decidere insieme, investire davvero · apertura prevista nel 2028",
              "Decidem împreună, investim cu adevărat · deschidere prevăzută în 2028",
            )}
          </p>
          <h1>
            ${t(
              "Learn to invest. On your own or with the people you love.",
              "Impara a investire. Da solo o con le persone che ami.",
              "Învață să investești. Singur sau cu oamenii pe care îi iubești.",
            )}
          </h1>
          <p class=${styles.lead}>
            ${t(
              "Sharing always makes it better. Plenaria is the place where you decide together and invest for real: the group chooses with a method (thesis, estimates, vote), each member confirms their own order and the partner broker executes it, in each member’s own account. You can also invest on your own, in stocks and ETFs, and if you are starting from zero you get there with one short lesson a day, a demo account and an assistant. Our mission is to make financial education simple and accessible to everyone.",
              "Condividere è sempre più bello. Plenaria è il posto dove si decide insieme e si investe davvero: il gruppo sceglie con un metodo (tesi, stime, voto), ognuno conferma il proprio ordine e lo esegue il broker partner, sul conto di ciascuno. Investi anche da solo, in azioni ed ETF, e se cominci da zero ci arrivi con una lezione breve al giorno, un conto demo e un assistente. La nostra missione è rendere l’educazione finanziaria semplice e alla portata di tutti.",
              "Împreună e întotdeauna mai frumos. Plenaria este locul unde se decide împreună și se investește cu adevărat: grupul alege cu o metodă (teză, estimări, vot), fiecare își confirmă propriul ordin, iar brokerul partener îl execută, în contul fiecăruia. Poți investi și singur, în acțiuni și ETF-uri, iar dacă pornești de la zero ajungi acolo cu o lecție scurtă pe zi, un cont demo și un asistent. Misiunea noastră este să facem educația financiară simplă și accesibilă tuturor.",
            )}
          </p>
          <p class=${styles.nameNote}>
            ${t(
              "The name comes from the plenary session, when the assembly sits in full and votes.",
              "Il nome viene dalla seduta plenaria, quando l'assemblea si riunisce al completo e vota.",
              "Numele vine de la ședința în plen, când adunarea se reunește în totalitate și votează.",
            )}
          </p>
          ${Flex.render({
            className: styles.cta,
            wrap: "wrap",
            gap: "sm",
            children: html`${Button.render({
              color: "primary",
              href: "#lista",
              children: t(
                "Join the waiting list",
                "Iscriviti alla lista d'attesa",
                "Înscrie-te pe lista de așteptare",
              ),
            })}
            ${Button.render({
              variant: "outline",
              className: "on-navy",
              href: "#gruppi",
              children: t("How it works", "Come funziona", "Cum funcționează"),
            })}`,
          })}
        </div>
        ${Hemicycle.render({ lang, revealed, isClosed, onReplay })}`,
    })
  },

  renderBlock({ id, label, content, after }) {
    return html`<section class=${styles.block} id=${id}>
      ${Wrap.render({
        className: styles.blockGrid,
        children: html`<p class="eyebrow ${styles.label}">${label}</p>
          <div class=${styles.content}>${content}</div>`,
      })}
      ${after ? Wrap.render({ children: after }) : ""}
    </section>`
  },

  // Each step fills one more seat. Steps marked `isVote` are highlighted: the
  // vote, or where learning happens.
  renderSteps(steps) {
    return html`<ol class=${styles.steps}>
      ${steps.map(([title, text, isVote], i) => {
        const taken = i + ONE_SEAT

        return html`<li class=${isVote ? styles.vote : ""}>
          ${Seats.renderRow({
            total: steps.length,
            taken,
            label: `${taken} / ${steps.length}`,
          })}
          <h3>${title}</h3>
          <p>${text}</p>
        </li>`
      })}
    </ol>`
  },

  /** A tinted card that stresses a point under the steps. */
  renderNote(text) {
    return Card.render({
      element: "div",
      variant: "sunk",
      className: styles.ownership,
      bodyPadding: "md",
      children: text,
    })
  },

  renderProblem({ lang }) {
    const t = tr(lang)
    const stats = [
      [
        SHARES.deposits,
        "~70%",
        t(
          "of the €10 trillion of European household savings sits in bank deposits",
          "dei 10.000 miliardi di euro di risparmi delle famiglie europee è fermo in depositi bancari",
          "din cele 10.000 de miliarde de euro economisite de familiile europene stau în depozite bancare",
        ),
      ],
      [
        SHARES.literacy,
        "18%",
        t(
          "of European citizens have a high level of financial literacy",
          "dei cittadini europei ha un livello alto di alfabetizzazione finanziaria",
          "dintre cetățenii europeni au un nivel ridicat de educație financiară",
        ),
      ],
      [
        SHARES.poorerHalf,
        t("7.2%", "7,2%", "7,2%"),
        t(
          "of wealth goes to the less wealthy half of Italian households: almost only a home and a current account",
          "della ricchezza va alla metà meno ricca delle famiglie italiane: quasi solo casa e conto corrente",
          "din avere revine jumătății mai puțin bogate a familiilor italiene: aproape doar casa și contul curent",
        ),
      ],
    ]

    return this.renderBlock({
      id: "perche",
      label: t("The problem", "Il problema", "Problema"),
      content: html`<h2>
          ${t(
            "Most people do not invest, and do not know where to start.",
            "La maggioranza non investe, e non sa da dove cominciare.",
            "Majoritatea oamenilor nu investesc și nu știu de unde să înceapă.",
          )}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "People who have never invested are afraid of making mistakes and have no one they trust to ask. Today you either learn without doing, with apps, courses and videos that stop before the order, or you do it alone, with no one to compare notes with.",
            "Chi non ha mai investito ha paura di sbagliare e non ha nessuno di fidato a cui chiedere. Oggi o si impara senza fare, con app, corsi e video che si fermano prima dell’ordine, o si fa da soli, senza nessuno con cui confrontarsi.",
            "Cine n-a investit niciodată se teme să nu greșească și nu are pe nimeni de încredere pe care să întrebe. Astăzi, fie înveți fără să faci, cu aplicații, cursuri și videoclipuri care se opresc înainte de ordin, fie faci totul singur, fără nimeni cu care să te sfătuiești.",
          )}
        </p>
        <div class=${styles.stats}>
          ${stats.map(
            ([percent, num, text]) =>
              html`<div class=${styles.stat}>
                ${Seats.renderShare(percent)}
                <span class=${styles.statNum}>${num}</span
                ><span class=${styles.statTxt}>${text}</span>
              </div>`,
          )}
        </div>
        <p class=${styles.source}>
          ${t(
            "Sources: European Commission, March 2025; Eurobarometer 2023; Bank of Italy, June 2026.",
            "Fonti: Commissione europea, marzo 2025; Eurobarometro 2023; Banca d'Italia, giugno 2026.",
            "Surse: Comisia Europeană, martie 2025; Eurobarometru 2023; Banca Italiei, iunie 2026.",
          )}
        </p>
        <p class=${styles.third}>
          ${t(
            "At Plenaria you decide together and invest for real: the group reasons with a method, each member confirms their own order and the partner broker executes it. And if you are starting from zero there is a free path to get there: one lesson a day and a demo portfolio.",
            "In Plenaria si decide insieme e si investe davvero: il gruppo ragiona con un metodo, ognuno conferma il proprio ordine e lo esegue il broker partner. E se cominci da zero c’è un percorso gratuito per arrivarci: una lezione al giorno e un portafoglio di prova.",
            "În Plenaria se decide împreună și se investește cu adevărat: grupul judecă după o metodă, fiecare își confirmă propriul ordin, iar brokerul partener îl execută. Iar dacă pornești de la zero, există un parcurs gratuit ca să ajungi acolo: o lecție pe zi și un portofoliu de probă.",
          )}
        </p>`,
    })
  },

  renderGroups({ lang }) {
    const t = tr(lang)
    const steps = [
      [
        t("Thesis", "Tesi", "Teza"),
        t(
          "A member proposes a trade and explains it in writing: what, why and with which risks.",
          "Un membro propone un'operazione e la motiva per iscritto: cosa, perché e con quali rischi.",
          "Un membru propune o tranzacție și o argumentează în scris: ce, de ce și cu ce riscuri.",
        ),
      ],
      [
        t("Estimates", "Stime", "Estimări"),
        t(
          "Before seeing anyone else’s, each member records their own forecast, for example the expected price in 12 months.",
          "Prima di vedere le stime degli altri, ognuno registra la propria previsione, per esempio il prezzo atteso a 12 mesi.",
          "Înainte să vadă estimările celorlalți, fiecare își înregistrează propria prognoză, de exemplu prețul așteptat peste 12 luni.",
        ),
      ],
      [
        t("Vote", "Voto", "Votul"),
        t(
          "The group discusses for 24–72 hours, with members taking turns as devil’s advocate. Then it votes: the result is shown when voting closes.",
          "Il gruppo discute per 24–72 ore, con un membro a turno nel ruolo di avvocato del diavolo. Poi vota: il risultato si vede alla chiusura.",
          "Grupul discută timp de 24–72 de ore, cu câte un membru, prin rotație, în rolul de avocat al diavolului. Apoi votează: rezultatul se vede la închiderea votului.",
        ),
        true,
      ],
      [
        t("Confirmation", "Conferma", "Confirmarea"),
        t(
          "If the proposal passes, each member decides whether to confirm it with one tap, and for how much.",
          "Se la proposta passa, ogni membro decide se confermarla con un tocco e per quale importo.",
          "Dacă propunerea trece, fiecare membru decide dacă o confirmă, cu o singură atingere, și pentru ce sumă.",
        ),
      ],
      [
        t("Execution", "Esecuzione", "Execuția"),
        t(
          "Confirmed orders go out together: the authorised partner broker executes them, at the same price for everyone, in each member’s own account.",
          "Gli ordini confermati partono insieme: li esegue il broker partner autorizzato, allo stesso prezzo per tutti, sul conto di ciascuno.",
          "Ordinele confirmate pleacă împreună: le execută brokerul partener autorizat, la același preț pentru toți, în contul fiecăruia.",
        ),
      ],
    ]

    return this.renderBlock({
      id: "gruppi",
      label: t("In a group", "In gruppo", "În grup"),
      content: html`<h2>
          ${t(
            "The group decides, each member invests for themselves.",
            "Il gruppo decide, ognuno investe per sé.",
            "Grupul decide, fiecare investește pentru sine.",
          )}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "Groups of 3 to 50 people, with shared rules. Every trade goes through the same five steps, and the method keeps judgements independent: the wisdom of the crowd only works that way.",
            "Gruppi da 3 a 50 persone, con regole condivise. Ogni operazione segue gli stessi cinque passaggi, e il metodo tiene indipendenti i giudizi: la saggezza della folla funziona solo così.",
            "Grupuri de la 3 la 50 de persoane, cu reguli comune. Fiecare tranzacție trece prin aceiași cinci pași, iar metoda păstrează judecățile independente: înțelepciunea mulțimii funcționează doar așa.",
          )}
        </p>`,
      after: html`${this.renderSteps(steps)}
      ${this.renderNote(
        t(
          "No pooled account: everyone invests from their own account and can leave whenever they want, under the group’s rules. Learners can do all of this first in a trial group.",
          "Nessun conto comune: ognuno investe dal proprio conto e può uscire quando vuole, secondo le regole del gruppo. Chi impara può fare tutto questo prima in un gruppo di prova.",
          "Niciun cont comun: fiecare investește din propriul cont și poate ieși când vrea, după regulile grupului. Cine învață poate face toate acestea mai întâi într-un grup de probă.",
        ),
      )}`,
    })
  },

  renderPath({ lang }) {
    const t = tr(lang)
    const steps = [
      [
        t("Register", "Registrati", "Înregistrează-te"),
        t(
          "A few details and you have a demo account. Pick your door: “starting from zero” or “I already invest”.",
          "Pochi dati e hai un conto demo. Scegli la porta: «comincio da zero» oppure «so già investire».",
          "Câteva date și ai un cont demo. Alegi ușa: „încep de la zero” sau „știu deja să investesc”.",
        ),
      ],
      [
        t("Learn", "Impara", "Învață"),
        t(
          "One short lesson a day, free forever, written with a behavioural-finance academic: questions, choices and everyday examples.",
          "Una lezione breve al giorno, gratis per sempre, scritta con un docente di finanza comportamentale: domande, scelte ed esempi presi dalla vita di tutti i giorni.",
          "O lecție scurtă pe zi, gratuită pentru totdeauna, scrisă împreună cu un profesor de finanțe comportamentale: întrebări, alegeri și exemple din viața de zi cu zi.",
        ),
        true,
      ],
      [
        t("Practise", "Prova", "Exersează"),
        t(
          "A demo portfolio with real prices and play money, on your own or in a trial group. Same interface as the real account.",
          "Un portafoglio di prova con prezzi reali e denaro finto, da solo o in un gruppo di prova. Stessa interfaccia del conto vero.",
          "Un portofoliu de probă cu prețuri reale și bani de joacă, singur sau într-un grup de probă. Aceeași interfață ca a contului real.",
        ),
        true,
      ],
      [
        t("Open the account", "Apri il conto", "Deschide contul"),
        t(
          "When you are ready, open an account in your name with the authorised partner broker. Switching is one tap.",
          "Quando sei pronto, apri il conto a tuo nome presso il broker partner autorizzato. Il passaggio è un tocco.",
          "Când ești pregătit, deschizi contul pe numele tău la brokerul partener autorizat. Trecerea se face cu o atingere.",
        ),
      ],
      [
        t("Invest", "Investi", "Investește"),
        t(
          "Stocks and ETFs, on your own or in a group: thesis, estimates, vote, each member’s confirmation. The day’s lesson follows what you are doing.",
          "Azioni ed ETF, da solo o in gruppo: tesi, stime, voto, conferma di ciascuno. La lezione del giorno segue quello che stai facendo.",
          "Acțiuni și ETF-uri, singur sau în grup: teză, estimări, vot, confirmarea fiecăruia. Lecția zilei urmează ceea ce faci.",
        ),
      ],
    ]

    return this.renderBlock({
      id: "come-funziona",
      label: t("The path", "Il percorso", "Parcursul"),
      content: html`<h2>
          ${t(
            "Starting from zero? You register, learn, invest.",
            "Cominci da zero? Ti registri, impari, investi.",
            "Pornești de la zero? Te înregistrezi, înveți, investești.",
          )}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "One app, from the first concept to the first order. Teaching continues inside the trades, first simulated and then real.",
            "Una sola app, dal primo concetto al primo ordine. L'insegnamento continua dentro le operazioni, prima simulate e poi reali.",
            "O singură aplicație, de la primul concept la primul ordin. Învățarea continuă în timpul tranzacțiilor, mai întâi simulate, apoi reale.",
          )}
        </p>`,
      after: html`${this.renderSteps(steps)}
      ${this.renderNote(
        t(
          "The securities always stay yours, in your own account. The assistant explains, drafts and summarises; it never tells you what to buy.",
          "I titoli restano sempre tuoi, sul tuo conto. L'assistente spiega, compila e riassume; non ti dice mai cosa comprare.",
          "Titlurile rămân mereu ale tale, în contul tău. Asistentul explică, completează și rezumă; nu îți spune niciodată ce să cumperi.",
        ),
      )}`,
    })
  },

  renderOffer({ lang }) {
    const t = tr(lang)
    const soon = t("After launch", "Dopo il lancio", "După lansare")
    const items = [
      {
        isFirst: true,
        title: t(
          "Invest, in a group or on your own",
          "Investire, in gruppo o da solo",
          "Investește, în grup sau singur",
        ),
        text: t(
          "In a group with a thesis, estimates, a vote and each member’s confirmation, or on your own, whenever you want: from the same account you buy and sell stocks and ETFs. Same fee, worthwhile from the first order. If you like, write a thesis for your own trades too: the journal checks it against the outcome.",
          "In gruppo con tesi, stime, voto e conferma di ciascuno, oppure per conto tuo, quando vuoi: dallo stesso conto compri e vendi azioni ed ETF. Stessa tariffa, conveniente dal primo ordine. Se vuoi, scrivi la tesi anche per le tue operazioni: il diario la confronta con il risultato.",
          "În grup, cu teză, estimări, vot și confirmarea fiecăruia, sau pe cont propriu, când vrei: din același cont cumperi și vinzi acțiuni și ETF-uri. Același comision, avantajos de la primul ordin. Dacă vrei, scrie teza și pentru tranzacțiile tale: jurnalul o compară cu rezultatul.",
        ),
      },
      {
        title: t(
          "Learn, if you are starting from zero",
          "Imparare, se cominci da zero",
          "Învață, dacă pornești de la zero",
        ),
        text: t(
          "After registering you have a demo account: one lesson a day, a demo portfolio with real prices and play money, and an assistant that answers questions and explains every step. Simulated first, then real.",
          "Dopo la registrazione hai un conto demo: una lezione al giorno, un portafoglio di prova con prezzi reali e denaro finto, e un assistente che risponde alle domande e spiega ogni passaggio. Prima simulato, poi reale.",
          "După înregistrare ai un cont demo: o lecție pe zi, un portofoliu de probă cu prețuri reale și bani de joacă și un asistent care răspunde la întrebări și explică fiecare pas. Mai întâi simulat, apoi real.",
        ),
      },
      {
        soon,
        title: "Plenaria Private Equity",
        text: t(
          "The same group logic for investing beyond the stock market: residential and commercial property, and company shares. The group assesses and votes, each member invests their own share. Being defined.",
          "La stessa logica di gruppo per investire fuori dalla borsa: immobili residenziali e commerciali e quote di società. Il gruppo valuta e vota, ognuno investe la propria quota. In fase di definizione.",
          "Aceeași logică de grup pentru a investi în afara bursei: imobile rezidențiale și comerciale și părți sociale în companii. Grupul evaluează și votează, fiecare își investește propria parte. În curs de definire.",
        ),
      },
      {
        soon,
        title: "Plenaria Advisory",
        text: t(
          "Portfolio advice powered by artificial intelligence: a structured portfolio tailored to you, alongside the decisions you take as a group and on your own. Being defined.",
          "Consulenza di portafoglio basata sull'intelligenza artificiale: un portafoglio strutturato su misura per te, accanto alle decisioni prese in gruppo e da solo. In fase di definizione.",
          "Consultanță de portofoliu bazată pe inteligența artificială: un portofoliu structurat pe măsura ta, alături de deciziile luate în grup și pe cont propriu. În curs de definire.",
        ),
      },
    ]

    return this.renderBlock({
      id: "cosa-puoi-fare",
      label: t("What you can do", "Cosa puoi fare", "Ce poți face"),
      content: html`<h2>
          ${t(
            "Stocks and ETFs, in a group or on your own, always in your own account. And if you are starting from zero, first you learn.",
            "Azioni ed ETF, in gruppo o da solo, sempre sul tuo conto. E se cominci da zero, prima impari.",
            "Acțiuni și ETF-uri, în grup sau singur, mereu în contul tău. Iar dacă pornești de la zero, mai întâi înveți.",
          )}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "When you invest, one account opened in your name with an authorised partner broker, which executes the orders: Plenaria organises the decisions and teaches you; the securities and the money stay yours. Lessons are free and stay free.",
            "Quando investi, un solo conto aperto a tuo nome presso un broker partner autorizzato, che esegue gli ordini: Plenaria organizza le decisioni e ti insegna; i titoli e il denaro restano tuoi. Le lezioni sono gratis e lo restano.",
            "Când investești, ai un singur cont deschis pe numele tău la un broker partener autorizat, care execută ordinele: Plenaria organizează deciziile și te învață; titlurile și banii rămân ai tăi. Lecțiile sunt gratuite și rămân gratuite.",
          )}
        </p>
        ${Grid.render({
          className: styles.offer,
          columns: columns("18rem"),
          gap: "lg",
          children: items.map(
            (item) =>
              html`<div
                class=${
                  item.isFirst
                    ? `${styles.offerItem} ${styles.first}`
                    : styles.offerItem
                }
              >
                ${
                  item.soon
                    ? Badge.render({
                        color: "primary",
                        variant: "outline",
                        size: "sm",
                        shape: "pill",
                        className: styles.soon,
                        children: item.soon,
                      })
                    : ""
                }
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>`,
          ),
        })}`,
    })
  },

  /** How many seats of the example group each case takes. */
  renderTally(cases) {
    return html`<ul class=${styles.tally}>
      ${cases.map(
        ([taken, text]) =>
          html`<li>
            ${Seats.renderRow({ total: GROUP, taken })}<span>${text}</span>
          </li>`,
      )}
    </ul>`
  },

  renderRules({ lang }) {
    const t = tr(lang)
    const rules = [
      [
        t("No pooled account", "Nessun conto comune", "Niciun cont comun"),
        t(
          "Everyone invests from their own account. Nobody manages anyone else’s money.",
          "Ognuno investe dal proprio conto. Nessuno gestisce il denaro degli altri.",
          "Fiecare investește din propriul cont. Nimeni nu administrează banii altcuiva.",
        ),
      ],
      [
        t(
          "You confirm every order",
          "Ogni ordine lo confermi tu",
          "Fiecare ordin îl confirmi tu",
        ),
        t(
          "The group’s vote is not enough: nothing goes out without your confirmation.",
          "Il voto del gruppo non basta: senza la tua conferma non parte nulla.",
          "Votul grupului nu ajunge: fără confirmarea ta nu pleacă nimic.",
        ),
      ],
      [
        t(
          "Quorum and majority",
          "Quorum e maggioranza",
          "Cvorum și majoritate",
        ),
        t(
          "The group chooses them (simple majority, 75% or unanimity), along with a monthly cap on proposals and exit rules.",
          "Li sceglie il gruppo (maggioranza semplice, al 75% o unanimità), insieme al limite mensile di proposte e alle regole di uscita.",
          "Le alege grupul (majoritate simplă, de 75% sau unanimitate), împreună cu limita lunară de propuneri și regulile de ieșire.",
        ),
        [
          [
            SIMPLE_MAJORITY,
            t("Simple majority", "Maggioranza semplice", "Majoritate simplă"),
          ],
          [THREE_QUARTERS, "75%"],
          [GROUP, t("Unanimity", "Unanimità", "Unanimitate")],
        ],
      ],
      [
        t(
          "Liquid instruments, no leverage",
          "Strumenti liquidi, niente leva",
          "Instrumente lichide, fără efect de levier",
        ),
        t(
          "Large-cap shares and UCITS ETFs, in a group and on your own; bonds where the partner broker offers them. No derivatives, leverage or crypto, no payment for order flow, no nudges to trade more than needed.",
          "Azioni a grande capitalizzazione ed ETF UCITS, in gruppo e da soli; obbligazioni dove il broker partner le offre. Niente derivati, leva o cripto, nessun pagamento per il flusso degli ordini, nessuna spinta a operare più del necessario.",
          "Acțiuni cu capitalizare mare și ETF-uri UCITS, în grup și pe cont propriu; obligațiuni acolo unde brokerul partener le oferă. Fără derivate, levier sau cripto, fără plată pentru fluxul de ordine, fără impulsuri de a tranzacționa mai mult decât e nevoie.",
        ),
      ],
      [
        t(
          "A regulated partner broker",
          "Broker partner regolamentato",
          "Broker partener reglementat",
        ),
        t(
          "Orders will go through an authorised firm with an EU passport.",
          "Gli ordini passeranno da un intermediario autorizzato, con passaporto europeo.",
          "Ordinele vor trece printr-un intermediar autorizat, cu pașaport european.",
        ),
      ],
      [
        t(
          "The assistant does not advise",
          "L'assistente non consiglia",
          "Asistentul nu dă sfaturi",
        ),
        t(
          "It explains the lessons, drafts the orders you have decided and summarises group discussions. It never tells you what to buy, how much or when: the decisions stay yours.",
          "Spiega le lezioni, compila gli ordini che hai deciso e riassume le discussioni del gruppo. Non ti dice mai cosa comprare, quanto o quando: le decisioni restano tue.",
          "Explică lecțiile, completează ordinele pe care le-ai decis și rezumă discuțiile grupului. Nu îți spune niciodată ce să cumperi, cât sau când: deciziile rămân ale tale.",
        ),
      ],
    ]

    return this.renderBlock({
      id: "regole",
      label: t("Rules", "Regole", "Reguli"),
      content: html`<h2>
          ${t(
            "Clear rules, set by the group.",
            "Regole chiare, decise dal gruppo.",
            "Reguli clare, stabilite de grup.",
          )}
        </h2>
        ${Grid.render({
          className: styles.rules,
          columns: columns("18rem"),
          gap: "none",
          children: rules.map(
            ([title, text, tally]) =>
              html`<div class=${styles.rule}>
                <h3>${title}</h3>
                <p>${text}</p>
                ${tally ? this.renderTally(tally) : ""}
              </div>`,
          ),
        })}`,
    })
  },

  renderEurope({ lang }) {
    const t = tr(lang)
    const phases = [
      [
        t("Spring 2028", "Primavera 2028", "Primăvara 2028"),
        t(
          "Registration, lessons and demo portfolio open to everyone",
          "Registrazione, lezioni e portafoglio di prova aperti a tutti",
          "Înregistrarea, lecțiile și portofoliul de probă, deschise tuturor",
        ),
        true,
      ],
      [
        t("Autumn 2028", "Autunno 2028", "Toamna 2028"),
        t(
          "Investing opens: Italy in Italian, then the other EU countries in English",
          "Si investe: Italia in italiano, poi gli altri paesi dell'UE in inglese",
          "Se investește: Italia în italiană, apoi celelalte țări din UE în engleză",
        ),
      ],
      [
        t("Later", "Più avanti", "Mai târziu"),
        t(
          "Spain, France and Germany, with local language and support; Plenaria Private Equity and Plenaria Advisory, being defined",
          "Spagna, Francia e Germania, con lingua e assistenza locali; Plenaria Private Equity e Plenaria Advisory, in fase di definizione",
          "Spania, Franța și Germania, cu limbă și asistență locale; Plenaria Private Equity și Plenaria Advisory, în curs de definire",
        ),
      ],
    ]

    return this.renderBlock({
      id: "europa",
      label: t("Europe", "Europa", "Europa"),
      content: html`<h2>
          ${t(
            "European from day one.",
            "Europea dal primo giorno.",
            "Europeană din prima zi.",
          )}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "We start in Italy; in English for people living in the other EU countries; then one country at a time, with lessons in the local language. In every country you learn first, then invest. A group can bring together friends living in different countries: each one invests from their own account.",
            "Si parte dall'Italia; in inglese per chi vive negli altri paesi dell'UE; poi un paese alla volta, con lezioni nella lingua locale. In ogni paese prima si impara, poi si investe. Un gruppo può riunire amici che vivono in paesi diversi: ognuno investe dal proprio conto.",
            "Pornim din Italia; în engleză pentru cei care locuiesc în celelalte țări din UE; apoi câte o țară pe rând, cu lecții în limba locală. În fiecare țară, mai întâi se învață, apoi se investește. Un grup poate reuni prieteni care locuiesc în țări diferite: fiecare investește din propriul cont.",
          )}
        </p>
        ${Grid.render({
          className: styles.launch,
          columns: columns("12rem"),
          gap: "xl",
          children: phases.map(
            ([when, where, isFirst]) =>
              html`<div
                class=${
                  isFirst
                    ? `${styles.launchItem} ${styles.first}`
                    : styles.launchItem
                }
              >
                <span class=${styles.when}>${when}</span>
                <span class=${styles.where}>${where}</span>
              </div>`,
          ),
        })}`,
    })
  },

  renderAbout({ lang }) {
    const t = tr(lang)
    const people = [
      {
        name: "Gualtiero Alberto Grimaldi",
        photo: "/img/team/gualtiero.jpg",
        email: "gualtiero@plenaria.eu",
        role: t("Founder and CEO", "Fondatore e CEO", "Fondator și CEO"),
        bio: t(
          "Five years in the financial sector, covering investments, markets and regulation. MSc in Finance from the University of Turin. Writes the lessons with the academic.",
          "Cinque anni nel settore finanziario, tra investimenti, mercati e regolamentazione. Laurea magistrale in Finanza all'Università di Torino. Scrive le lezioni con il docente.",
          "Cinci ani în sectorul financiar, între investiții, piețe și reglementare. Master în Finanțe la Universitatea din Torino. Scrie lecțiile împreună cu profesorul.",
        ),
      },
      {
        name: "Gina Alexandra Mocanu",
        photo: "/img/team/gina.jpg",
        email: "gina@plenaria.eu",
        role: t(
          "Co-founder · Head of Community & International Growth",
          "Co-fondatrice · Head of Community & International Growth",
          "Co-fondatoare · Head of Community & International Growth",
        ),
        bio: t(
          "Nine years across customer support, sales, team leadership and back-office operations at international companies such as Digi, Huawei, AUTO1 and Goodyear. Master's in Social Work Counseling from the University of Bucharest. Speaks Romanian, English and Spanish.",
          "Nove anni tra assistenza clienti, vendite, guida di un team e back office in aziende internazionali come Digi, Huawei, AUTO1 e Goodyear. Laurea magistrale in Social Work Counseling all'Università di Bucarest. Parla rumeno, inglese e spagnolo.",
          "Nouă ani în asistență pentru clienți, vânzări, coordonarea unei echipe și back office în companii internaționale precum Digi, Huawei, AUTO1 și Goodyear. Master în Consiliere în Asistență Socială la Universitatea din București. Vorbește română, engleză și spaniolă.",
        ),
      },
      {
        name: "Matteo Antony Mistretta",
        photo: "/img/team/matteo.jpg",
        email: "matteo@plenaria.eu",
        role: t(
          "Co-founder and CTO",
          "Co-fondatore e CTO",
          "Co-fondator și CTO",
        ),
        bio: t(
          "A software architect for more than 19 years, across large companies such as Tetra Pak and BAT, where he led frontend teams, and startups, which he has mentored since 2017 at the European Innovation Academy. He wrote Inglorious Web, the open-source framework Plenaria's app is built on. MSc in Computer Engineering from Roma Tre University.",
          "Software architect da oltre 19 anni, tra grandi aziende come Tetra Pak e BAT, dove ha guidato team frontend, e startup, che segue dal 2017 come mentore alla European Innovation Academy. Ha scritto Inglorious Web, il framework open source su cui è costruita l'app di Plenaria. Laurea magistrale in Ingegneria informatica all'Università Roma Tre.",
          "Arhitect software de peste 19 ani, între companii mari precum Tetra Pak și BAT, unde a condus echipe frontend, și startup-uri, pe care le îndrumă ca mentor din 2017 la European Innovation Academy. A scris Inglorious Web, framework-ul open source pe care este construită aplicația Plenaria. Master în Ingineria Calculatoarelor la Universitatea Roma Tre.",
        ),
      },
    ]
    const seeking = [
      [
        t(
          "A behavioural-finance academic",
          "Un docente di finanza comportamentale",
          "Un profesor de finanțe comportamentale",
        ),
        t(
          "To write and sign the lessons with the founder.",
          "Per scrivere e firmare le lezioni con il fondatore.",
          "Care să scrie și să semneze lecțiile împreună cu fondatorul.",
        ),
      ],
      [
        t("A partner broker", "Un broker partner", "Un broker partener"),
        t(
          "Regulated, with APIs and an EU passport.",
          "Regolamentato, con API e passaporto europeo.",
          "Reglementat, cu API și pașaport european.",
        ),
      ],
      [
        t(
          "200 people for the pilot",
          "200 persone per il pilota",
          "200 de persoane pentru pilot",
        ),
        t(
          "To try the group method and the lessons before opening.",
          "Per provare il metodo di gruppo e le lezioni prima dell'apertura.",
          "Care să încerce metoda de grup și lecțiile înainte de deschidere.",
        ),
      ],
      [
        t("Investors", "Investitori", "Investitori"),
        t(
          "For Phase 0 and the pre-seed round.",
          "Per la Fase 0 e il round pre-seed.",
          "Pentru Faza 0 și runda pre-seed.",
        ),
      ],
    ]

    return this.renderBlock({
      id: "chi-siamo",
      label: t("About", "Chi siamo", "Despre noi"),
      content: html`<h2>
          ${t(
            "A project born in Turin.",
            "Un progetto nato a Torino.",
            "Un proiect născut la Torino.",
          )}
        </h2>
        ${Flex.render({
          className: styles.team,
          direction: "column",
          gap: "xl",
          children: html`${people.map(
              (person) =>
                html`<div class=${styles.person}>
                  <img
                    class=${styles.portrait}
                    src=${person.photo}
                    width="480"
                    height="600"
                    alt=${person.name}
                  />
                  <div class=${styles.personText}>
                    <h3>${person.name}</h3>
                    <span class=${styles.role}>${person.role}</span>
                    <p>${person.bio}</p>
                    ${mailLink(person.email, styles.personMail)}
                  </div>
                </div>`,
            )}
            <div>
              <p class=${styles.seekTitle}>
                ${t("We are looking for", "Cerchiamo", "Căutăm")}
              </p>
              <ul class=${styles.seek}>
                ${seeking.map(
                  ([what, why]) =>
                    html`<li><strong>${what}</strong>${why}</li>`,
                )}
              </ul>
            </div>`,
        })}`,
    })
  },

  renderWaitlist({ lang, waitlist, onWaitlistChange }) {
    const t = tr(lang)

    return this.renderBlock({
      id: "lista",
      label: t("Waiting list", "Lista d'attesa", "Lista de așteptare"),
      content: html`<h2>
          ${t(
            "Be among the first.",
            "Entra tra i primi.",
            "Fii printre primii.",
          )}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "Plenaria is not live yet. Leave us your email: we will let you know when registration, lessons and the demo portfolio open, and the first to sign up join the pilot.",
            "Plenaria non è ancora attiva. Lasciaci la tua email: ti avvisiamo quando aprono registrazione, lezioni e portafoglio di prova, e i primi iscritti entrano nel pilota.",
            "Plenaria nu este încă activă. Lasă-ne adresa de e-mail: te anunțăm când se deschid înregistrarea, lecțiile și portofoliul de probă, iar primii înscriși intră în pilot.",
          )}
        </p>
        ${WaitlistForm.render({
          lang,
          source: "sito",
          values: waitlist,
          onChange: onWaitlistChange,
        })}
        ${Card.render({
          element: "div",
          variant: "sunk",
          className: styles.partecipa,
          children: Flex.render({
            direction: "column",
            align: "start",
            gap: "sm",
            children: html`<p>
                <b
                  >${t(
                    "Got five minutes?",
                    "Hai cinque minuti?",
                    "Ai cinci minute?",
                  )}</b
                >
                ${t(
                  "Answer twelve questions about how you invest and what you expect from a group: they help us build Plenaria. No amounts, no wealth; answers are anonymous.",
                  "Rispondi a dodici domande su come investi e su cosa ti aspetti da un gruppo: ci aiutano a costruire Plenaria. Nessun importo, nessun patrimonio; risposte anonime.",
                  "Răspunde la douăsprezece întrebări despre cum investești și ce aștepți de la un grup: ne ajută să construim Plenaria. Fără sume, fără averi; răspunsurile sunt anonime.",
                )}
              </p>
              ${Button.render({
                color: "primary",
                href: ROUTES.interview[lang],
                children: t(
                  "Answer the interview",
                  "Rispondi all'intervista",
                  "Răspunde la interviu",
                ),
              })}`,
          }),
        })}`,
    })
  },

  renderContact({ lang, isCopied, onCopy }) {
    const t = tr(lang)

    return this.renderBlock({
      id: "contatti",
      label: t("Contact", "Contatti", "Contact"),
      content: html`<h2>
          ${t("Let’s talk.", "Parliamone.", "Hai să vorbim.")}
        </h2>
        <p class=${styles.intro}>
          ${t(
            "Write to us or call us to learn about the project, receive the presentation, or apply as behavioural-finance academic.",
            "Scrivici o chiamaci per conoscere il progetto, ricevere la presentazione o candidarti come docente di finanza comportamentale.",
            "Scrie-ne sau sună-ne ca să afli mai multe despre proiect, să primești prezentarea sau să candidezi ca profesor de finanțe comportamentale.",
          )}
        </p>
        ${Flex.render({
          className: styles.contact,
          align: "center",
          wrap: "wrap",
          gap: "sm",
          children: html`<span class=${styles.mail} id="mail"
              >${unsafeHTML(encodeEntities(CONTACT_EMAIL))}</span
            >
            ${Flex.render({
              element: "span",
              isInline: true,
              wrap: "wrap",
              gap: "sm",
              children: html`${mailLink(
                CONTACT_EMAIL,
                LINK_BUTTON,
                t("Send an email", "Scrivi una email", "Trimite un e-mail"),
              )}
              ${Button.render({
                variant: "outline",
                size: "sm",
                onClick: onCopy,
                children: isCopied
                  ? t("Copied", "Copiato", "Copiat")
                  : t("Copy address", "Copia indirizzo", "Copiază adresa"),
              })}`,
            })}`,
        })}
        ${Flex.render({
          className: styles.channels,
          direction: "column",
          gap: "sm",
          children: html`${this.renderChannels(
            t(
              "Phone and WhatsApp",
              "Telefono e WhatsApp",
              "Telefon și WhatsApp",
            ),
            html`${Button.render({
              variant: "outline",
              size: "sm",
              href: `tel:${PHONE}`,
              children: html`${PHONE_ICON}${t("Call", "Chiama", "Sună la")}
              ${PHONE_LABEL}`,
            })}
            ${Button.render({
              variant: "outline",
              size: "sm",
              href: WHATSAPP,
              target: "_blank",
              rel: "noopener",
              children: html`${CHAT_ICON}${t(
                "Message us on WhatsApp",
                "Scrivi su WhatsApp",
                "Scrie-ne pe WhatsApp",
              )}`,
            })}`,
          )}
          ${this.renderChannels(
            t("Follow us", "Seguici", "Urmărește-ne"),
            SOCIAL.map(([name, href]) =>
              Button.render({
                variant: "outline",
                size: "sm",
                href,
                target: "_blank",
                rel: "noopener",
                children: `${name} ↗`,
              }),
            ),
          )}`,
        })}`,
    })
  },

  /** A row of contact channels with its label. */
  renderChannels(label, links) {
    return Flex.render({
      align: "center",
      wrap: "wrap",
      gap: "sm",
      children: html`<span class=${styles.lbl}>${label}</span>${links}`,
    })
  },

  renderFooter({ lang }) {
    const t = tr(lang)

    return html`<footer class=${styles.footer}>
      ${Wrap.render({
        children: Flex.render({
          className: styles.foot,
          justify: "between",
          wrap: "wrap",
          gap: "md",
          children: html`<p>
              ${t(
                "© 2026 Plenaria. Early-stage project: the company is being incorporated and the service is not yet live. This site does not offer investment services, advice or training: the lessons described will arrive with the opening. It uses no cookies and measures visits with aggregate statistics; it collects personal data only if you join the waiting list, answer the interview or write to us (",
                "© 2026 Plenaria. Progetto in fase di avvio: la società è in costituzione e il servizio non è ancora attivo. Questo sito non offre servizi di investimento, consulenza né formazione: le lezioni descritte arriveranno con l'apertura. Non usa cookie e misura le visite con statistiche aggregate; raccoglie dati personali solo se ti iscrivi alla lista d'attesa, rispondi all'intervista o ci scrivi (",
                "© 2026 Plenaria. Proiect în fază de pornire: societatea este în curs de constituire, iar serviciul nu este încă activ. Acest site nu oferă servicii de investiții, consultanță sau formare: lecțiile descrise vor veni odată cu deschiderea. Nu folosește cookie-uri și măsoară vizitele cu statistici agregate; colectează date personale doar dacă te înscrii pe lista de așteptare, răspunzi la interviu sau ne scrii (",
              )}<a href=${ROUTES.privacy[lang]}
                >${t(
                  "privacy notice",
                  "informativa privacy",
                  "nota de confidențialitate",
                )}</a
              >${t(
                "). Controller: Gualtiero Alberto Grimaldi.",
                "). Titolare: Gualtiero Alberto Grimaldi.",
                "). Operator: Gualtiero Alberto Grimaldi.",
              )}
            </p>
            <nav class=${styles.footLinks} aria-label="Plenaria">
              ${SOCIAL.map(
                ([name, href]) =>
                  html`<a href=${href} target="_blank" rel="noopener"
                    >${name}</a
                  >`,
              )}<a href=${WHATSAPP} target="_blank" rel="noopener">WhatsApp</a
              ><a href="tel:${PHONE}">${PHONE_LABEL}</a>
              <span class=${styles.credit}
                >${t("Made with", "Fatto con", "Realizat cu")}
                <a
                  href="https://inglorious.dev/ssx/"
                  target="_blank"
                  rel="noopener"
                  >Inglorious SSX</a
                ></span
              >
            </nav>`,
        }),
      })}
    </footer>`
  },
}
