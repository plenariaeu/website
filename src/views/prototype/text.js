// The prototype's copy in Italian, English and Romanian. Prices and amounts the
// visitor changes are formatted by the template; those fixed in the story are
// written here, in each language's own notation.
import { html } from "@inglorious/web"

export const TEXT = {
  it: {
    locale: "it-IT",
    title: "Plenaria · Prototipo",
    description: "Prototipo cliccabile di Plenaria con dati di esempio.",
    demoTag: "Prototipo · dati di esempio",
    stepOf: (n, total) => `Passo ${n} di ${total}`,
    branch: "Ramo facoltativo",
    map: "Mappa",
    mapTitle: "Schermate",
    back: "Indietro",
    navLabel: "Navigazione del prototipo",
    you: "Tu",

    names: {
      registration: "Registrazione (conto demo)",
      door: "Da dove parti",
      lesson: "Lezione del giorno",
      demo: "Portafoglio di prova",
      assistant: "Assistente",
      account: "Conto reale",
      invite: "Invito e regole",
      group: "Il gruppo",
      newProposal: "Nuova proposta (facoltativa)",
      proposal: "La tesi di Sara",
      estimate: "Stima indipendente",
      discussion: "Discussione",
      vote: "Voto",
      result: "Chiusura del voto",
      confirm: "Conferma dell'ordine",
      execution: "Esecuzione",
      diary: "Diario e calibrazione",
      solo: "Ordine personale",
      end: "Fine del giro",
    },

    next: {
      registration: "Crea il conto demo",
      door: "Vai alla prima lezione",
      lesson: "Apri il portafoglio di prova",
      demo: "Chiedi all'assistente",
      assistant: "Apri il conto reale (demo)",
      account: "Ho aperto il conto: vai all'invito",
      invite: "Entra nel gruppo",
      group: "Apri la proposta di Sara",
      newProposal: "Torna al gruppo",
      proposal: "Fai la tua stima",
      estimate: "Vai alla discussione",
      discussion: "Vai al voto",
      vote: "Vai alla chiusura (demo)",
      result: "Decidi il tuo ordine",
      confirm: "Confermo il mio ordine",
      execution: "Apri il diario",
      diary: "Prova un ordine personale",
      solo: "Chiudi il giro",
      end: "Ricomincia",
    },

    registration: {
      eyebrow: "Registrazione",
      title: "Pochi dati e hai un conto demo",
      intro:
        "Per imparare serve un posto tuo: lezioni, portafoglio di prova e assistente stanno dentro l'app. Niente documenti, niente soldi: quelli servono solo quando aprirai il conto reale.",
      name: "Nome",
      namePlaceholder: "Come ti chiami",
      email: "Email",
      emailPlaceholder: "nome@esempio.it",
      country: "Paese",
      countries: [
        "Italia",
        "Spagna",
        "Francia",
        "Germania",
        "Altro paese dell'UE",
      ],
      age: "Ho almeno 18 anni e accetto le condizioni del conto demo.",
      notSent: "Prototipo: i dati non vengono inviati da nessuna parte.",
      guard: html`<b>Conto demo, non conto di investimento.</b> Con il conto
        demo impari e provi con denaro finto. Il conto reale, presso un broker
        partner autorizzato, lo apri solo quando vuoi investire davvero.`,
    },

    door: {
      eyebrow: "Benvenuto",
      title: "Da dove parti?",
      intro:
        "Scegli la porta: cambia solo il percorso delle lezioni. Puoi cambiare idea quando vuoi.",
      doors: {
        zero: {
          name: "Comincio da zero",
          text: "Non ho mai investito. Una lezione al giorno dalle basi: cosa sono azioni ed ETF, rischio e tempo, come si legge un ordine.",
          toast: "Percorso dalle basi: prima lezione pronta",
        },
        expert: {
          name: "So già investire",
          text: "Ho già un conto altrove. Lezioni su errori comportamentali, metodo di gruppo e tesi; portafoglio di prova subito disponibile.",
          toast: "Percorso avanzato: prima lezione pronta",
        },
      },
      insideTitle: "Cosa trovi dentro",
      inside: [
        html`<b>Una lezione al giorno</b>, pochi minuti, gratis per sempre.`,
        html`<b>Portafoglio di prova</b> con prezzi reali e denaro finto.`,
        html`<b>Assistente</b> che spiega e compila, ma non consiglia mai.`,
        html`<b>Conto reale</b> quando sei pronto, da solo o in gruppo.`,
      ],
    },

    lesson: {
      eyebrow: "Lezione di oggi · 3 minuti",
      streak: "La tua serie",
      days: ["L", "M", "M", "G", "V", "S", "D"],
      lessons: {
        zero: {
          title: "Cos'è un ETF?",
          text: "Immagina di comprare con un solo ordine una fetta di circa 1.250 grandi aziende di 23 paesi. Un ETF fa questo: segue un paniere di titoli, costa poco ed è quotato in borsa come un'azione. Il prezzo sale e scende con il paniere, non con una sola azienda.",
        },
        expert: {
          title: "Perché vendiamo nel momento sbagliato",
          text: "Quando il prezzo scende, il cervello sente una perdita circa due volte più forte di un guadagno uguale: è l'avversione alle perdite. Per questo molti vendono ai minimi e ricomprano ai massimi. Una tesi scritta prima di comprare, con il motivo per cui venderesti, è il modo più semplice per non decidere di pancia.",
        },
      },
      question:
        "Se un'azienda del paniere fallisce, cosa succede al tuo ETF mondiale?",
      answers: [
        "Perdo tutto",
        "Perdo una frazione piccola: pesa quanto pesa nel paniere",
        "Non cambia nulla, l'ETF è garantito",
      ],
      right:
        "Esatto: un ETF mondiale pesa ogni azienda per quanto vale nel paniere, quindi una sola azienda conta poco.",
      wrong:
        "Non proprio: in un ETF mondiale ogni azienda pesa per quanto vale nel paniere, quindi una sola azienda conta poco. Nessun ETF è garantito.",
      toast: "Lezione completata: serie di 4 giorni",
      guard: html`<b>Le lezioni seguono quello che fai.</b> La prossima si apre
        quando farai il primo ordine di prova: «cosa succede dopo che hai
        confermato».`,
    },

    demo: {
      eyebrow: "Portafoglio di prova",
      title: "Prova con denaro finto, prezzi veri",
      cash: "Denaro di prova disponibile",
      cashNote:
        "Stessa interfaccia del conto reale: quando passerai al conto vero non dovrai imparare nulla di nuovo.",
      etf: "ETF azionario mondiale (MSCI World)",
      price: "Prezzo di esempio 48,30 € a quota",
      amount: "Quanto vuoi investire (€)",
      units: "Quote",
      value: "Controvalore",
      fee: "Commissione (0,50%, min 0,89 €, max 5 €)",
      buy: "Compra con denaro di prova",
      bought: "Ordine di prova eseguito ✓",
      doneTitle: "Ordine di prova eseguito ✓",
      done: html`Nuova lezione sbloccata:
        <b>cosa succede dopo che hai confermato</b>. L'ordine arriva al broker,
        viene eseguito al prezzo di mercato e le quote compaiono nel
        portafoglio. Domani vedrai il primo movimento: su o giù, è normale.`,
      toast: "Eseguito con denaro di prova: nuova lezione sbloccata",
    },

    assistant: {
      eyebrow: "Assistente",
      title: "Chiedi, e vedi cosa risponde",
      label: "Assistente",
      hello:
        "Ciao! Posso spiegarti le lezioni, compilare un ordine che hai già deciso e riassumere le discussioni del gruppo. Non ti dico mai cosa comprare: quella scelta è tua.",
      questions: [
        {
          question: "Non ho capito la commissione",
          answer: html`La commissione è quello che paghi a Plenaria per ogni
          ordine, di gruppo o personale: lo 0,50% del controvalore, con un
          minimo di 0,89 € e un massimo di 5 €; con l'abbonamento lo 0,30%, con
          un minimo di 0,49 €. Esempio: su 200 € paghi 1 €; su 2.000 € paghi 5
          €, non di più. La vedi sempre prima di confermare, in una riga a
          parte.`,
          note: "Fonte: lezione «Quanto costa un ordine».",
        },
        {
          question: "Compila un ordine da 150 € sull'ETF mondiale",
          answer: html`Ecco l'ordine pronto, lo confermi tu:<br />• ETF
            azionario mondiale (MSCI World)<br />• Importo: 150 € → 3 quote a
            48,30 € = 144,90 €<br />• Commissione: 0,89 €<br />• Resto non
            investito: 4,21 €<br />Controlla e tocca «Conferma» quando vuoi.`,
          note: "Ho compilato quello che hai deciso tu; non ho scelto io il titolo né l'importo.",
        },
        {
          question: "Cosa mi conviene comprare adesso?",
          answer: html`Questo non posso dirtelo: dire cosa comprare, quanto o
          quando è una consulenza in materia di investimenti, e non è il mio
          compito. Posso aiutarti in altro modo: spiegarti come si legge una
          tesi, mostrarti le lezioni su rischio e diversificazione, o
          riassumerti la proposta in corso nel tuo gruppo.`,
          note: "Le decisioni restano tue, da solo o con il gruppo.",
        },
      ],
      guard: html`<b>Perché non consiglia.</b> Dire cosa comprare, quanto o
        quando sarebbe consulenza in materia di investimenti, un servizio
        riservato. L'assistente risponde solo sui contenuti che abbiamo scritto
        e ogni risposta resta registrata.`,
    },

    account: {
      eyebrow: "Quando sei pronto",
      title: "Apri il conto reale",
      intro:
        "Il conto si apre a tuo nome presso il broker partner autorizzato: verifica dell'identità, questionario di appropriatezza, poi un bonifico dal tuo conto corrente. Titoli e denaro restano tuoi.",
      steps: [
        html`<b>Identità:</b> documento e un breve video, come in banca.`,
        html`<b>Questionario:</b> le domande previste dalla legge su conoscenze
          ed esperienza.`,
        html`<b>Bonifico:</b> dal tuo conto corrente, quando vuoi e quanto vuoi.`,
        html`<b>Stessa app:</b> da qui puoi investire da solo o entrare in un
          gruppo.`,
      ],
      guard: html`<b>Nessun conto comune.</b> Anche in gruppo, ognuno investe
        dal proprio conto e conferma ogni ordine. Sara ti ha appena invitato in
        un gruppo: vediamo come funziona.`,
    },

    invite: {
      eyebrow: "Invito",
      title: "Sara ti ha invitato nel gruppo «Amici di Torino»",
      intro:
        "7 membri. Si investe insieme in azioni ed ETF: una proposta con una tesi, stime indipendenti, discussione, voto; poi ognuno conferma il proprio ordine sul proprio conto.",
      rulesTitle: "Regole del gruppo",
      rules: [
        ["5/7", html`<b>Quorum:</b> almeno 5 votanti su 7`],
        ["½+1", html`<b>Maggioranza:</b> metà più uno dei votanti`],
        ["4", html`<b>Proposte:</b> al massimo 4 al mese`],
        ["7g", html`<b>Uscita:</b> libera, con 7 giorni di preavviso`],
      ],
      guard: html`<b>Il conto è tuo.</b> Si apre a tuo nome presso un broker
        partner autorizzato: titoli e denaro restano sul tuo conto, mai in un
        conto comune.`,
    },

    group: {
      eyebrow: "Gruppo · Amici di Torino",
      title: "Una proposta è in corso",
      proposalBy: "Proposta di Sara",
      open: "Stime aperte · 19 h",
      etf: "ETF azionario mondiale (MSCI World)",
      quote:
        "«Diversificazione globale a basso costo per la parte stabile del portafoglio.» Orizzonte 3 anni · importo suggerito 300 € a testa",
      phases: ["Tesi", "Stime", "Voto", "Conferma", "Esecuzione"],
      used: "Proposte usate questo mese",
      usedValue: "2 di 4",
      last: "Ultima decisione",
      lastValue: "Enel · passata 6/7 · luglio",
      devil: "Avvocato del diavolo di turno",
      write: "Scrivi una proposta (facoltativo)",
    },

    newProposal: {
      eyebrow: "Nuova proposta",
      title: "La tesi prima del titolo",
      intro:
        "Il modello separa i fatti dalle opinioni e chiede orizzonte, rischio e conflitti d'interesse: è quello che resta nel diario.",
      instrument: "Strumento",
      instruments: [
        "Enel (azione, Borsa Italiana)",
        "ETF obbligazioni governative euro",
        "ASML (azione, Euronext)",
      ],
      facts: "Fatti (verificabili)",
      factsText:
        "Dividendo 2025 di 0,49 € per azione; piano 2026–2028 con circa 53 miliardi di investimenti, oltre 26 nelle reti e circa 20 nelle rinnovabili.",
      opinion: "Opinione (la mia lettura)",
      opinionText:
        "Il mercato sconta tassi alti ancora a lungo; se scendono, i titoli regolati vengono rivalutati.",
      horizon: "Orizzonte",
      horizons: ["6 mesi", "12 mesi", "3 anni"],
      risk: "Rischio principale",
      riskText: "Interventi normativi sulle tariffe",
      amount: "Importo che proponi, a testa (€)",
      conflicts: "Conflitti d'interesse",
      conflictOptions: ["Nessuno", "Possiedo già il titolo"],
      publish: "Pubblica la proposta",
      note: "Pubblicando si aprono 24 ore di stime indipendenti; la tua tesi è firmata e datata nel diario del gruppo.",
      toast: "Proposta pubblicata: stime indipendenti aperte per 24 ore",
    },

    proposal: {
      eyebrow: "Proposta · passo 1 di 5",
      title: "La tesi di Sara",
      facts: [
        ["Strumento", "ETF MSCI World"],
        ["Prezzo attuale", "48,30 €"],
        ["Orizzonte", "3 anni"],
        ["Importo suggerito", "300 € a testa"],
        ["Conflitti d'interesse", "Nessuno"],
      ],
      factsTitle: "Fatti",
      factsText:
        "Circa 1.250 società di 23 paesi sviluppati; costo annuo 0,20%; negli ultimi 10 anni rendimento medio annuo sopra il 10% in euro, ma con un calo di circa un terzo in poche settimane nel 2020.",
      opinionTitle: "Opinione",
      opinionText:
        "Per la parte stabile del portafoglio preferisco un solo strumento diversificato a scegliere singoli titoli: il rischio principale è un calo prolungato, che accettiamo con un orizzonte di tre anni.",
      signature:
        "Tesi pubblicata il 18 ottobre 2026 alle 21:14 · firmata da Sara · nessun compenso per chi propone",
    },

    estimate: {
      eyebrow: "Stima indipendente · passo 2 di 5",
      title: "Prima la tua stima, poi quelle degli altri",
      hidden:
        "Le stime degli altri 6 membri restano nascoste finché non registri la tua. Così nessuno si adegua a nessuno.",
      question: "Dove vedi il prezzo tra 12 mesi? (oggi 48,30 €)",
      rangeLabel: "Prezzo stimato",
      confidence: "Quanto sei sicuro?",
      levels: { low: "Bassa", medium: "Media", high: "Alta" },
      send: "Registra la mia stima",
      mine: "La tua stima",
      mineValue: (price, level) =>
        `${price} · sicurezza ${level.toLowerCase()}`,
      groupTitle: "Le stime del gruppo (ora visibili)",
      median: "Mediana del gruppo",
      note: "Ogni stima resta nel diario: tra 12 mesi si confronta con il prezzo reale.",
      toast: "Stima registrata nel diario",
    },

    discussion: {
      eyebrow: "Discussione · passo 3 di 5",
      title: "Qualcuno deve dire di no",
      intro:
        "A turno un membro scrive la tesi contraria, anche se è d'accordo. Questa settimana tocca a Luca.",
      messages: [
        {
          name: "Luca · avvocato del diavolo",
          isDevil: true,
          text: "Il MSCI World è per oltre il 70% Stati Uniti e per un quarto nelle prime dieci società, quasi tutte tecnologiche: non è così diversificato come sembra. E compriamo dopo tre anni di rialzi.",
        },
        {
          name: "Sara",
          text: "Vero, ma la concentrazione è quella del mercato: se gli USA scendono, scende tutto il resto. Possiamo affiancare un ETF Europa a gennaio.",
        },
        {
          name: "Elena",
          text: "Per me va bene con 300 €: è la quota che posso lasciare ferma tre anni.",
        },
        {
          name: "Marco",
          text: "Io entro con 500 €, orizzonte lungo. Chiedo solo che il gruppo rivaluti se perde più del 20%.",
        },
      ],
      comment: "Il tuo commento (facoltativo)",
      placeholder: "Scrivi qui...",
      note: "Nella discussione non ci sono raccomandazioni della piattaforma: parlano solo i membri.",
    },

    vote: {
      eyebrow: "Voto · passo 4 di 5",
      title: "Vota. Il conteggio resta chiuso fino a domani alle 18:00",
      hidden:
        "Nessuno vede come stanno andando i voti prima della chiusura: niente effetto gregge. Vale lo stesso per chi ha proposto.",
      yesButton: "Sì, procediamo",
      noButton: "No, non ora",
      mine: "Il tuo voto",
      yes: "Sì",
      no: "No",
      voters: "Votanti finora",
      reserved: "riservato",
      result: "Risultato",
      atClose: "alla chiusura",
      change: "Puoi cambiare voto fino alla chiusura.",
      close: "Vai alla chiusura (demo)",
    },

    result: {
      eyebrow: "Chiusura del voto",
      title: "La proposta passa",
      quorum: "Quorum (5 su 7)",
      quorumReached: "raggiunto · 7 votanti",
      majority: "Maggioranza",
      majorityReached: "raggiunta",
      guard: html`<b>Il gruppo ha deciso, ma nessuno ha ancora investito.</b> Da
        qui in poi ognuno sceglie se confermare e con quale importo. Chi non
        conferma non partecipa, senza conseguenze.`,
    },

    confirm: {
      eyebrow: "Conferma · passo 5 di 5",
      title: "Il tuo ordine, con il tuo importo",
      buy: "Acquisto",
      price: "Prezzo indicativo",
      amount: "Quanto investi (€)",
      amountLabel: "Importo in euro",
      units: "Quote (intere)",
      value: "Controvalore",
      fee: "Commissione 0,50% (min 0,89 €, max 5 €)",
      rest: "Resta sul conto",
      total: "Totale addebitato",
      guard: html`<b>Nessuna esecuzione automatica.</b> Senza il tuo tocco qui
        sotto non parte nulla. La commissione è dichiarata prima e dopo ogni
        ordine; con l'abbonamento scende allo 0,30% (minimo 0,49 €).`,
      button: "Confermo il mio ordine",
      confirmed: "Ordine confermato ✓",
      toast: "Ordine confermato: esecuzione con il gruppo",
      tooLow: "Importo sotto il prezzo di una quota",
    },

    execution: {
      eyebrow: "Esecuzione",
      title: "Un ordine di gruppo, lo stesso prezzo per tutti",
      confirmedBy: "Membri che hanno confermato",
      confirmedValue: "5 di 7",
      aggregate: "Ordine aggregato inviato al broker",
      price: "Prezzo di esecuzione",
      time: "Orario",
      timeValue: "20 ottobre, 09:31",
      yourAccount: "Sul tuo conto",
      units: "Quote accreditate",
      paid: "Prezzo pagato",
      fee: "Commissione (dichiarata)",
      holder: "Intestazione",
      holderValue: "a tuo nome, presso il broker partner",
      note: "Elena e Giulia non hanno confermato: restano nel gruppo e nel diario, senza ordine.",
    },

    diary: {
      eyebrow: "Diario e calibrazione",
      title: "Il diario premia le stime, non la fortuna",
      calibration: "Calibrazione",
      calibrationNote: "su 100 · 10 stime",
      close: "Stime vicine",
      closeNote: "entro il 10% dal prezzo",
      closedTitle: "Le tue stime chiuse",
      entries: [
        {
          date: "lug 2026",
          name: "Enel",
          text: "stima 7,10 € · prezzo a 12 mesi 7,45 €",
          isClose: true,
        },
        {
          date: "mag 2026",
          name: "ETF Europa",
          text: "stima 32,00 € · prezzo 28,10 €",
          isClose: false,
        },
        {
          date: "feb 2026",
          name: "ETF obbligazioni euro",
          text: "stima 101 € · prezzo 100,20 €",
          isClose: true,
        },
      ],
      near: "vicina",
      far: "lontana",
      today: "oggi",
      todayText: (price) => `stima ${price} · si chiude tra 12 mesi`,
      boardTitle: "Classifica del gruppo (calibrazione)",
      board: [
        { name: "1. Andrea", score: 81 },
        { name: "2. Sara", score: 76 },
        { name: "3. Tu", score: 72 },
      ],
      boardNote:
        "Conta quanto le stime si avvicinano al prezzo, non quanto si guadagna: una stima giusta con un esito fortunato non vale di più.",
    },

    solo: {
      eyebrow: "Da solo · stesso conto",
      title: "Un ordine personale, quando vuoi",
      intro:
        "Azioni, ETF e, dove disponibili, obbligazioni. Stessa tariffa del gruppo. La tesi è facoltativa, ma se la scrivi entra nel tuo diario.",
      items: [
        { name: "Enel", kind: "Azione · Borsa Italiana", price: "7,62 €" },
        {
          name: "ETF obbligazioni governative euro",
          kind: "ETF · Xetra",
          price: "100,20 €",
        },
        {
          name: "BTP 15/03/2030",
          short: "BTP 2030",
          kind: "Obbligazione · dove disponibile",
          price: "98,10",
        },
      ],
      amount: "Importo (€)",
      fee: "Commissione 0,50%",
      addThesis: "Aggiungo una tesi al diario",
      thesis: "Tesi (breve)",
      thesisPlaceholder:
        "Perché compro, cosa mi aspetto, cosa mi farebbe cambiare idea",
      button: "Confermo l'ordine personale",
      sent: "Ordine inviato ✓",
      toast: (name) =>
        `Ordine personale su ${name} inviato al broker: stessa tariffa, stesso conto`,
      guard: html`<b>Al lancio, nessuna raccomandazione personalizzata.</b>
        Plenaria non ti dice cosa comprare: ti dà il metodo, il diario e il
        gruppo.`,
    },

    end: {
      eyebrow: "Fine del giro",
      title: "Cosa hai appena fatto",
      rows: [
        [
          "0",
          html`<b>Prima hai imparato.</b> Registrazione, lezione del giorno,
            portafoglio di prova, assistente: poi il conto reale.`,
        ],
        [
          "1",
          html`<b>Tesi.</b> Fatti separati dalle opinioni, firmata e datata.`,
        ],
        ["2", html`<b>Stima indipendente.</b> Prima la tua, poi le altre.`],
        [
          "3",
          html`<b>Discussione.</b> Con l'avvocato del diavolo a rotazione.`,
        ],
        ["4", html`<b>Voto.</b> Conteggio chiuso fino alla fine.`],
        [
          "5",
          html`<b>Conferma ed esecuzione.</b> Ognuno il proprio importo, tutti
            lo stesso prezzo, titoli sul proprio conto.`,
        ],
        [
          "+",
          html`<b>Diario e ordini personali.</b> Dallo stesso conto, alla stessa
            tariffa.`,
        ],
      ],
      missingTitle: "Cosa non c'è ancora",
      missing:
        "Prezzi, titoli e lezioni sono di esempio. Mancano le lezioni complete scritte con il docente di finanza comportamentale, l'assistente collegato ai contenuti, il broker partner, l'apertura vera del conto con verifica dell'identità e l'app: arrivano con il team tecnico e il pre-seed. Le due linee successive al lancio, Plenaria Private Equity e Plenaria Advisory, sono in fase di definizione.",
      ctaTitle: "Vuoi provarlo con il tuo gruppo?",
      cta: (link) =>
        html`Iscriviti alla lista d'attesa: ${link}. Registrazione, lezioni e
        portafoglio di prova aprono prima degli investimenti.`,
      restart: "Ricomincia dalla registrazione",
    },
  },

  en: {
    locale: "en-IE",
    title: "Plenaria · Prototype",
    description: "A clickable prototype of Plenaria, with sample data.",
    demoTag: "Prototype · sample data",
    stepOf: (n, total) => `Step ${n} of ${total}`,
    branch: "Optional branch",
    map: "Map",
    mapTitle: "Screens",
    back: "Back",
    navLabel: "Prototype navigation",
    you: "You",

    names: {
      registration: "Sign-up (demo account)",
      door: "Where you start",
      lesson: "Today's lesson",
      demo: "Practice portfolio",
      assistant: "Assistant",
      account: "Real account",
      invite: "Invitation and rules",
      group: "The group",
      newProposal: "New proposal (optional)",
      proposal: "Sara's thesis",
      estimate: "Independent estimate",
      discussion: "Discussion",
      vote: "Vote",
      result: "Voting closes",
      confirm: "Confirming the order",
      execution: "Execution",
      diary: "Journal and calibration",
      solo: "Personal order",
      end: "End of the tour",
    },

    next: {
      registration: "Create the demo account",
      door: "Go to the first lesson",
      lesson: "Open the practice portfolio",
      demo: "Ask the assistant",
      assistant: "Open the real account (demo)",
      account: "Account open: go to the invitation",
      invite: "Join the group",
      group: "Open Sara's proposal",
      newProposal: "Back to the group",
      proposal: "Make your estimate",
      estimate: "Go to the discussion",
      discussion: "Go to the vote",
      vote: "Skip to the close (demo)",
      result: "Decide your order",
      confirm: "I confirm my order",
      execution: "Open the journal",
      diary: "Try a personal order",
      solo: "Finish the tour",
      end: "Start again",
    },

    registration: {
      eyebrow: "Sign-up",
      title: "A few details and you have a demo account",
      intro:
        "To learn you need a place of your own: lessons, the practice portfolio and the assistant live inside the app. No documents, no money: you only need those when you open the real account.",
      name: "Name",
      namePlaceholder: "What's your name",
      email: "Email",
      emailPlaceholder: "name@example.com",
      country: "Country",
      countries: [
        "Italy",
        "Spain",
        "France",
        "Germany",
        "Romania",
        "Another EU country",
      ],
      age: "I am at least 18 and accept the terms of the demo account.",
      notSent: "Prototype: your details are not sent anywhere.",
      guard: html`<b>A demo account, not an investment account.</b> With the
        demo account you learn and practise with play money. You open the real
        account, with an authorised partner broker, only when you want to invest
        for real.`,
    },

    door: {
      eyebrow: "Welcome",
      title: "Where are you starting from?",
      intro:
        "Pick your door: it only changes the path of the lessons. You can change your mind any time.",
      doors: {
        zero: {
          name: "I'm starting from zero",
          text: "I have never invested. One lesson a day from the basics: what stocks and ETFs are, risk and time, how to read an order.",
          toast: "Path from the basics: first lesson ready",
        },
        expert: {
          name: "I already invest",
          text: "I already have an account elsewhere. Lessons on behavioural mistakes, the group method and theses; the practice portfolio is available straight away.",
          toast: "Advanced path: first lesson ready",
        },
      },
      insideTitle: "What you'll find inside",
      inside: [
        html`<b>One lesson a day</b>, a few minutes, free forever.`,
        html`<b>A practice portfolio</b> with real prices and play money.`,
        html`<b>An assistant</b> that explains and fills in, but never advises.`,
        html`<b>A real account</b> when you're ready, on your own or in a group.`,
      ],
    },

    lesson: {
      eyebrow: "Today's lesson · 3 minutes",
      streak: "Your streak",
      days: ["M", "T", "W", "T", "F", "S", "S"],
      lessons: {
        zero: {
          title: "What is an ETF?",
          text: "Imagine buying, with a single order, a slice of about 1,250 large companies from 23 countries. That is what an ETF does: it tracks a basket of securities, costs little and trades on the stock exchange like a share. Its price rises and falls with the basket, not with a single company.",
        },
        expert: {
          title: "Why we sell at the wrong moment",
          text: "When the price falls, the brain feels a loss about twice as strongly as an equal gain: that is loss aversion. It is why many people sell at the lows and buy back at the highs. A thesis written before buying, with the reason you would sell, is the simplest way not to decide on gut feeling.",
        },
      },
      question:
        "If one company in the basket goes bust, what happens to your world ETF?",
      answers: [
        "I lose everything",
        "I lose a small fraction: as much as it weighs in the basket",
        "Nothing changes, the ETF is guaranteed",
      ],
      right:
        "Exactly: a world ETF weighs each company by what it is worth in the basket, so a single company counts for little.",
      wrong:
        "Not quite: in a world ETF each company weighs as much as it is worth in the basket, so a single company counts for little. No ETF is guaranteed.",
      toast: "Lesson complete: 4-day streak",
      guard: html`<b>The lessons follow what you do.</b> The next one opens when
        you place your first practice order: "what happens after you confirm".`,
    },

    demo: {
      eyebrow: "Practice portfolio",
      title: "Practise with play money, real prices",
      cash: "Practice money available",
      cashNote:
        "The same interface as the real account: when you switch to the real one there's nothing new to learn.",
      etf: "World equity ETF (MSCI World)",
      price: "Sample price €48.30 per unit",
      amount: "How much do you want to invest (€)",
      units: "Units",
      value: "Value",
      fee: "Fee (0.50%, min €0.89, max €5)",
      buy: "Buy with practice money",
      bought: "Practice order filled ✓",
      doneTitle: "Practice order filled ✓",
      done: html`New lesson unlocked: <b>what happens after you confirm</b>. The
        order reaches the broker, is filled at the market price and the units
        appear in your portfolio. Tomorrow you'll see the first move: up or
        down, that's normal.`,
      toast: "Filled with practice money: new lesson unlocked",
    },

    assistant: {
      eyebrow: "Assistant",
      title: "Ask, and see what it answers",
      label: "Assistant",
      hello:
        "Hi! I can explain the lessons, fill in an order you've already decided on and sum up the group's discussions. I never tell you what to buy: that choice is yours.",
      questions: [
        {
          question: "I didn't understand the fee",
          answer: html`The fee is what you pay Plenaria for each order, group or
          personal: 0.50% of the value, with a minimum of €0.89 and a maximum of
          €5; with the subscription 0.30%, with a minimum of €0.49. For example:
          on €200 you pay €1; on €2,000 you pay €5, no more. You always see it
          before confirming, on a line of its own.`,
          note: 'Source: the lesson "What an order costs".',
        },
        {
          question: "Fill in a €150 order for the world ETF",
          answer: html`Here's the order, ready for you to confirm:<br />• World
            equity ETF (MSCI World)<br />• Amount: €150 → 3 units at €48.30 =
            €144.90<br />• Fee: €0.89<br />• Left uninvested: €4.21<br />Check
            it and tap "Confirm" when you're ready.`,
          note: "I filled in what you decided; I didn't choose the security or the amount.",
        },
        {
          question: "What should I buy right now?",
          answer: html`That I can't tell you: saying what to buy, how much or
          when is investment advice, and that's not my job. I can help in other
          ways: explain how to read a thesis, show you the lessons on risk and
          diversification, or sum up the proposal under way in your group.`,
          note: "The decisions stay yours, on your own or with the group.",
        },
      ],
      guard: html`<b>Why it doesn't advise.</b> Saying what to buy, how much or
        when would be investment advice, a regulated service. The assistant only
        answers on the content we have written, and every answer is recorded.`,
    },

    account: {
      eyebrow: "When you're ready",
      title: "Open the real account",
      intro:
        "The account is opened in your name with the authorised partner broker: identity check, appropriateness questionnaire, then a transfer from your bank account. Securities and money stay yours.",
      steps: [
        html`<b>Identity:</b> an ID document and a short video, as at a bank.`,
        html`<b>Questionnaire:</b> the questions the law requires on knowledge
          and experience.`,
        html`<b>Transfer:</b> from your bank account, whenever and however much
          you like.`,
        html`<b>Same app:</b> from here you can invest on your own or join a
          group.`,
      ],
      guard: html`<b>No shared account.</b> Even in a group, everyone invests
        from their own account and confirms every order. Sara has just invited
        you to a group: let's see how it works.`,
    },

    invite: {
      eyebrow: "Invitation",
      title: 'Sara has invited you to the group "Friends from Turin"',
      intro:
        "7 members. You invest together in stocks and ETFs: a proposal with a thesis, independent estimates, discussion, a vote; then everyone confirms their own order on their own account.",
      rulesTitle: "Group rules",
      rules: [
        ["5/7", html`<b>Quorum:</b> at least 5 voters out of 7`],
        ["½+1", html`<b>Majority:</b> half the voters plus one`],
        ["4", html`<b>Proposals:</b> at most 4 a month`],
        ["7d", html`<b>Leaving:</b> free, with 7 days' notice`],
      ],
      guard: html`<b>The account is yours.</b> It is opened in your name with an
        authorised partner broker: securities and money stay in your account,
        never in a shared one.`,
    },

    group: {
      eyebrow: "Group · Friends from Turin",
      title: "A proposal is under way",
      proposalBy: "Sara's proposal",
      open: "Estimates open · 19 h",
      etf: "World equity ETF (MSCI World)",
      quote:
        '"Low-cost global diversification for the stable part of the portfolio." 3-year horizon · suggested amount €300 each',
      phases: ["Thesis", "Estimates", "Vote", "Confirm", "Execution"],
      used: "Proposals used this month",
      usedValue: "2 of 4",
      last: "Last decision",
      lastValue: "Enel · passed 6/7 · July",
      devil: "Devil's advocate on duty",
      write: "Write a proposal (optional)",
    },

    newProposal: {
      eyebrow: "New proposal",
      title: "The thesis before the ticker",
      intro:
        "The template separates facts from opinions and asks for horizon, risk and conflicts of interest: it is what stays in the journal.",
      instrument: "Instrument",
      instruments: [
        "Enel (stock, Borsa Italiana)",
        "Euro government bond ETF",
        "ASML (stock, Euronext)",
      ],
      facts: "Facts (verifiable)",
      factsText:
        "2025 dividend of €0.49 per share; 2026–2028 plan with about €53 billion of investment, over 26 in grids and about 20 in renewables.",
      opinion: "Opinion (my reading)",
      opinionText:
        "The market is pricing in high rates for a long time yet; if they fall, regulated stocks get re-rated.",
      horizon: "Horizon",
      horizons: ["6 months", "12 months", "3 years"],
      risk: "Main risk",
      riskText: "Regulatory intervention on tariffs",
      amount: "Amount you propose, each (€)",
      conflicts: "Conflicts of interest",
      conflictOptions: ["None", "I already own the security"],
      publish: "Publish the proposal",
      note: "Publishing opens 24 hours of independent estimates; your thesis is signed and dated in the group's journal.",
      toast: "Proposal published: independent estimates open for 24 hours",
    },

    proposal: {
      eyebrow: "Proposal · step 1 of 5",
      title: "Sara's thesis",
      facts: [
        ["Instrument", "MSCI World ETF"],
        ["Current price", "€48.30"],
        ["Horizon", "3 years"],
        ["Suggested amount", "€300 each"],
        ["Conflicts of interest", "None"],
      ],
      factsTitle: "Facts",
      factsText:
        "About 1,250 companies from 23 developed countries; annual cost 0.20%; over the last 10 years an average annual return above 10% in euros, but with a drop of about a third in a few weeks in 2020.",
      opinionTitle: "Opinion",
      opinionText:
        "For the stable part of the portfolio I prefer a single diversified instrument to picking individual stocks: the main risk is a prolonged fall, which we accept with a three-year horizon.",
      signature:
        "Thesis published on 18 October 2026 at 21:14 · signed by Sara · no reward for whoever proposes",
    },

    estimate: {
      eyebrow: "Independent estimate · step 2 of 5",
      title: "Your estimate first, then the others'",
      hidden:
        "The estimates of the other 6 members stay hidden until you record yours. That way nobody falls in line with anybody.",
      question: "Where do you see the price in 12 months? (€48.30 today)",
      rangeLabel: "Estimated price",
      confidence: "How sure are you?",
      levels: { low: "Low", medium: "Medium", high: "High" },
      send: "Record my estimate",
      mine: "Your estimate",
      mineValue: (price, level) =>
        `${price} · ${level.toLowerCase()} confidence`,
      groupTitle: "The group's estimates (now visible)",
      median: "Group median",
      note: "Every estimate stays in the journal: in 12 months it is compared with the real price.",
      toast: "Estimate recorded in the journal",
    },

    discussion: {
      eyebrow: "Discussion · step 3 of 5",
      title: "Someone has to say no",
      intro:
        "In turn, one member writes the opposing thesis, even if they agree. This week it's Luca's turn.",
      messages: [
        {
          name: "Luca · devil's advocate",
          isDevil: true,
          text: "The MSCI World is over 70% United States and a quarter in the top ten companies, nearly all tech: it isn't as diversified as it looks. And we'd be buying after three years of gains.",
        },
        {
          name: "Sara",
          text: "True, but that concentration is the market's: if the US falls, everything else falls too. We can add a Europe ETF in January.",
        },
        {
          name: "Elena",
          text: "€300 works for me: it's the share I can leave untouched for three years.",
        },
        {
          name: "Marco",
          text: "I'm in with €500, long horizon. I only ask that the group reviews it if it loses more than 20%.",
        },
      ],
      comment: "Your comment (optional)",
      placeholder: "Write here...",
      note: "There are no platform recommendations in the discussion: only the members speak.",
    },

    vote: {
      eyebrow: "Vote · step 4 of 5",
      title: "Vote. The count stays closed until 18:00 tomorrow",
      hidden:
        "Nobody sees how the vote is going before it closes: no herd effect. The same goes for whoever proposed.",
      yesButton: "Yes, let's go ahead",
      noButton: "No, not now",
      mine: "Your vote",
      yes: "Yes",
      no: "No",
      voters: "Voters so far",
      reserved: "hidden",
      result: "Result",
      atClose: "at the close",
      change: "You can change your vote until it closes.",
      close: "Skip to the close (demo)",
    },

    result: {
      eyebrow: "Voting closes",
      title: "The proposal passes",
      quorum: "Quorum (5 of 7)",
      quorumReached: "reached · 7 voters",
      majority: "Majority",
      majorityReached: "reached",
      guard: html`<b>The group has decided, but nobody has invested yet.</b>
        From here on, everyone chooses whether to confirm and for how much.
        Whoever doesn't confirm doesn't take part, with no consequences.`,
    },

    confirm: {
      eyebrow: "Confirm · step 5 of 5",
      title: "Your order, with your amount",
      buy: "Buy",
      price: "Indicative price",
      amount: "How much you invest (€)",
      amountLabel: "Amount in euros",
      units: "Units (whole)",
      value: "Value",
      fee: "Fee 0.50% (min €0.89, max €5)",
      rest: "Stays in the account",
      total: "Total charged",
      guard: html`<b>No automatic execution.</b> Nothing goes out without your
        tap below. The fee is shown before and after every order; with the
        subscription it drops to 0.30% (minimum €0.49).`,
      button: "I confirm my order",
      confirmed: "Order confirmed ✓",
      toast: "Order confirmed: executed with the group",
      tooLow: "Amount below the price of one unit",
    },

    execution: {
      eyebrow: "Execution",
      title: "One group order, the same price for everyone",
      confirmedBy: "Members who confirmed",
      confirmedValue: "5 of 7",
      aggregate: "Aggregate order sent to the broker",
      price: "Execution price",
      time: "Time",
      timeValue: "20 October, 09:31",
      yourAccount: "In your account",
      units: "Units credited",
      paid: "Price paid",
      fee: "Fee (as shown)",
      holder: "Held",
      holderValue: "in your name, with the partner broker",
      note: "Elena and Giulia didn't confirm: they stay in the group and in the journal, without an order.",
    },

    diary: {
      eyebrow: "Journal and calibration",
      title: "The journal rewards estimates, not luck",
      calibration: "Calibration",
      calibrationNote: "out of 100 · 10 estimates",
      close: "Close estimates",
      closeNote: "within 10% of the price",
      closedTitle: "Your closed estimates",
      entries: [
        {
          date: "Jul 2026",
          name: "Enel",
          text: "estimate €7.10 · price after 12 months €7.45",
          isClose: true,
        },
        {
          date: "May 2026",
          name: "Europe ETF",
          text: "estimate €32.00 · price €28.10",
          isClose: false,
        },
        {
          date: "Feb 2026",
          name: "Euro bond ETF",
          text: "estimate €101 · price €100.20",
          isClose: true,
        },
      ],
      near: "close",
      far: "far",
      today: "today",
      todayText: (price) => `estimate ${price} · closes in 12 months`,
      boardTitle: "Group ranking (calibration)",
      board: [
        { name: "1. Andrea", score: 81 },
        { name: "2. Sara", score: 76 },
        { name: "3. You", score: 72 },
      ],
      boardNote:
        "What counts is how close the estimates come to the price, not how much you make: a right estimate with a lucky outcome isn't worth more.",
    },

    solo: {
      eyebrow: "On your own · same account",
      title: "A personal order, whenever you like",
      intro:
        "Stocks, ETFs and, where available, bonds. The same rate as the group. The thesis is optional, but if you write it, it goes into your journal.",
      items: [
        { name: "Enel", kind: "Stock · Borsa Italiana", price: "€7.62" },
        {
          name: "Euro government bond ETF",
          kind: "ETF · Xetra",
          price: "€100.20",
        },
        {
          name: "BTP 15/03/2030",
          short: "BTP 2030",
          kind: "Bond · where available",
          price: "98.10",
        },
      ],
      amount: "Amount (€)",
      fee: "Fee 0.50%",
      addThesis: "Add a thesis to the journal",
      thesis: "Thesis (short)",
      thesisPlaceholder:
        "Why I'm buying, what I expect, what would change my mind",
      button: "I confirm the personal order",
      sent: "Order sent ✓",
      toast: (name) =>
        `Personal order for ${name} sent to the broker: same rate, same account`,
      guard: html`<b>At launch, no personalised recommendations.</b> Plenaria
        doesn't tell you what to buy: it gives you the method, the journal and
        the group.`,
    },

    end: {
      eyebrow: "End of the tour",
      title: "What you've just done",
      rows: [
        [
          "0",
          html`<b>First you learned.</b> Sign-up, today's lesson, practice
            portfolio, assistant: then the real account.`,
        ],
        [
          "1",
          html`<b>Thesis.</b> Facts kept apart from opinions, signed and dated.`,
        ],
        ["2", html`<b>Independent estimate.</b> Yours first, then the others.`],
        ["3", html`<b>Discussion.</b> With a rotating devil's advocate.`],
        ["4", html`<b>Vote.</b> The count stays closed until the end.`],
        [
          "5",
          html`<b>Confirmation and execution.</b> Everyone their own amount, all
            at the same price, securities in their own account.`,
        ],
        [
          "+",
          html`<b>Journal and personal orders.</b> From the same account, at the
            same rate.`,
        ],
      ],
      missingTitle: "What isn't there yet",
      missing:
        "Prices, securities and lessons are samples. Still to come: the full lessons written with the behavioural finance lecturer, the assistant connected to the content, the partner broker, real account opening with identity checks, and the app: they arrive with the tech team and the pre-seed round. The two lines after launch, Plenaria Private Equity and Plenaria Advisory, are being defined.",
      ctaTitle: "Want to try it with your group?",
      cta: (link) =>
        html`Join the waiting list: ${link}. Sign-up, lessons and the practice
        portfolio open before investing does.`,
      restart: "Start again from sign-up",
    },
  },

  ro: {
    locale: "ro-RO",
    title: "Plenaria · Prototip",
    description: "Prototip interactiv al Plenaria, cu date de exemplu.",
    demoTag: "Prototip · date de exemplu",
    stepOf: (n, total) => `Pasul ${n} din ${total}`,
    branch: "Ramură opțională",
    map: "Hartă",
    mapTitle: "Ecrane",
    back: "Înapoi",
    navLabel: "Navigarea prototipului",
    you: "Tu",

    names: {
      registration: "Înregistrare (cont demo)",
      door: "De unde pornești",
      lesson: "Lecția zilei",
      demo: "Portofoliu de probă",
      assistant: "Asistent",
      account: "Cont real",
      invite: "Invitație și reguli",
      group: "Grupul",
      newProposal: "Propunere nouă (opțională)",
      proposal: "Teza Sarei",
      estimate: "Estimare independentă",
      discussion: "Discuție",
      vote: "Vot",
      result: "Închiderea votului",
      confirm: "Confirmarea ordinului",
      execution: "Execuție",
      diary: "Jurnal și calibrare",
      solo: "Ordin personal",
      end: "Sfârșitul turului",
    },

    next: {
      registration: "Creează contul demo",
      door: "Mergi la prima lecție",
      lesson: "Deschide portofoliul de probă",
      demo: "Întreabă asistentul",
      assistant: "Deschide contul real (demo)",
      account: "Am deschis contul: mergi la invitație",
      invite: "Intră în grup",
      group: "Deschide propunerea Sarei",
      newProposal: "Înapoi la grup",
      proposal: "Fă-ți estimarea",
      estimate: "Mergi la discuție",
      discussion: "Mergi la vot",
      vote: "Mergi la închidere (demo)",
      result: "Decide-ți ordinul",
      confirm: "Îmi confirm ordinul",
      execution: "Deschide jurnalul",
      diary: "Încearcă un ordin personal",
      solo: "Încheie turul",
      end: "Ia-o de la capăt",
    },

    registration: {
      eyebrow: "Înregistrare",
      title: "Câteva date și ai un cont demo",
      intro:
        "Ca să înveți ai nevoie de un loc al tău: lecțiile, portofoliul de probă și asistentul sunt în aplicație. Fără documente, fără bani: acestea îți trebuie doar când vei deschide contul real.",
      name: "Nume",
      namePlaceholder: "Cum te numești",
      email: "E-mail",
      emailPlaceholder: "nume@exemplu.ro",
      country: "Țara",
      countries: [
        "România",
        "Italia",
        "Spania",
        "Franța",
        "Germania",
        "Altă țară din UE",
      ],
      age: "Am cel puțin 18 ani și accept condițiile contului demo.",
      notSent: "Prototip: datele nu sunt trimise nicăieri.",
      guard: html`<b>Cont demo, nu cont de investiții.</b> Cu contul demo înveți
        și exersezi cu bani de joacă. Contul real, la un broker partener
        autorizat, îl deschizi doar când vrei să investești cu adevărat.`,
    },

    door: {
      eyebrow: "Bun venit",
      title: "De unde pornești?",
      intro:
        "Alege ușa: se schimbă doar parcursul lecțiilor. Te poți răzgândi oricând.",
      doors: {
        zero: {
          name: "Pornesc de la zero",
          text: "Nu am investit niciodată. O lecție pe zi, de la bază: ce sunt acțiunile și ETF-urile, risc și timp, cum se citește un ordin.",
          toast: "Parcurs de la bază: prima lecție e gata",
        },
        expert: {
          name: "Știu deja să investesc",
          text: "Am deja un cont în altă parte. Lecții despre greșelile comportamentale, metoda de grup și teze; portofoliul de probă e disponibil imediat.",
          toast: "Parcurs avansat: prima lecție e gata",
        },
      },
      insideTitle: "Ce găsești înăuntru",
      inside: [
        html`<b>O lecție pe zi</b>, câteva minute, gratuit pentru totdeauna.`,
        html`<b>Portofoliu de probă</b> cu prețuri reale și bani de joacă.`,
        html`<b>Asistent</b> care explică și completează, dar nu recomandă
          niciodată.`,
        html`<b>Cont real</b> când ești pregătit, singur sau în grup.`,
      ],
    },

    lesson: {
      eyebrow: "Lecția de azi · 3 minute",
      streak: "Seria ta",
      days: ["L", "M", "M", "J", "V", "S", "D"],
      lessons: {
        zero: {
          title: "Ce este un ETF?",
          text: "Imaginează-ți că, printr-un singur ordin, cumperi o felie din aproximativ 1.250 de companii mari din 23 de țări. Asta face un ETF: urmărește un coș de titluri, costă puțin și se tranzacționează la bursă ca o acțiune. Prețul urcă și coboară odată cu coșul, nu cu o singură companie.",
        },
        expert: {
          title: "De ce vindem în momentul greșit",
          text: "Când prețul scade, creierul simte o pierdere de aproximativ două ori mai puternic decât un câștig egal: este aversiunea față de pierdere. De aceea mulți vând la minime și cumpără din nou la maxime. O teză scrisă înainte de a cumpăra, cu motivul pentru care ai vinde, este cel mai simplu mod de a nu decide din instinct.",
        },
      },
      question:
        "Dacă o companie din coș dă faliment, ce se întâmplă cu ETF-ul tău global?",
      answers: [
        "Pierd tot",
        "Pierd o fracțiune mică: cât cântărește în coș",
        "Nu se schimbă nimic, ETF-ul este garantat",
      ],
      right:
        "Exact: un ETF global cântărește fiecare companie după cât valorează în coș, așa că o singură companie contează puțin.",
      wrong:
        "Nu chiar: într-un ETF global fiecare companie cântărește cât valorează în coș, așa că o singură companie contează puțin. Niciun ETF nu este garantat.",
      toast: "Lecție terminată: serie de 4 zile",
      guard: html`<b>Lecțiile urmează ce faci.</b> Următoarea se deschide când
        vei plasa primul ordin de probă: „ce se întâmplă după ce ai confirmat”.`,
    },

    demo: {
      eyebrow: "Portofoliu de probă",
      title: "Exersează cu bani de joacă, la prețuri reale",
      cash: "Bani de probă disponibili",
      cashNote:
        "Aceeași interfață ca a contului real: când vei trece la contul adevărat nu va trebui să înveți nimic nou.",
      etf: "ETF pe acțiuni globale (MSCI World)",
      price: "Preț de exemplu 48,30 € pe unitate",
      amount: "Cât vrei să investești (€)",
      units: "Unități",
      value: "Valoare",
      fee: "Comision (0,50%, min. 0,89 €, max. 5 €)",
      buy: "Cumpără cu bani de probă",
      bought: "Ordin de probă executat ✓",
      doneTitle: "Ordin de probă executat ✓",
      done: html`Lecție nouă deblocată:
        <b>ce se întâmplă după ce ai confirmat</b>. Ordinul ajunge la broker,
        este executat la prețul pieței, iar unitățile apar în portofoliu. Mâine
        vei vedea prima mișcare: în sus sau în jos, e normal.`,
      toast: "Executat cu bani de probă: lecție nouă deblocată",
    },

    assistant: {
      eyebrow: "Asistent",
      title: "Întreabă și vezi ce răspunde",
      label: "Asistent",
      hello:
        "Salut! Pot să-ți explic lecțiile, să completez un ordin pe care l-ai decis deja și să rezum discuțiile grupului. Nu-ți spun niciodată ce să cumperi: alegerea e a ta.",
      questions: [
        {
          question: "Nu am înțeles comisionul",
          answer: html`Comisionul este ce plătești Plenaria pentru fiecare
          ordin, de grup sau personal: 0,50% din valoare, cu un minimum de 0,89
          € și un maximum de 5 €; cu abonament, 0,30%, cu un minimum de 0,49 €.
          De exemplu: la 200 € plătești 1 €; la 2.000 € plătești 5 €, nu mai
          mult. Îl vezi mereu înainte de a confirma, pe un rând separat.`,
          note: "Sursa: lecția „Cât costă un ordin”.",
        },
        {
          question: "Completează un ordin de 150 € pe ETF-ul global",
          answer: html`Iată ordinul pregătit, îl confirmi tu:<br />• ETF pe
            acțiuni globale (MSCI World)<br />• Sumă: 150 € → 3 unități a 48,30
            € = 144,90 €<br />• Comision: 0,89 €<br />• Rest neinvestit: 4,21
            €<br />Verifică și apasă „Confirmă” când vrei.`,
          note: "Am completat ce ai decis tu; nu eu am ales titlul sau suma.",
        },
        {
          question: "Ce merită să cumpăr acum?",
          answer: html`Asta nu pot să-ți spun: a spune ce să cumperi, cât sau
          când înseamnă consultanță de investiții, iar asta nu e treaba mea. Te
          pot ajuta altfel: să-ți explic cum se citește o teză, să-ți arăt
          lecțiile despre risc și diversificare sau să-ți rezum propunerea în
          curs din grupul tău.`,
          note: "Deciziile rămân ale tale, singur sau cu grupul.",
        },
      ],
      guard: html`<b>De ce nu recomandă.</b> A spune ce să cumperi, cât sau când
        ar fi consultanță de investiții, un serviciu reglementat. Asistentul
        răspunde doar pe baza conținutului scris de noi, iar fiecare răspuns
        rămâne înregistrat.`,
    },

    account: {
      eyebrow: "Când ești pregătit",
      title: "Deschide contul real",
      intro:
        "Contul se deschide pe numele tău la brokerul partener autorizat: verificarea identității, chestionarul de adecvare, apoi un transfer din contul tău bancar. Titlurile și banii rămân ai tăi.",
      steps: [
        html`<b>Identitate:</b> un act de identitate și un scurt video, ca la
          bancă.`,
        html`<b>Chestionar:</b> întrebările prevăzute de lege despre cunoștințe
          și experiență.`,
        html`<b>Transfer:</b> din contul tău bancar, când vrei și cât vrei.`,
        html`<b>Aceeași aplicație:</b> de aici poți investi singur sau poți
          intra într-un grup.`,
      ],
      guard: html`<b>Niciun cont comun.</b> Și în grup, fiecare investește din
        contul propriu și confirmă fiecare ordin. Sara tocmai te-a invitat
        într-un grup: să vedem cum funcționează.`,
    },

    invite: {
      eyebrow: "Invitație",
      title: "Sara te-a invitat în grupul „Prietenii din Torino”",
      intro:
        "7 membri. Se investește împreună în acțiuni și ETF-uri: o propunere cu o teză, estimări independente, discuție, vot; apoi fiecare își confirmă ordinul în contul propriu.",
      rulesTitle: "Regulile grupului",
      rules: [
        ["5/7", html`<b>Cvorum:</b> cel puțin 5 votanți din 7`],
        ["½+1", html`<b>Majoritate:</b> jumătate plus unu din votanți`],
        ["4", html`<b>Propuneri:</b> cel mult 4 pe lună`],
        ["7z", html`<b>Ieșire:</b> liberă, cu un preaviz de 7 zile`],
      ],
      guard: html`<b>Contul e al tău.</b> Se deschide pe numele tău la un broker
        partener autorizat: titlurile și banii rămân în contul tău, niciodată
        într-un cont comun.`,
    },

    group: {
      eyebrow: "Grup · Prietenii din Torino",
      title: "O propunere este în curs",
      proposalBy: "Propunerea Sarei",
      open: "Estimări deschise · 19 h",
      etf: "ETF pe acțiuni globale (MSCI World)",
      quote:
        "„Diversificare globală cu costuri mici pentru partea stabilă a portofoliului.” Orizont 3 ani · sumă sugerată 300 € de persoană",
      phases: ["Teză", "Estimări", "Vot", "Confirmare", "Execuție"],
      used: "Propuneri folosite luna aceasta",
      usedValue: "2 din 4",
      last: "Ultima decizie",
      lastValue: "Enel · trecută 6/7 · iulie",
      devil: "Avocatul diavolului de serviciu",
      write: "Scrie o propunere (opțional)",
    },

    newProposal: {
      eyebrow: "Propunere nouă",
      title: "Teza înaintea titlului",
      intro:
        "Șablonul separă faptele de opinii și cere orizontul, riscul și conflictele de interese: asta rămâne în jurnal.",
      instrument: "Instrument",
      instruments: [
        "Enel (acțiune, Borsa Italiana)",
        "ETF pe obligațiuni guvernamentale euro",
        "ASML (acțiune, Euronext)",
      ],
      facts: "Fapte (verificabile)",
      factsText:
        "Dividend 2025 de 0,49 € pe acțiune; plan 2026–2028 cu investiții de circa 53 de miliarde, peste 26 în rețele și circa 20 în surse regenerabile.",
      opinion: "Opinie (interpretarea mea)",
      opinionText:
        "Piața anticipează dobânzi mari încă mult timp; dacă scad, titlurile reglementate vor fi reevaluate.",
      horizon: "Orizont",
      horizons: ["6 luni", "12 luni", "3 ani"],
      risk: "Riscul principal",
      riskText: "Intervenții de reglementare asupra tarifelor",
      amount: "Suma pe care o propui, de persoană (€)",
      conflicts: "Conflicte de interese",
      conflictOptions: ["Niciunul", "Dețin deja titlul"],
      publish: "Publică propunerea",
      note: "La publicare se deschid 24 de ore de estimări independente; teza ta este semnată și datată în jurnalul grupului.",
      toast: "Propunere publicată: estimări independente deschise 24 de ore",
    },

    proposal: {
      eyebrow: "Propunere · pasul 1 din 5",
      title: "Teza Sarei",
      facts: [
        ["Instrument", "ETF MSCI World"],
        ["Preț actual", "48,30 €"],
        ["Orizont", "3 ani"],
        ["Sumă sugerată", "300 € de persoană"],
        ["Conflicte de interese", "Niciunul"],
      ],
      factsTitle: "Fapte",
      factsText:
        "Circa 1.250 de companii din 23 de țări dezvoltate; cost anual 0,20%; în ultimii 10 ani, un randament mediu anual de peste 10% în euro, dar cu o scădere de circa o treime în câteva săptămâni în 2020.",
      opinionTitle: "Opinie",
      opinionText:
        "Pentru partea stabilă a portofoliului prefer un singur instrument diversificat în locul titlurilor individuale: riscul principal este o scădere prelungită, pe care o acceptăm cu un orizont de trei ani.",
      signature:
        "Teză publicată pe 18 octombrie 2026 la 21:14 · semnată de Sara · nicio recompensă pentru cine propune",
    },

    estimate: {
      eyebrow: "Estimare independentă · pasul 2 din 5",
      title: "Mai întâi estimarea ta, apoi ale celorlalți",
      hidden:
        "Estimările celorlalți 6 membri rămân ascunse până îți înregistrezi estimarea. Așa nimeni nu se aliniază după nimeni.",
      question: "Unde vezi prețul peste 12 luni? (azi 48,30 €)",
      rangeLabel: "Preț estimat",
      confidence: "Cât de sigur ești?",
      levels: { low: "Scăzută", medium: "Medie", high: "Ridicată" },
      send: "Înregistrează estimarea mea",
      mine: "Estimarea ta",
      mineValue: (price, level) =>
        `${price} · încredere ${level.toLowerCase()}`,
      groupTitle: "Estimările grupului (acum vizibile)",
      median: "Mediana grupului",
      note: "Fiecare estimare rămâne în jurnal: peste 12 luni se compară cu prețul real.",
      toast: "Estimare înregistrată în jurnal",
    },

    discussion: {
      eyebrow: "Discuție · pasul 3 din 5",
      title: "Cineva trebuie să spună nu",
      intro:
        "Pe rând, un membru scrie teza contrară, chiar dacă e de acord. Săptămâna aceasta e rândul lui Luca.",
      messages: [
        {
          name: "Luca · avocatul diavolului",
          isDevil: true,
          text: "MSCI World înseamnă peste 70% Statele Unite și un sfert în primele zece companii, aproape toate din tehnologie: nu e atât de diversificat cum pare. Și cumpărăm după trei ani de creșteri.",
        },
        {
          name: "Sara",
          text: "Adevărat, dar concentrarea este cea a pieței: dacă SUA scad, scade și restul. Putem adăuga un ETF pe Europa în ianuarie.",
        },
        {
          name: "Elena",
          text: "Pentru mine e bine cu 300 €: e suma pe care o pot lăsa neatinsă trei ani.",
        },
        {
          name: "Marco",
          text: "Eu intru cu 500 €, orizont lung. Cer doar ca grupul să reevalueze dacă pierde mai mult de 20%.",
        },
      ],
      comment: "Comentariul tău (opțional)",
      placeholder: "Scrie aici...",
      note: "În discuție nu există recomandări din partea platformei: vorbesc doar membrii.",
    },

    vote: {
      eyebrow: "Vot · pasul 4 din 5",
      title: "Votează. Numărătoarea rămâne închisă până mâine la 18:00",
      hidden:
        "Nimeni nu vede cum merg voturile înainte de închidere: fără efect de turmă. La fel și cine a propus.",
      yesButton: "Da, mergem mai departe",
      noButton: "Nu, nu acum",
      mine: "Votul tău",
      yes: "Da",
      no: "Nu",
      voters: "Votanți până acum",
      reserved: "confidențial",
      result: "Rezultat",
      atClose: "la închidere",
      change: "Îți poți schimba votul până la închidere.",
      close: "Mergi la închidere (demo)",
    },

    result: {
      eyebrow: "Închiderea votului",
      title: "Propunerea trece",
      quorum: "Cvorum (5 din 7)",
      quorumReached: "atins · 7 votanți",
      majority: "Majoritate",
      majorityReached: "atinsă",
      guard: html`<b>Grupul a decis, dar nimeni n-a investit încă.</b> De aici
        înainte, fiecare alege dacă confirmă și cu ce sumă. Cine nu confirmă nu
        participă, fără consecințe.`,
    },

    confirm: {
      eyebrow: "Confirmare · pasul 5 din 5",
      title: "Ordinul tău, cu suma ta",
      buy: "Cumpărare",
      price: "Preț orientativ",
      amount: "Cât investești (€)",
      amountLabel: "Sumă în euro",
      units: "Unități (întregi)",
      value: "Valoare",
      fee: "Comision 0,50% (min. 0,89 €, max. 5 €)",
      rest: "Rămâne în cont",
      total: "Total debitat",
      guard: html`<b>Nicio execuție automată.</b> Fără atingerea ta de mai jos
        nu pleacă nimic. Comisionul este afișat înainte și după fiecare ordin;
        cu abonament scade la 0,30% (minimum 0,49 €).`,
      button: "Îmi confirm ordinul",
      confirmed: "Ordin confirmat ✓",
      toast: "Ordin confirmat: execuție împreună cu grupul",
      tooLow: "Suma e sub prețul unei unități",
    },

    execution: {
      eyebrow: "Execuție",
      title: "Un ordin de grup, același preț pentru toți",
      confirmedBy: "Membri care au confirmat",
      confirmedValue: "5 din 7",
      aggregate: "Ordin agregat trimis la broker",
      price: "Preț de execuție",
      time: "Ora",
      timeValue: "20 octombrie, 09:31",
      yourAccount: "În contul tău",
      units: "Unități creditate",
      paid: "Preț plătit",
      fee: "Comision (afișat)",
      holder: "Titular",
      holderValue: "pe numele tău, la brokerul partener",
      note: "Elena și Giulia nu au confirmat: rămân în grup și în jurnal, fără ordin.",
    },

    diary: {
      eyebrow: "Jurnal și calibrare",
      title: "Jurnalul răsplătește estimările, nu norocul",
      calibration: "Calibrare",
      calibrationNote: "din 100 · 10 estimări",
      close: "Estimări apropiate",
      closeNote: "în limita a 10% față de preț",
      closedTitle: "Estimările tale închise",
      entries: [
        {
          date: "iul. 2026",
          name: "Enel",
          text: "estimare 7,10 € · preț la 12 luni 7,45 €",
          isClose: true,
        },
        {
          date: "mai 2026",
          name: "ETF Europa",
          text: "estimare 32,00 € · preț 28,10 €",
          isClose: false,
        },
        {
          date: "feb. 2026",
          name: "ETF obligațiuni euro",
          text: "estimare 101 € · preț 100,20 €",
          isClose: true,
        },
      ],
      near: "apropiată",
      far: "departe",
      today: "azi",
      todayText: (price) => `estimare ${price} · se închide peste 12 luni`,
      boardTitle: "Clasamentul grupului (calibrare)",
      board: [
        { name: "1. Andrea", score: 81 },
        { name: "2. Sara", score: 76 },
        { name: "3. Tu", score: 72 },
      ],
      boardNote:
        "Contează cât de aproape sunt estimările de preț, nu cât câștigi: o estimare corectă cu un rezultat norocos nu valorează mai mult.",
    },

    solo: {
      eyebrow: "Singur · același cont",
      title: "Un ordin personal, când vrei",
      intro:
        "Acțiuni, ETF-uri și, unde sunt disponibile, obligațiuni. Același tarif ca în grup. Teza e opțională, dar dacă o scrii intră în jurnalul tău.",
      items: [
        { name: "Enel", kind: "Acțiune · Borsa Italiana", price: "7,62 €" },
        {
          name: "ETF pe obligațiuni guvernamentale euro",
          kind: "ETF · Xetra",
          price: "100,20 €",
        },
        {
          name: "BTP 15/03/2030",
          short: "BTP 2030",
          kind: "Obligațiune · unde e disponibilă",
          price: "98,10",
        },
      ],
      amount: "Sumă (€)",
      fee: "Comision 0,50%",
      addThesis: "Adaug o teză în jurnal",
      thesis: "Teză (scurtă)",
      thesisPlaceholder:
        "De ce cumpăr, ce aștept, ce m-ar face să mă răzgândesc",
      button: "Confirm ordinul personal",
      sent: "Ordin trimis ✓",
      toast: (name) =>
        `Ordin personal pe ${name} trimis la broker: același tarif, același cont`,
      guard: html`<b>La lansare, nicio recomandare personalizată.</b> Plenaria
        nu-ți spune ce să cumperi: îți dă metoda, jurnalul și grupul.`,
    },

    end: {
      eyebrow: "Sfârșitul turului",
      title: "Ce tocmai ai făcut",
      rows: [
        [
          "0",
          html`<b>Mai întâi ai învățat.</b> Înregistrare, lecția zilei,
            portofoliu de probă, asistent: apoi contul real.`,
        ],
        ["1", html`<b>Teză.</b> Fapte separate de opinii, semnată și datată.`],
        [
          "2",
          html`<b>Estimare independentă.</b> Mai întâi a ta, apoi celelalte.`,
        ],
        ["3", html`<b>Discuție.</b> Cu avocatul diavolului prin rotație.`],
        ["4", html`<b>Vot.</b> Numărătoare închisă până la final.`],
        [
          "5",
          html`<b>Confirmare și execuție.</b> Fiecare cu suma lui, toți la
            același preț, titlurile în contul propriu.`,
        ],
        [
          "+",
          html`<b>Jurnal și ordine personale.</b> Din același cont, la același
            tarif.`,
        ],
      ],
      missingTitle: "Ce nu există încă",
      missing:
        "Prețurile, titlurile și lecțiile sunt de exemplu. Lipsesc lecțiile complete scrise cu profesorul de finanțe comportamentale, asistentul conectat la conținut, brokerul partener, deschiderea reală a contului cu verificarea identității și aplicația: vin odată cu echipa tehnică și runda pre-seed. Cele două linii de după lansare, Plenaria Private Equity și Plenaria Advisory, sunt în curs de definire.",
      ctaTitle: "Vrei să-l încerci cu grupul tău?",
      cta: (link) =>
        html`Înscrie-te pe lista de așteptare: ${link}. Înregistrarea, lecțiile
        și portofoliul de probă se deschid înaintea investițiilor.`,
      restart: "Ia-o de la capăt cu înregistrarea",
    },
  },
}
