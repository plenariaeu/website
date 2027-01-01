// The privacy notice of the app: a draft, to be reviewed by a lawyer before the
// first users sign up. It must match what the app does (`app/supabase`).
export const APP_NOTICE = {
  en: {
    title: "App privacy notice",
    updated:
      "Draft of 1 January 2027, to be reviewed · Plenaria app, trial version",
    sections: [
      {
        heading: "Who processes the data",
        paragraphs: [
          "Gualtiero Alberto Grimaldi, founder of Plenaria, a company being incorporated: gualtiero@plenaria.eu. Once incorporated, the company will become the data controller and we will let you know.",
          "This notice covers the app. The waiting list, the interview and contacts have their own, on the site.",
        ],
      },
      {
        heading: "What data",
        paragraphs: [
          "For your account: name, email, country, language, your statement that you are at least 18, when you confirmed you had read this notice and, if you give it, your optional consent. Your password is only stored in encrypted form. If you use a passkey, we keep its public key: your fingerprint and face stay on your device.",
          "If you want, a profile photo. You crop it on your device, and we only receive the cropped version, without the data the camera adds, such as the place. We don't use it to recognise you.",
          "For what you do in groups: the groups you belong to, your theses, estimates, comments, chat messages, votes and simulated orders, with date and time.",
          "The list of your notifications in the app and whether you have read them, for 90 days. If you turn on notifications on your device, also the identifier needed to send them. Our providers also record technical data, such as the IP address, to run and protect the service.",
          "The money is pretend: we do not ask for documents, bank details, wealth or other data about your finances. Please don't write them in the chats either.",
        ],
      },
      {
        heading: "Who sees what",
        paragraphs: [
          "Members of your groups see your name, your photo if you add one, your theses, comments and messages. They see your estimate only after recording their own, and your vote only once voting closes. They don't see your order: for the group we only show totals. Your email and country are not visible to other members.",
          "People outside a group cannot read its contents. The exception is whoever runs Plenaria, when needed for operation, support or moderation.",
          "The photo has a web address that can't be guessed, and the app shows it only to you and to the members of your groups. Anyone who gets that address, for example because a member shares it, can open the photo.",
        ],
      },
      {
        heading: "Messages and moderation",
        paragraphs: [
          "Group messages are kept, and moderators can read them. They can hide a message or suspend a member. Every time a chat is opened for moderation, and every action taken, is recorded.",
        ],
      },
      {
        heading: "Why, and on what legal basis",
        paragraphs: [
          "To create your account, run the groups and send you codes, alerts and reminders: this is necessary to provide the service you ask for (Article 6(1)(b) of Regulation (EU) 2016/679, GDPR). Without these data we cannot open your account, except for the photo: it is optional, and the app works without it.",
          "To moderate chats, protect the app from abuse and check whether the method works by counting, without names, the estimates, votes, outcomes and confirmations of each proposal: this is our legitimate interest (Article 6(1)(f)). Outside the team we only share totals.",
          "To use your data in other analyses in aggregate, anonymous form, for usage statistics and for notifications on your device: only with your consent (Article 6(1)(a)). It is optional, and the app works without it.",
          "We do not use the data for advertising, we do not sell it, and we make no automated decisions with legal effects on you.",
        ],
      },
      {
        heading: "Usage statistics",
        paragraphs: [
          "Only if you agree, we use Google Analytics for Firebase to know which screens are opened and how the app is used. Until you agree, it is not loaded.",
        ],
      },
      {
        heading: "What stays on your device",
        paragraphs: [
          "The app saves on your device what it needs to work: your sign-in, your language and your choice about statistics. If you agree to statistics, Google may save an identifier of its own.",
        ],
      },
      {
        heading: "How long",
        paragraphs: [
          "For as long as you keep your account and in any case no longer than 24 months after you sign up, unless in the meantime you agree to carry on with the final service.",
          "You can change or remove your photo whenever you like, from your profile: the previous one is deleted.",
          "You can delete your account at any time, from your profile. Your name, photo, email, country and consents are deleted. Theses, estimates, messages, votes and simulated orders stay in the groups' diaries, attributed to a “former member”, so that the others can read past decisions again. If a text contains something that identifies you, write to us and we will remove it. The moderation log is kept too.",
        ],
      },
      {
        heading: "Who receives it",
        paragraphs: [
          "The providers that run the app, as data processors: Supabase (database, photos and sign-in), Netlify (publishing the app), Resend (email), Google (notifications and, if you agree, statistics) and Cloudflare (protection from bots at sign-up).",
          "The database and the photos are in the European Union. Some providers are based in the United States and may process data outside the Union: in that case transfers take place with the safeguards provided for in Chapter V of the GDPR. We give the data to no one else, unless the law requires it.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask for access, rectification, erasure, restriction and portability, and object to processing based on legitimate interest, by writing to gualtiero@plenaria.eu. You can withdraw a consent whenever you like, without affecting what was done before: you change the one on aggregate data from your profile.",
          "You can also lodge a complaint with your data protection authority; in Italy, the Garante per la protezione dei dati personali (garanteprivacy.it).",
        ],
      },
      {
        heading: "Other",
        paragraphs: [
          "The app is reserved for adults. If we make an important change to this notice, we will tell you in the app or by email before it takes effect.",
        ],
      },
    ],
  },
  it: {
    title: "Informativa privacy dell'app",
    updated:
      "Bozza del 1° gennaio 2027, da verificare · app di Plenaria, versione di prova",
    sections: [
      {
        heading: "Chi tratta i dati",
        paragraphs: [
          "Gualtiero Alberto Grimaldi, fondatore di Plenaria, società in costituzione: gualtiero@plenaria.eu. Quando la società sarà costituita diventerà titolare del trattamento e te lo comunicheremo.",
          "Questa informativa riguarda l'app. Lista d'attesa, intervista e contatti hanno la loro, sul sito.",
        ],
      },
      {
        heading: "Quali dati",
        paragraphs: [
          "Per l'account: nome, email, paese, lingua, la dichiarazione di avere almeno 18 anni, quando hai confermato di aver letto questa informativa e, se lo dai, il consenso facoltativo. La password è conservata solo in forma cifrata. Se usi una passkey, ne conserviamo la chiave pubblica: impronta e volto restano sul tuo dispositivo.",
          "Se vuoi, una foto del profilo. La ritagli sul tuo dispositivo e a noi arriva solo la versione ritagliata, senza i dati aggiunti dalla fotocamera, come il luogo dello scatto. Non la usiamo per riconoscerti.",
          "Per l'attività nei gruppi: i gruppi di cui fai parte, le tesi, le stime, i commenti, i messaggi in chat, i voti e gli ordini simulati, con data e ora.",
          "L'elenco delle tue notifiche nell'app e se le hai lette, per 90 giorni. Se attivi le notifiche sul dispositivo, anche l'identificativo che serve a inviarle. I nostri fornitori registrano anche dati tecnici, come l'indirizzo IP, per far funzionare e proteggere il servizio.",
          "Il denaro è finto: non chiediamo documenti, IBAN, patrimonio o altri dati sulla tua situazione finanziaria. Ti chiediamo di non scriverli nemmeno nelle chat.",
        ],
      },
      {
        heading: "Chi vede cosa",
        paragraphs: [
          "I membri dei tuoi gruppi vedono il tuo nome, la tua foto se la aggiungi, le tue tesi, i commenti e i messaggi. Vedono la tua stima solo dopo aver registrato la propria, e il tuo voto solo alla chiusura. Il tuo ordine non lo vedono: del gruppo mostriamo solo i totali. Email e paese non sono visibili agli altri membri.",
          "Chi non fa parte di un gruppo non può leggerne i contenuti. Fa eccezione chi gestisce Plenaria, quando serve per il funzionamento, l'assistenza o la moderazione.",
          "La foto ha un indirizzo web che non si può indovinare, e l'app la mostra solo a te e ai membri dei tuoi gruppi. Chi riceve quell'indirizzo, per esempio perché un membro lo condivide, può aprire la foto.",
        ],
      },
      {
        heading: "Messaggi e moderazione",
        paragraphs: [
          "I messaggi dei gruppi sono conservati e chi modera può leggerli. Può nascondere un messaggio o sospendere un membro. Ogni accesso alle chat per la moderazione e ogni intervento vengono registrati.",
        ],
      },
      {
        heading: "Perché, e con quale base giuridica",
        paragraphs: [
          "Per creare l'account, far funzionare i gruppi e inviarti codici, avvisi e promemoria: è necessario per darti il servizio che chiedi (art. 6, par. 1, lett. b del Regolamento UE 2016/679, GDPR). Senza questi dati non possiamo aprire l'account, tranne la foto: è facoltativa, e l'app funziona anche senza.",
          "Per moderare le chat, proteggere l'app dagli abusi e verificare se il metodo funziona contando, senza nomi, stime, voti, esiti e conferme di ogni proposta: è il nostro legittimo interesse (art. 6, par. 1, lett. f). Fuori dal team condividiamo solo i totali.",
          "Per usare i tuoi dati in altre analisi in forma aggregata e anonima, per le statistiche d'uso e per le notifiche sul dispositivo: solo con il tuo consenso (art. 6, par. 1, lett. a). È facoltativo, e l'app funziona anche senza.",
          "Non usiamo i dati per pubblicità, non li vendiamo e non prendiamo decisioni automatizzate che abbiano effetti giuridici su di te.",
        ],
      },
      {
        heading: "Statistiche d'uso",
        paragraphs: [
          "Solo se accetti, usiamo Google Analytics for Firebase per sapere quali schermate si aprono e come si usa l'app. Finché non accetti non viene caricato.",
        ],
      },
      {
        heading: "Cosa resta sul dispositivo",
        paragraphs: [
          "L'app salva sul tuo dispositivo ciò che le serve per funzionare: l'accesso, la lingua e la tua scelta sulle statistiche. Se accetti le statistiche, Google può salvare un proprio identificativo.",
        ],
      },
      {
        heading: "Per quanto tempo",
        paragraphs: [
          "Finché tieni l'account e comunque non oltre 24 mesi dalla registrazione, a meno che nel frattempo tu non accetti di continuare con il servizio definitivo.",
          "Puoi cambiare o togliere la foto quando vuoi, dal profilo: quella precedente viene eliminata.",
          "Puoi cancellare l'account in qualsiasi momento, dal profilo. Nome, foto, email, paese e consensi vengono eliminati. Tesi, stime, messaggi, voti e ordini simulati restano nel diario dei gruppi, attribuiti a un «ex membro», perché gli altri possano rileggere le decisioni prese. Se in un testo c'è qualcosa che ti identifica, scrivici e lo togliamo. Resta anche il registro della moderazione.",
        ],
      },
      {
        heading: "Chi li riceve",
        paragraphs: [
          "I fornitori che fanno funzionare l'app, come responsabili del trattamento: Supabase (database, foto e accesso), Netlify (pubblicazione dell'app), Resend (email), Google (notifiche e, se accetti, statistiche) e Cloudflare (protezione dai bot alla registrazione).",
          "Il database e le foto sono nell'Unione europea. Alcuni fornitori hanno sede negli Stati Uniti e possono trattare dati fuori dall'Unione: in quel caso i trasferimenti avvengono con le garanzie previste dal capo V del GDPR. Non diamo i dati a nessun altro, salvo obblighi di legge.",
        ],
      },
      {
        heading: "I tuoi diritti",
        paragraphs: [
          "Puoi chiedere accesso, rettifica, cancellazione, limitazione e portabilità, e opporti ai trattamenti basati sul legittimo interesse, scrivendo a gualtiero@plenaria.eu. Puoi revocare un consenso quando vuoi, senza effetti su quanto fatto prima: quello sui dati aggregati si cambia dal profilo.",
          "Puoi anche presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).",
        ],
      },
      {
        heading: "Altro",
        paragraphs: [
          "L'app è riservata ai maggiorenni. Se cambiamo questa informativa in modo importante, ti avvisiamo nell'app o via email prima che il cambiamento valga.",
        ],
      },
    ],
  },
  ro: {
    title: "Nota de confidențialitate a aplicației",
    updated:
      "Proiect din 1 ianuarie 2027, de verificat · aplicația Plenaria, versiune de probă",
    sections: [
      {
        heading: "Cine prelucrează datele",
        paragraphs: [
          "Gualtiero Alberto Grimaldi, fondatorul Plenaria, societate în curs de constituire: gualtiero@plenaria.eu. După constituire, societatea va deveni operatorul datelor și te vom anunța.",
          "Această notă se referă la aplicație. Lista de așteptare, interviul și contactele au propria notă, pe site.",
        ],
      },
      {
        heading: "Ce date",
        paragraphs: [
          "Pentru cont: numele, adresa de e-mail, țara, limba, declarația că ai cel puțin 18 ani, momentul în care ai confirmat că ai citit această notă și, dacă îl dai, consimțământul opțional. Parola este păstrată doar în formă criptată. Dacă folosești un passkey, îi păstrăm cheia publică: amprenta și fața rămân pe dispozitivul tău.",
          "Dacă vrei, o fotografie de profil. O decupezi pe dispozitivul tău, iar la noi ajunge doar versiunea decupată, fără datele adăugate de cameră, cum ar fi locul. Nu o folosim ca să te recunoaștem.",
          "Pentru activitatea în grupuri: grupurile din care faci parte, tezele, estimările, comentariile, mesajele din chat, voturile și ordinele simulate, cu data și ora.",
          "Lista notificărilor tale din aplicație și dacă le-ai citit, timp de 90 de zile. Dacă activezi notificările pe dispozitiv, și identificatorul necesar pentru a le trimite. Furnizorii noștri înregistrează și date tehnice, cum ar fi adresa IP, pentru a face serviciul să funcționeze și a-l proteja.",
          "Banii sunt fictivi: nu cerem documente, IBAN, avere sau alte date despre situația ta financiară. Te rugăm să nu le scrii nici în chat.",
        ],
      },
      {
        heading: "Cine ce vede",
        paragraphs: [
          "Membrii grupurilor tale văd numele tău, fotografia ta, dacă adaugi una, tezele, comentariile și mesajele tale. Îți văd estimarea doar după ce și-au înregistrat propria estimare, iar votul doar la închidere. Ordinul tău nu îl văd: pentru grup arătăm doar totalurile. Adresa de e-mail și țara nu sunt vizibile pentru ceilalți membri.",
          "Cine nu face parte dintr-un grup nu îi poate citi conținutul. Excepție face cine administrează Plenaria, când este necesar pentru funcționare, asistență sau moderare.",
          "Fotografia are o adresă web care nu poate fi ghicită, iar aplicația o arată doar ție și membrilor grupurilor tale. Cine primește acea adresă, de exemplu pentru că un membru o distribuie, poate deschide fotografia.",
        ],
      },
      {
        heading: "Mesaje și moderare",
        paragraphs: [
          "Mesajele grupurilor sunt păstrate, iar moderatorii le pot citi. Pot ascunde un mesaj sau suspenda un membru. Fiecare accesare a chatului pentru moderare și fiecare intervenție sunt înregistrate.",
        ],
      },
      {
        heading: "De ce și cu ce temei juridic",
        paragraphs: [
          "Ca să creăm contul, să facem grupurile să funcționeze și să îți trimitem coduri, avize și mementouri: este necesar pentru a-ți oferi serviciul cerut (art. 6 alin. (1) lit. b) din Regulamentul (UE) 2016/679, GDPR). Fără aceste date nu putem deschide contul, cu excepția fotografiei: este opțională, iar aplicația funcționează și fără ea.",
          "Ca să moderăm chatul, să protejăm aplicația de abuzuri și să verificăm dacă metoda funcționează, numărând fără nume estimările, voturile, rezultatele și confirmările fiecărei propuneri: este interesul nostru legitim (art. 6 alin. (1) lit. f)). În afara echipei comunicăm doar totalurile.",
          "Ca să folosim datele tale în alte analize, în formă agregată și anonimă, pentru statisticile de utilizare și pentru notificările pe dispozitiv: doar cu consimțământul tău (art. 6 alin. (1) lit. a)). Este opțional, iar aplicația funcționează și fără el.",
          "Nu folosim datele pentru publicitate, nu le vindem și nu luăm decizii automate cu efecte juridice asupra ta.",
        ],
      },
      {
        heading: "Statistici de utilizare",
        paragraphs: [
          "Doar dacă accepți, folosim Google Analytics for Firebase ca să știm ce ecrane se deschid și cum este folosită aplicația. Până când accepți, nu se încarcă.",
        ],
      },
      {
        heading: "Ce rămâne pe dispozitiv",
        paragraphs: [
          "Aplicația salvează pe dispozitivul tău ce îi trebuie ca să funcționeze: autentificarea, limba și alegerea ta privind statisticile. Dacă accepți statisticile, Google poate salva un identificator propriu.",
        ],
      },
      {
        heading: "Cât timp",
        paragraphs: [
          "Cât timp păstrezi contul și în orice caz nu mai mult de 24 de luni de la înregistrare, cu excepția cazului în care accepți între timp să continui cu serviciul definitiv.",
          "Îți poți schimba sau elimina fotografia oricând, din profil: cea anterioară este ștearsă.",
          "Îți poți șterge contul oricând, din profil. Numele, fotografia, adresa de e-mail, țara și consimțămintele sunt șterse. Tezele, estimările, mesajele, voturile și ordinele simulate rămân în jurnalul grupurilor, atribuite unui „fost membru”, pentru ca ceilalți să poată reciti deciziile luate. Dacă într-un text există ceva care te identifică, scrie-ne și îl eliminăm. Se păstrează și registrul de moderare.",
        ],
      },
      {
        heading: "Cine le primește",
        paragraphs: [
          "Furnizorii care fac aplicația să funcționeze, în calitate de persoane împuternicite: Supabase (baza de date, fotografiile și autentificarea), Netlify (publicarea aplicației), Resend (e-mail), Google (notificări și, dacă accepți, statistici) și Cloudflare (protecția împotriva boților la înregistrare).",
          "Baza de date și fotografiile se află în Uniunea Europeană. Unii furnizori au sediul în Statele Unite și pot prelucra date în afara Uniunii: în acest caz, transferurile se fac cu garanțiile prevăzute în capitolul V din GDPR. Nu dăm datele nimănui altcuiva, cu excepția obligațiilor legale.",
        ],
      },
      {
        heading: "Drepturile tale",
        paragraphs: [
          "Poți cere accesul, rectificarea, ștergerea, restricționarea și portabilitatea datelor și te poți opune prelucrărilor bazate pe interesul legitim, scriind la gualtiero@plenaria.eu. Îți poți retrage un consimțământ oricând, fără efecte asupra a ceea ce s-a făcut înainte: cel privind datele agregate se schimbă din profil.",
          "Poți depune și o plângere la autoritatea de protecție a datelor; în România, Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (dataprotection.ro).",
        ],
      },
      {
        heading: "Altele",
        paragraphs: [
          "Aplicația este rezervată persoanelor majore. Dacă modificăm această notă în mod important, te anunțăm în aplicație sau prin e-mail înainte ca modificarea să se aplice.",
        ],
      },
    ],
  },
}
