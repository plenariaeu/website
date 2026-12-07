import { ROUTES } from "@/common/routes"

// The twelve screens of the interview, in Italian, English and Romanian. Field names
// and values are what Netlify Forms collects as `intervista-2`: the same in every language.
//
// Each screen has a legend and blocks: `hint`, `options` (checkboxes or radios),
// `field` (text input), `select`, `group` (a labelled set of options), `row`
// (two blocks side by side), `perk`, `note` and `consent`.
export const STEPS = [
  {
    legend: {
      it: "Come investi oggi?",
      en: "How do you invest today?",
      ro: "Cum investești în prezent?",
    },
    blocks: [
      {
        kind: "hint",
        text: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
      },
      {
        kind: "options",
        input: "checkbox",
        name: "q1_come_investi[]",
        options: [
          {
            value: "non_ancora",
            label: {
              it: "Non investo ancora",
              en: "I do not invest yet",
              ro: "Nu investesc încă",
            },
          },
          {
            value: "banca",
            label: {
              it: "Conto deposito, fondi o polizze in banca",
              en: "Savings account, funds or policies at my bank",
              ro: "Depozit bancar, fonduri sau polițe la bancă",
            },
          },
          {
            value: "app",
            label: {
              it: "ETF o azioni con un'app o un broker online",
              en: "ETFs or stocks with an app or online broker",
              ro: "ETF-uri sau acțiuni printr-o aplicație sau un broker online",
            },
          },
          {
            value: "consulente",
            label: {
              it: "Con un consulente",
              en: "Through an advisor",
              ro: "Printr-un consultant",
            },
          },
          {
            value: "altro",
            label: {
              it: "Altro",
              en: "Other",
              ro: "Altceva",
            },
          },
        ],
      },
      {
        kind: "field",
        type: "text",
        name: "q1_app",
        label: {
          it: "Quale app o broker usi?",
          en: "Which app or broker do you use?",
          ro: "Ce aplicație sau broker folosești?",
        },
        note: {
          it: "(facoltativo)",
          en: "(optional)",
          ro: "(opțional)",
        },
        placeholder: {
          it: "Scrivi qui",
          en: "Write here",
          ro: "Scrie aici",
        },
      },
      {
        kind: "group",
        layout: "opts",
        input: "checkbox",
        name: "q1_imparare[]",
        label: {
          it: "Se volessi imparare a investire, cosa ti aiuterebbe di più?",
          en: "If you wanted to learn to invest, what would help you most?",
          ro: "Dacă ai vrea să înveți să investești, ce te-ar ajuta cel mai mult?",
        },
        note: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
        options: [
          {
            value: "lezioni",
            label: {
              it: "Lezioni brevi, pochi minuti al giorno",
              en: "Short lessons, a few minutes a day",
              ro: "Lecții scurte, câteva minute pe zi",
            },
          },
          {
            value: "soldi_finti",
            label: {
              it: "Provare con soldi finti prima di usare quelli veri",
              en: "Practising with pretend money before using real money",
              ro: "Să exersez cu bani virtuali înainte de a folosi bani reali",
            },
          },
          {
            value: "domande",
            label: {
              it: "Qualcuno a cui fare domande quando non capisco",
              en: "Someone to ask when I do not understand",
              ro: "Cineva căruia să-i pun întrebări când nu înțeleg",
            },
          },
          {
            value: "insieme",
            label: {
              it: "Imparare insieme a familiari o amici",
              en: "Learning together with family or friends",
              ro: "Să învăț împreună cu familia sau prietenii",
            },
          },
          {
            value: "so_gia",
            label: {
              it: "So già investire, non mi serve",
              en: "I already know how to invest, I do not need it",
              ro: "Știu deja să investesc, nu am nevoie",
            },
          },
          {
            value: "non_interessa",
            label: {
              it: "Non mi interessa imparare",
              en: "I am not interested in learning",
              ro: "Nu mă interesează să învăț",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Quando devi decidere un investimento, cosa fai di solito?",
      en: "When you have to make an investment decision, what do you usually do?",
      ro: "Când trebuie să decizi o investiție, ce faci de obicei?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q2_come_decide",
        options: [
          {
            value: "da_solo",
            label: {
              it: "Decido da solo, dopo essermi informato",
              en: "I decide on my own, after doing some research",
              ro: "Decid singur, după ce mă informez",
            },
          },
          {
            value: "chiedo",
            label: {
              it: "Chiedo a qualcuno di cui mi fido",
              en: "I ask someone I trust",
              ro: "Întreb pe cineva în care am încredere",
            },
          },
          {
            value: "seguo",
            label: {
              it: "Seguo quello che fanno altri (persone che conosco, canali, community)",
              en: "I follow what others do (people I know, channels, communities)",
              ro: "Urmez ce fac alții (persoane pe care le cunosc, canale, comunități)",
            },
          },
          {
            value: "consulente",
            label: {
              it: "Mi affido a un consulente",
              en: "I rely on an advisor",
              ro: "Mă bazez pe un consultant",
            },
          },
          {
            value: "evito",
            label: {
              it: "Rimando, o non investo proprio",
              en: "I put it off, or I do not invest at all",
              ro: "Amân, sau nu investesc deloc",
            },
          },
        ],
      },
      {
        kind: "group",
        layout: "opts",
        input: "checkbox",
        name: "q2_con_chi_parla[]",
        label: {
          it: "Con chi parli di investimenti?",
          en: "Who do you talk to about investing?",
          ro: "Cu cine vorbești despre investiții?",
        },
        note: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
        options: [
          {
            value: "nessuno",
            label: {
              it: "Con nessuno",
              en: "Nobody",
              ro: "Cu nimeni",
            },
          },
          {
            value: "famiglia",
            label: {
              it: "Partner o famiglia",
              en: "Partner or family",
              ro: "Partener sau familie",
            },
          },
          {
            value: "amici",
            label: {
              it: "Amici",
              en: "Friends",
              ro: "Prieteni",
            },
          },
          {
            value: "colleghi",
            label: {
              it: "Colleghi",
              en: "Colleagues",
              ro: "Colegi",
            },
          },
          {
            value: "community",
            label: {
              it: "Community online (Reddit, Telegram, YouTube)",
              en: "Online communities (Reddit, Telegram, YouTube)",
              ro: "Comunități online (Reddit, Telegram, YouTube)",
            },
          },
          {
            value: "consulente",
            label: {
              it: "Un consulente",
              en: "An advisor",
              ro: "Un consultant",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Hai mai preso una decisione di investimento insieme ad altre persone?",
      en: "Have you ever made an investment decision together with other people?",
      ro: "Ai luat vreodată o decizie de investiție împreună cu alte persoane?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q3_deciso_insieme",
        options: [
          {
            value: "spesso",
            label: {
              it: "Sì, più volte",
              en: "Yes, several times",
              ro: "Da, de mai multe ori",
            },
          },
          {
            value: "qualche_volta",
            label: {
              it: "Una o due volte",
              en: "Once or twice",
              ro: "O dată sau de două ori",
            },
          },
          {
            value: "mai_vorrei",
            label: {
              it: "Mai, ma mi piacerebbe",
              en: "Never, but I would like to",
              ro: "Niciodată, dar mi-ar plăcea",
            },
          },
          {
            value: "mai_no",
            label: {
              it: "Mai, e preferisco così",
              en: "Never, and I prefer it that way",
              ro: "Niciodată, și prefer așa",
            },
          },
        ],
      },
      {
        kind: "field",
        type: "text",
        name: "q3_esperienza",
        label: {
          it: "Com'è andata, o cosa ti ha frenato?",
          en: "How did it go, or what held you back?",
          ro: "Cum a mers, sau ce te-a oprit?",
        },
        note: {
          it: "(facoltativo)",
          en: "(optional)",
          ro: "(opțional)",
        },
        placeholder: {
          it: "Scrivi qui",
          en: "Write here",
          ro: "Scrie aici",
        },
      },
    ],
  },
  {
    legend: {
      it: "Se decidessi un investimento con altre persone, cosa vorresti che succedesse prima di decidere?",
      en: "If you decided on an investment with other people, what would you want to happen before deciding?",
      ro: "Dacă ai decide o investiție împreună cu alte persoane, ce ai vrea să se întâmple înainte de a decide?",
    },
    blocks: [
      {
        kind: "hint",
        text: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
      },
      {
        kind: "options",
        input: "checkbox",
        name: "q4_prima_di_decidere[]",
        options: [
          {
            value: "tesi",
            label: {
              it: "Che chi propone metta per iscritto il perché",
              en: "The proposer writes down why",
              ro: "Cine propune să scrie de ce",
            },
          },
          {
            value: "stime",
            label: {
              it: "Che ognuno dica la propria opinione prima di sentire le altre",
              en: "Everyone gives their own view before hearing the others",
              ro: "Fiecare să-și spună părerea înainte de a le auzi pe ale celorlalți",
            },
          },
          {
            value: "contro",
            label: {
              it: "Che qualcuno faccia apposta le obiezioni",
              en: "Someone deliberately raises the objections",
              ro: "Cineva să ridice obiecțiile în mod intenționat",
            },
          },
          {
            value: "discussione",
            label: {
              it: "Una discussione libera, senza regole",
              en: "A free discussion, no rules",
              ro: "O discuție liberă, fără reguli",
            },
          },
          {
            value: "esperto",
            label: {
              it: "Il parere di un esperto",
              en: "An expert's opinion",
              ro: "Părerea unui expert",
            },
          },
          {
            value: "niente",
            label: {
              it: "Niente di tutto questo: ci si fida e si va",
              en: "None of this: we trust each other and go",
              ro: "Nimic din toate acestea: avem încredere unii în alții și mergem înainte",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "E come dovrebbe essere presa la decisione finale?",
      en: "And how should the final decision be made?",
      ro: "Și cum ar trebui luată decizia finală?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q5_decisione_finale",
        options: [
          {
            value: "voto",
            label: {
              it: "Con un voto",
              en: "By vote",
              ro: "Prin vot",
            },
          },
          {
            value: "unanimita",
            label: {
              it: "Solo se sono tutti d'accordo",
              en: "Only if everyone agrees",
              ro: "Doar dacă toți sunt de acord",
            },
          },
          {
            value: "leader",
            label: {
              it: "Decide una persona di riferimento",
              en: "One reference person decides",
              ro: "Decide o persoană de referință",
            },
          },
          {
            value: "ognuno",
            label: {
              it: "Ognuno per sé, dopo aver sentito gli altri",
              en: "Each for themselves, after hearing the others",
              ro: "Fiecare pentru sine, după ce i-a ascultat pe ceilalți",
            },
          },
          {
            value: "non_so",
            label: {
              it: "Non saprei",
              en: "I do not know",
              ro: "Nu știu",
            },
          },
        ],
      },
      {
        kind: "group",
        layout: "opts",
        input: "radio",
        name: "q5_voto_visibile",
        label: {
          it: "In un voto, preferiresti vedere come votano gli altri prima di votare, o solo alla fine?",
          en: "In a vote, would you rather see how the others vote before voting, or only at the end?",
          ro: "La un vot, ai prefera să vezi cum votează ceilalți înainte de a vota, sau doar la final?",
        },
        options: [
          {
            value: "prima",
            label: {
              it: "Prima: mi aiuta a decidere",
              en: "Before: it helps me decide",
              ro: "Înainte: mă ajută să decid",
            },
          },
          {
            value: "fine",
            label: {
              it: "Solo alla fine: non voglio farmi influenzare",
              en: "Only at the end: I do not want to be influenced",
              ro: "Doar la final: nu vreau să fiu influențat",
            },
          },
          {
            value: "indifferente",
            label: {
              it: "Mi è indifferente",
              en: "I do not mind",
              ro: "Îmi este indiferent",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Dopo una decisione di gruppo, come preferiresti che venissero messi i soldi?",
      en: "After a group decision, how would you prefer the money to be put in?",
      ro: "După o decizie de grup, cum ai prefera să fie puși banii?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q6_dove_i_soldi",
        options: [
          {
            value: "mio_conto",
            label: {
              it: "Ognuno dal proprio conto, con la cifra che decide lui",
              en: "Each from their own account, with the amount they choose",
              ro: "Fiecare din contul propriu, cu suma pe care o decide el",
            },
          },
          {
            value: "conto_comune",
            label: {
              it: "Da un conto comune del gruppo, con quote uguali",
              en: "From a shared group account, in equal shares",
              ro: "Dintr-un cont comun al grupului, în părți egale",
            },
          },
          {
            value: "responsabile",
            label: {
              it: "Li mette uno per tutti",
              en: "One person puts it in for everyone",
              ro: "Îi pune unul pentru toți",
            },
          },
          {
            value: "non_so",
            label: {
              it: "Non saprei",
              en: "I do not know",
              ro: "Nu știu",
            },
          },
        ],
      },
      {
        kind: "group",
        layout: "opts",
        input: "checkbox",
        name: "q6_tranquillita[]",
        label: {
          it: "Cosa ti darebbe più tranquillità?",
          en: "What would make you feel safest?",
          ro: "Ce ți-ar da mai multă liniște?",
        },
        note: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
        options: [
          {
            value: "intestato",
            label: {
              it: "Che titoli e soldi restino intestati a me",
              en: "Securities and money stay in my name",
              ro: "Ca titlurile și banii să rămână pe numele meu",
            },
          },
          {
            value: "broker_noto",
            label: {
              it: "Che a eseguire sia un intermediario che conosco",
              en: "Orders are executed by a broker I know",
              ro: "Ca ordinele să fie executate de un intermediar pe care îl cunosc",
            },
          },
          {
            value: "uscita",
            label: {
              it: "Poter uscire dal gruppo quando voglio",
              en: "I can leave the group whenever I want",
              ro: "Să pot ieși din grup când vreau",
            },
          },
          {
            value: "limiti",
            label: {
              it: "Un limite a quanto si può mettere per volta",
              en: "A cap on how much can be put in at a time",
              ro: "O limită la cât se poate pune o dată",
            },
          },
          {
            value: "storico",
            label: {
              it: "Vedere lo storico delle decisioni del gruppo",
              en: "Seeing the history of the group's decisions",
              ro: "Să văd istoricul deciziilor grupului",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Quali regole vorresti in un gruppo che investe insieme?",
      en: "Which rules would you want in a group that invests together?",
      ro: "Ce reguli ai vrea într-un grup care investește împreună?",
    },
    blocks: [
      {
        kind: "hint",
        text: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
      },
      {
        kind: "options",
        input: "checkbox",
        name: "q7_regole[]",
        options: [
          {
            value: "quorum",
            label: {
              it: "Un numero minimo di partecipanti per decidere",
              en: "A minimum number of participants to decide",
              ro: "Un număr minim de participanți pentru a decide",
            },
          },
          {
            value: "maggioranza_q",
            label: {
              it: "Una maggioranza alta, per esempio due terzi",
              en: "A high majority, for example two thirds",
              ro: "O majoritate mare, de exemplu două treimi",
            },
          },
          {
            value: "limite_proposte",
            label: {
              it: "Un limite di proposte al mese",
              en: "A cap on proposals per month",
              ro: "O limită de propuneri pe lună",
            },
          },
          {
            value: "uscita",
            label: {
              it: "Uscita libera, con preavviso",
              en: "Free exit, with notice",
              ro: "Ieșire liberă, cu preaviz",
            },
          },
          {
            value: "limite_importo",
            label: {
              it: "Un limite all'importo per persona",
              en: "A cap on the amount per person",
              ro: "O limită a sumei pe persoană",
            },
          },
          {
            value: "nessuna",
            label: {
              it: "Nessuna regola fissa: decidiamo volta per volta",
              en: "No fixed rules: we decide case by case",
              ro: "Nicio regulă fixă: decidem de la caz la caz",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Pensa a un servizio che ti aiuta a decidere e investire con altri. Come preferiresti pagarlo?",
      en: "Think of a service that helps you decide and invest with others. How would you prefer to pay for it?",
      ro: "Gândește-te la un serviciu care te ajută să decizi și să investești împreună cu alții. Cum ai prefera să plătești pentru el?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q8_come_pagare",
        options: [
          {
            value: "per_ordine",
            label: {
              it: "Una piccola commissione su ogni ordine",
              en: "A small fee on each order",
              ro: "Un mic comision la fiecare ordin",
            },
          },
          {
            value: "abbonamento",
            label: {
              it: "Un abbonamento mensile fisso",
              en: "A flat monthly subscription",
              ro: "Un abonament lunar fix",
            },
          },
          {
            value: "percentuale",
            label: {
              it: "Una percentuale annua su quanto ho investito",
              en: "A yearly percentage of what I have invested",
              ro: "Un procent anual din cât am investit",
            },
          },
          {
            value: "gratis",
            label: {
              it: "Non pagherei: dovrebbe essere gratuito",
              en: "I would not pay: it should be free",
              ro: "Nu aș plăti: ar trebui să fie gratuit",
            },
          },
          {
            value: "non_so",
            label: {
              it: "Non saprei",
              en: "I do not know",
              ro: "Nu știu",
            },
          },
        ],
      },
      {
        kind: "group",
        layout: "opts",
        input: "radio",
        name: "q8_commissione_ordine",
        label: {
          it: "Se fosse una commissione per ordine, quanto ti sembrerebbe accettabile?",
          en: "If it were a fee per order, what would feel acceptable?",
          ro: "Dacă ar fi un comision pe ordin, cât ți s-ar părea acceptabil?",
        },
        options: [
          {
            value: "meno_1",
            label: {
              it: "Meno di 1 € a ordine",
              en: "Less than €1 per order",
              ro: "Mai puțin de 1 € pe ordin",
            },
          },
          {
            value: "1_3",
            label: {
              it: "Tra 1 e 3 €",
              en: "Between €1 and €3",
              ro: "Între 1 și 3 €",
            },
          },
          {
            value: "3_5",
            label: {
              it: "Tra 3 e 5 €",
              en: "Between €3 and €5",
              ro: "Între 3 și 5 €",
            },
          },
          {
            value: "oltre_5",
            label: {
              it: "Anche più di 5 €, se il servizio vale",
              en: "Even more than €5, if the service is worth it",
              ro: "Chiar și peste 5 €, dacă serviciul merită",
            },
          },
          {
            value: "nulla",
            label: {
              it: "Niente: solo un abbonamento",
              en: "Nothing: only a subscription",
              ro: "Nimic: doar un abonament",
            },
          },
        ],
      },
      {
        kind: "group",
        layout: "opts",
        input: "radio",
        name: "q8_abbonamento",
        label: {
          it: "E se fosse un abbonamento mensile?",
          en: "And if it were a monthly subscription?",
          ro: "Și dacă ar fi un abonament lunar?",
        },
        options: [
          {
            value: "meno_3",
            label: {
              it: "Meno di 3 € al mese",
              en: "Less than €3 a month",
              ro: "Mai puțin de 3 € pe lună",
            },
          },
          {
            value: "3_6",
            label: {
              it: "Tra 3 e 6 €",
              en: "Between €3 and €6",
              ro: "Între 3 și 6 €",
            },
          },
          {
            value: "6_10",
            label: {
              it: "Tra 6 e 10 €",
              en: "Between €6 and €10",
              ro: "Între 6 și 10 €",
            },
          },
          {
            value: "oltre_10",
            label: {
              it: "Più di 10 €",
              en: "More than €10",
              ro: "Peste 10 €",
            },
          },
          {
            value: "nulla",
            label: {
              it: "Niente: solo una commissione per ordine",
              en: "Nothing: only a fee per order",
              ro: "Nimic: doar un comision pe ordin",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Un assistente basato sull'intelligenza artificiale che legge dati economici, bilanci e grafici e ti propone un portafoglio su misura. Lo useresti?",
      en: "An assistant powered by artificial intelligence that reads economic data, company accounts and charts and proposes a portfolio tailored to you. Would you use it?",
      ro: "Un asistent bazat pe inteligență artificială, care citește date economice, bilanțuri și grafice și îți propune un portofoliu personalizat. L-ai folosi?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q9_ia_consulente",
        options: [
          {
            value: "si",
            label: {
              it: "Sì, lo userei",
              en: "Yes, I would use it",
              ro: "Da, l-aș folosi",
            },
          },
          {
            value: "si_spiega",
            label: {
              it: "Sì, ma voglio capire perché propone una cosa",
              en: "Yes, but I want to understand why it proposes something",
              ro: "Da, dar vreau să înțeleg de ce propune ceva",
            },
          },
          {
            value: "forse",
            label: {
              it: "Forse: dipende da chi c'è dietro",
              en: "Maybe: it depends on who is behind it",
              ro: "Poate: depinde cine se află în spate",
            },
          },
          {
            value: "no",
            label: {
              it: "No, preferisco decidere con delle persone",
              en: "No, I prefer deciding with people",
              ro: "Nu, prefer să decid împreună cu oameni",
            },
          },
        ],
      },
      {
        kind: "field",
        type: "text",
        name: "q9_ia_fiducia",
        label: {
          it: "Cosa dovrebbe fare, o non fare, perché tu ti fidi?",
          en: "What should it do, or not do, for you to trust it?",
          ro: "Ce ar trebui să facă, sau să nu facă, pentru ca tu să ai încredere în el?",
        },
        note: {
          it: "(facoltativo)",
          en: "(optional)",
          ro: "(opțional)",
        },
        placeholder: {
          it: "Scrivi qui",
          en: "Write here",
          ro: "Scrie aici",
        },
      },
    ],
  },
  {
    legend: {
      it: "Oltre ad azioni ed ETF, cosa ti piacerebbe poter comprare insieme ad altri?",
      en: "Beyond stocks and ETFs, what would you like to be able to buy together with others?",
      ro: "Pe lângă acțiuni și ETF-uri, ce ți-ar plăcea să poți cumpăra împreună cu alții?",
    },
    blocks: [
      {
        kind: "hint",
        text: {
          it: "Puoi scegliere più risposte.",
          en: "Pick all that apply.",
          ro: "Poți alege mai multe răspunsuri.",
        },
      },
      {
        kind: "options",
        input: "checkbox",
        name: "q10_beni_reali[]",
        options: [
          {
            value: "immobili_res",
            label: {
              it: "Immobili da affittare",
              en: "Property to rent out",
              ro: "Imobile de închiriat",
            },
          },
          {
            value: "immobili_comm",
            label: {
              it: "Negozi, uffici, magazzini",
              en: "Shops, offices, warehouses",
              ro: "Magazine, birouri, depozite",
            },
          },
          {
            value: "attivita",
            label: {
              it: "Quote di attività: bar, ristoranti, negozi",
              en: "Shares in small businesses: bars, restaurants, shops",
              ro: "Părți din afaceri: baruri, restaurante, magazine",
            },
          },
          {
            value: "orologi",
            label: {
              it: "Orologi e oggetti da collezione",
              en: "Watches and collectibles",
              ro: "Ceasuri și obiecte de colecție",
            },
          },
          {
            value: "arte",
            label: {
              it: "Arte",
              en: "Art",
              ro: "Artă",
            },
          },
          {
            value: "nessuno",
            label: {
              it: "Nessuno di questi",
              en: "None of these",
              ro: "Niciuna dintre acestea",
            },
          },
        ],
      },
      {
        kind: "field",
        type: "text",
        name: "q10_beni_commento",
        label: {
          it: "Cosa ti preoccuperebbe di più in questi investimenti?",
          en: "What would worry you most about these investments?",
          ro: "Ce te-ar îngrijora cel mai mult la aceste investiții?",
        },
        note: {
          it: "(facoltativo)",
          en: "(optional)",
          ro: "(opțional)",
        },
        placeholder: {
          it: "Scrivi qui",
          en: "Write here",
          ro: "Scrie aici",
        },
      },
    ],
  },
  {
    legend: {
      it: "Cosa ti frenerebbe di più dall'investire insieme ad altri?",
      en: "What would hold you back the most from investing together with others?",
      ro: "Ce te-ar opri cel mai mult să investești împreună cu alții?",
    },
    blocks: [
      {
        kind: "options",
        input: "radio",
        name: "q11_freno",
        options: [
          {
            value: "fiducia",
            label: {
              it: "La fiducia negli altri",
              en: "Trusting the others",
              ro: "Încrederea în ceilalți",
            },
          },
          {
            value: "sicurezza",
            label: {
              it: "La sicurezza dei soldi",
              en: "The safety of my money",
              ro: "Siguranța banilor",
            },
          },
          {
            value: "costi",
            label: {
              it: "I costi",
              en: "Costs",
              ro: "Costurile",
            },
          },
          {
            value: "tempo",
            label: {
              it: "Il tempo che richiede",
              en: "The time it takes",
              ro: "Timpul necesar",
            },
          },
          {
            value: "regole",
            label: {
              it: "Regole o normativa poco chiare",
              en: "Unclear rules or regulation",
              ro: "Reguli sau reglementări neclare",
            },
          },
          {
            value: "litigi",
            label: {
              it: "Il rischio di litigare",
              en: "The risk of arguments",
              ro: "Riscul de a ne certa",
            },
          },
          {
            value: "altro",
            label: {
              it: "Altro",
              en: "Other",
              ro: "Altceva",
            },
          },
        ],
      },
      {
        kind: "group",
        layout: "opts",
        input: "radio",
        name: "q11_pilota",
        label: {
          it: "Tra gennaio e marzo 2027 proveremo con alcuni gruppi un modo nuovo di decidere insieme, senza soldi veri. Ti interessa?",
          en: "Between January and March 2027 we will test a new way of deciding together with a few groups, with no real money. Interested?",
          ro: "Între ianuarie și martie 2027 vom testa, cu câteva grupuri, un mod nou de a decide împreună, fără bani reali. Te interesează?",
        },
        options: [
          {
            value: "mio_gruppo",
            label: {
              it: "Sì, con un mio gruppo",
              en: "Yes, with a group of mine",
              ro: "Da, cu un grup al meu",
            },
          },
          {
            value: "gruppo_misto",
            label: {
              it: "Sì, da solo in un gruppo misto",
              en: "Yes, on my own in a mixed group",
              ro: "Da, singur, într-un grup mixt",
            },
          },
          {
            value: "no",
            label: {
              it: "No, grazie",
              en: "No, thanks",
              ro: "Nu, mulțumesc",
            },
          },
        ],
      },
    ],
  },
  {
    legend: {
      it: "Ultime cose su di te",
      en: "A few last things about you",
      ro: "Ultimele lucruri despre tine",
    },
    blocks: [
      {
        kind: "select",
        name: "canale",
        label: {
          it: "Come sei arrivato a questa intervista?",
          en: "How did you get to this interview?",
          ro: "Cum ai ajuns la acest interviu?",
        },
        options: {
          it: [
            {
              value: "",
              label: "Scegli",
            },
            {
              value: "wa_amico",
              label: "Un amico, su WhatsApp o di persona",
            },
            {
              value: "gruppo_chat",
              label: "Un gruppo WhatsApp o Telegram",
            },
            {
              value: "facebook",
              label: "Facebook",
            },
            {
              value: "instagram",
              label: "Instagram",
            },
            {
              value: "linkedin",
              label: "LinkedIn",
            },
            {
              value: "reddit_forum",
              label: "Reddit o un forum",
            },
            {
              value: "mail",
              label: "Una mail",
            },
            {
              value: "universita",
              label: "Università o associazione",
            },
            {
              value: "altro",
              label: "Altro",
            },
          ],
          en: [
            {
              value: "",
              label: "Choose",
            },
            {
              value: "wa_amico",
              label: "A friend, on WhatsApp or in person",
            },
            {
              value: "gruppo_chat",
              label: "A WhatsApp or Telegram group",
            },
            {
              value: "facebook",
              label: "Facebook",
            },
            {
              value: "instagram",
              label: "Instagram",
            },
            {
              value: "linkedin",
              label: "LinkedIn",
            },
            {
              value: "reddit_forum",
              label: "Reddit or a forum",
            },
            {
              value: "mail",
              label: "An email",
            },
            {
              value: "universita",
              label: "University or association",
            },
            {
              value: "altro",
              label: "Other",
            },
          ],
          ro: [
            {
              value: "",
              label: "Alege",
            },
            {
              value: "wa_amico",
              label: "Un prieten, pe WhatsApp sau personal",
            },
            {
              value: "gruppo_chat",
              label: "Un grup de WhatsApp sau Telegram",
            },
            {
              value: "facebook",
              label: "Facebook",
            },
            {
              value: "instagram",
              label: "Instagram",
            },
            {
              value: "linkedin",
              label: "LinkedIn",
            },
            {
              value: "reddit_forum",
              label: "Reddit sau un forum",
            },
            {
              value: "mail",
              label: "Un e-mail",
            },
            {
              value: "universita",
              label: "Universitate sau asociație",
            },
            {
              value: "altro",
              label: "Altceva",
            },
          ],
        },
      },
      {
        kind: "row",
        blocks: [
          {
            kind: "select",
            name: "paese",
            label: {
              it: "Paese in cui vivi",
              en: "Country you live in",
              ro: "Țara în care locuiești",
            },
            countries: true,
          },
          {
            kind: "group",
            layout: "ages",
            input: "radio",
            name: "eta",
            label: {
              it: "Età",
              en: "Age",
              ro: "Vârsta",
            },
            options: [
              {
                value: "18_24",
                label: {
                  it: "18–24",
                  en: "18–24",
                  ro: "18–24",
                },
              },
              {
                value: "25_34",
                label: {
                  it: "25–34",
                  en: "25–34",
                  ro: "25–34",
                },
              },
              {
                value: "35_44",
                label: {
                  it: "35–44",
                  en: "35–44",
                  ro: "35–44",
                },
              },
              {
                value: "45_54",
                label: {
                  it: "45–54",
                  en: "45–54",
                  ro: "45–54",
                },
              },
              {
                value: "55",
                label: {
                  it: "55 o più",
                  en: "55 or more",
                  ro: "55 sau mai mult",
                },
              },
            ],
          },
        ],
      },
      {
        kind: "group",
        layout: "ages",
        input: "radio",
        name: "genere",
        label: {
          it: "Genere",
          en: "Gender",
          ro: "Gen",
        },
        options: [
          {
            value: "donna",
            label: {
              it: "Donna",
              en: "Woman",
              ro: "Femeie",
            },
          },
          {
            value: "uomo",
            label: {
              it: "Uomo",
              en: "Man",
              ro: "Bărbat",
            },
          },
          {
            value: "non_binario",
            label: {
              it: "Non mi riconosco in uno dei due",
              en: "I do not identify with either",
              ro: "Nu mă regăsesc în niciuna dintre cele două",
            },
          },
          {
            value: "non_dico",
            label: {
              it: "Preferisco non dirlo",
              en: "I prefer not to say",
              ro: "Prefer să nu spun",
            },
          },
        ],
      },
      {
        kind: "perk",
        strong: {
          it: "Importante: lascia la tua email o il tuo telefono.",
          en: "Important: leave your email or your phone number.",
          ro: "Important: lasă-ne adresa de e-mail sau numărul de telefon.",
        },
        text: {
          it: "Senza, non potremo ricontattarti per i vantaggi riservati a chi completa l'intervista: se investi già, condizioni vantaggiose al lancio; se cominci da zero, condizioni vantaggiose anche per te e un percorso passo passo per imparare a investire, con lezioni di educazione finanziaria e il supporto dell'intelligenza artificiale.",
          en: "Without them we cannot contact you about the benefits reserved for those who complete the interview: if you already invest, favourable conditions at launch; if you are starting from zero, favourable conditions for you too and a step-by-step path to learn to invest, with financial education lessons and the support of artificial intelligence.",
          ro: "Fără ele nu te putem contacta pentru avantajele rezervate celor care completează interviul: dacă investești deja, condiții avantajoase la lansare; dacă pornești de la zero, condiții avantajoase și pentru tine și un parcurs pas cu pas ca să înveți să investești, cu lecții de educație financiară și sprijinul inteligenței artificiale.",
        },
      },
      {
        kind: "field",
        type: "email",
        name: "email",
        label: {
          it: "Email",
          en: "Email",
          ro: "E-mail",
        },
        note: {
          it: "(facoltativo)",
          en: "(optional)",
          ro: "(opțional)",
        },
      },
      {
        kind: "field",
        type: "tel",
        name: "telefono",
        label: {
          it: "Telefono",
          en: "Phone",
          ro: "Telefon",
        },
        note: {
          it: "(facoltativo)",
          en: "(optional)",
          ro: "(opțional)",
        },
      },
      {
        kind: "note",
        text: {
          it: "A cosa servono: per i vantaggi riservati a chi completa l'intervista, per invitarti al gruppo pilota, se lo hai chiesto, o per una chiacchierata di 20 minuti sulle tue risposte. Non li usiamo per altro e non li cediamo a nessuno. Senza email e telefono le risposte restano anonime.",
          en: "What they are for: the benefits reserved for those who complete the interview, inviting you to the pilot group, if you asked for it, or a 20-minute chat about your answers. We do not use them for anything else and never pass them on. Without an email or phone number your answers stay anonymous.",
          ro: "La ce folosesc: pentru avantajele rezervate celor care completează interviul, pentru a te invita în grupul pilot, dacă ai cerut asta, sau pentru o discuție de 20 de minute despre răspunsurile tale. Nu le folosim pentru altceva și nu le dăm nimănui. Fără e-mail și telefon, răspunsurile rămân anonime.",
        },
      },
      {
        kind: "consent",
        text: {
          it: {
            before: "Ho almeno 18 anni e ho letto l'",
            href: ROUTES.privacy.it,
            link: "informativa privacy",
            after: ".",
          },
          en: {
            before: "I am at least 18 and have read the ",
            href: ROUTES.privacy.en,
            link: "privacy notice",
            after: ".",
          },
          ro: {
            before: "Am cel puțin 18 ani și am citit ",
            href: ROUTES.privacy.ro,
            link: "nota de confidențialitate",
            after: ".",
          },
        },
      },
    ],
  },
]

export const FIRST_STEP = 0
export const LAST_STEP = STEPS.length - 1 // eslint-disable-line no-magic-numbers

/** The number a screen shows, counting from 1. */
export const screenNumber = (step) => step + 1 // eslint-disable-line no-magic-numbers
