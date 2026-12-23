/* Alapértelmezett (német) tartalom – az admin "Alaphelyzet" gombja is ezt használja.
   Forrás: smilezentrum.hu teljes tartalma (97 oldal, 2026-12-20), a régi oldal hibái javítva.
   A magyar és angol változat: i18n.js, a részletes oldalak (kezelések, orvosok, cikkek): details.js */
window.SE_DEFAULTS = {
  meta: {
    title: "Zahnklinik Ungarn – Smile Zentrum Győr | Implantate & Zahnersatz",
    description: "Zahnklinik in Győr, 30 Minuten hinter der Grenze bei Nickelsdorf: Implantate ab 470 €, Kronen ab 210 €, eigenes Zahnlabor, 5 Jahre Garantie, deutschsprachiges Team seit 1997. Gratis Erstberatung."
  },
  notice: {
    on: true,
    text: "Weihnachtsöffnungszeiten: geschlossen vom 19.12.2026 bis 3.1.2027 – Notfälle nach telefonischer Anmeldung am 21.–23. und 28.–30. Dezember, 8–17 Uhr."
  },
  menu: [
    { label: "Über uns", href: "#ueber-uns" },
    { label: "Behandlungen", href: "#leistungen" },
    { label: "Preise", href: "#kosten" },
    { label: "Team", href: "#aerzte" },
    { label: "Ihr Aufenthalt", href: "#aufenthalt" },
    { label: "Magazin", href: "#wissen" },
    { label: "Kontakt", href: "#kontakt" }
  ],
  ui: {
    skip: "Zum Inhalt springen", menuOpen: "Menü öffnen", menuClose: "Menü schließen", noticeClose: "Hinweis schließen", lang: "Sprache",
    hotSmall: "Gratis aus Österreich", topCta: "Termin anfragen", more: "Mehr erfahren", read: "Weiterlesen", close: "Schließen",
    offer: "Kostenloses Angebot", call: "Anrufen", watch: "Video ansehen",
    atUs: "bei uns", saveLbl: "Ihre Ersparnis ca.", ourPrice: "Ihre Behandlung bei uns", saveChip: "{s} günstiger · −{p} %", upTo: "Bis zu {s} günstiger als in der Schweiz.", avg: "Durchschnitt", us: "Smile Zentrum Győr",
    pct: "Das sind rund {p} % weniger als {land}.", choose: "Wählen Sie mindestens eine Behandlung.",
    lands: { at: "Österreich", de: "Deutschland", ch: "Schweiz" }, landIn: { at: "in Österreich", de: "in Deutschland", ch: "in der Schweiz" },
    landGroup: "Vergleichsland", less: "weniger", plus: "mehr",
    calcMsg: "Ich interessiere mich für: {list}. Bitte senden Sie mir ein genaues Angebot.",
    filterGroup: "Fachgebiet filtern", portrait: "Porträt", since: "Im Smile Zentrum seit {y}",
    prevRev: "Vorherige Bewertung", nextRev: "Nächste Bewertung", revOrig: "",
    compare: "Vergleichsangebot anfordern", faqMore: "Ihre Frage ist nicht dabei? Rufen Sie uns gebührenfrei an oder <a href=\"#kontakt\">schreiben Sie uns</a>.",
    free: "gebührenfrei", hu: "Ungarn", huRate: "Normaltarif", email: "E-Mail", addr: "Adresse", phoneHrs: "Telefonisch erreichbar", route: "Route in Google Maps planen",
    clinic: "Klinik", contactH: "Kontakt", legal: "Rechtliches", imprint: "Impressum", privacy: "Datenschutz", login: "Login",
    impText: "Firmenbuchnummer, Steuernummer und die zuständige Kammer werden vor der Veröffentlichung ergänzt. Die ausführliche Datenschutzerklärung (DSGVO) erscheint ebenfalls hier.",
    mapBorder: "Grenze AT | HU", mapCap: "Grenze → Smile Zentrum<br>über die Autobahn M1", mapTime: "≈ 30 Min.",
    perNight: "pro Nacht inkl. Frühstück", single: "Einzelzimmer", double: "Doppelzimmer", toClinic: "zur Klinik",
    navSub: { geschichte: "Geschichte", labor: "Zahnlabor", galerie: "Fotogalerie", videos: "Videos", behandlungen: "Behandlungen", ablauf: "Ablauf", garantie: "Garantie", sparrechner: "Sparrechner", preise: "Preisliste", team: "Ärzteteam", stimmen: "Bewertungen", anreise: "Anreise", unterkunft: "Unterkunft", gyor: "Győr", magazin: "Magazin", ratgeber: "Blog", faq: "Häufige Fragen" },
    legUs: "Preis bei uns", legSave: "Ihre Ersparnis", legLine: "Vergleichslinie: unser Preis",
    openYes: "Jetzt erreichbar", openTill: "Heute bis {h} Uhr · gebührenfrei anrufen", openNo: "Gerade geschlossen", openNext: "Mo–Fr 8–18 Uhr · gern rufen wir Sie zurück", openHol: "Weihnachtspause", openHolT: "Notfälle bitte telefonisch anmelden", whatsapp: "WhatsApp schreiben", stayWeb: "Website", stayMap: "Karte", stayBook: "Zimmer telefonisch anfragen", stayMsg: "Bitte reservieren Sie mir ein Zimmer: {n}. Anreise am: ",
    mbarCall: "Gratis anrufen", mbarOffer: "Angebot", guarantee: "5 Jahre Garantie",
    form: {
      title: "Ihre Anfrage", legend: "Worum geht es?",
      topics: ["Kostenloses Angebot", "Rückruf", "Erstberatung", "Frage"],
      name: "Name", contact: "Telefon oder E-Mail", when: "Wann dürfen wir Sie zurückrufen?",
      whenOpts: ["Egal – wann es passt", "9:00 – 12:00 Uhr", "12:00 – 14:00 Uhr", "14:00 – 17:00 Uhr", "Nach 17:00 Uhr"],
      msg: "Ihre Nachricht", msgPh: "z. B. Mir fehlen zwei Backenzähne, ich habe einen Kostenplan aus Österreich …", wish: "Rückruf"
    },
    msgs: {
      missing: "Bitte geben Sie Ihren Namen, Ihre Telefonnummer oder E-Mail und eine kurze Nachricht an.",
      sending: "Wird gesendet …",
      ok: "Vielen Dank! Wir haben Ihre Anfrage erhalten und melden uns in Kürze.",
      err: "Das Senden hat leider nicht geklappt. Bitte rufen Sie uns gebührenfrei an."
    },
    quiz: { step: "Frage {n} von {t}", next: "Weiter", back: "Zurück", restart: "Neu starten", send: "Ergebnis an das Team senden", msgIntro: "Mein Implantat-Check:" }
  },
  hero: {
    kicker: "Zahnklinik in Győr, Ungarn",
    title: "Ihre Zahnklinik in Ungarn – 30 Minuten nach der Grenze.",
    text: "Qualitativ hochwertige, professionelle zahnärztliche Versorgung zu erschwinglichen Preisen – ausgerichtet auf Patienten aus dem deutschsprachigen Raum. Sorgfältige Beratung, ein Behandlungsplan nach Ihren Wünschen, Zahnersatz aus dem eigenen Labor und 5 Jahre Garantie.",
    btn: "Kostenloses Angebot",
    btn2: "Ersparnis berechnen",
    img: "assets/foto/lounge.webp",
    alt: "Wartebereich des Smile Zentrums mit Glasdach, türkisen Sesseln und Pflanzen",
    img2: "assets/foto/haus.webp",
    alt2: "Das zweistöckige Klinikgebäude des Smile Zentrums in Győr mit Vorplatz",
    route: "Grenze Nickelsdorf → Smile Zentrum",
    routeTime: "ca. 30 Min.",
    stats: [
      { n: "11", l: "eigene Zahntechniker" },
      { n: "12", l: "Behandlungsräume" },
      { n: "5 Jahre", l: "Garantie auf Zahnersatz" },
      { n: "4,9 / 5", l: "Bewertung unserer Patienten" }
    ]
  },
  usp: [
    "Deutschsprachige Betreuung",
    "Eigenes Zahnlabor mit 11 Zahntechnikern",
    "5 Jahre Garantie",
    "Kostenloser Flughafentransfer",
    "Gleicher Kassenzuschuss wie zu Hause",
    "Implantate von Nobel Biocare, Camlog und Cortex"
  ],
  partners: {
    label: "Materialien und Implantate unserer Partner",
    items: ["Nobel Biocare", "Camlog", "Ivoclar", "Geistlich Bio-Oss", "3Shape", "KaVo", "Zirkonzahn", "Kuraray Noritake"]
  },
  calc: {
    kicker: "Sparrechner",
    title: "Wie viel sparen Sie bei einer Zahnbehandlung in Ungarn?",
    text: "Finden Sie heraus, wie viel günstiger die Preise bei uns im Vergleich zu Österreich, Deutschland und der Schweiz sind. Wählen Sie dazu Behandlung und Anzahl.",
    note: "Richtwerte inklusive Material, Labor und Honorar. Ihr verbindliches Angebot erhalten Sie nach der kostenlosen Erstuntersuchung oder anhand Ihres Röntgenbildes.",
    btn: "Genaues Angebot anfordern",
    items: [
      { name: "Zahnimplantat", hu: 470, at: 900, de: 1380, ch: 1750, qty: 1 },
      { name: "Metallkeramikkrone", hu: 210, at: 380, de: 500, ch: 780, qty: 0 },
      { name: "Zirkonkrone", hu: 370, at: 660, de: 830, ch: 1250, qty: 2 },
      { name: "3-gliedrige Metallkeramikbrücke", hu: 630, at: 1140, de: 1500, ch: 2340, qty: 0 },
      { name: "3-gliedrige Zirkonbrücke", hu: 1110, at: 1980, de: 2490, ch: 3750, qty: 0 },
      { name: "Teleskopkrone", hu: 340, at: 690, de: 850, ch: 1300, qty: 0 }
    ]
  },
  quiz: {
    kicker: "Implantat-Check",
    title: "Benötigen Sie Implantate?",
    text: "Wenn es darum geht, fehlende Zähne zu ersetzen, bieten Implantate die modernste Lösung. Beantworten Sie fünf kurze Fragen – unser deutschsprachiges Team meldet sich innerhalb eines Werktages mit einer ersten Einschätzung.",
    done: "Danke! Mit Ihren Antworten können wir Ihre Situation schon gut einschätzen. Senden Sie sie uns – wir melden uns bei Ihnen.",
    items: [
      { q: "Wie viele Zähne fehlen Ihnen derzeit?", a: ["Alle Zähne", "Mehr als 6 Zähne", "3 bis 6 Zähne", "Weniger als 3 Zähne"] },
      { q: "Was hält Sie bisher von einer Implantatbehandlung ab?", a: ["Die Kosten", "Angst vor dem Eingriff", "Ich weiß nicht, ob Implantate bei mir möglich sind", "Ich hatte bisher keine Zeit"] },
      { q: "Tragen Sie derzeit Zahnersatz?", a: ["Implantate", "Brücken oder Kronen", "Teil- oder Vollprothese", "Keinen Zahnersatz"] },
      { q: "Seit wann besteht Ihr Zahnproblem?", a: ["Unter 6 Monate", "6–12 Monate", "1–3 Jahre", "Über 3 Jahre"] },
      { q: "Wann möchten Sie Ihre Behandlung beginnen?", a: ["Innerhalb eines Monats", "In 1–3 Monaten", "In 3–6 Monaten", "Noch unklar"] }
    ]
  },
  services: {
    kicker: "Behandlungen",
    title: "Zahnbehandlungen",
    text: "Wir bieten Ihnen ein umfassendes Behandlungsspektrum – von der Zahnsteinentfernung bis zu festen Zähnen mit All-on-4.",
    items: [
      { key: "implantate", title: "Zahnimplantate", text: "Vier erfahrene Implantologen, 3D-CT-Planung, Sofortimplantation – mit Implantaten von Nobel Biocare, Camlog und Cortex.", price: "ab 470 €", img: "assets/foto/behandlung.webp", alt: "Implantologe und Assistentin bei einer Behandlung im Smile Zentrum" },
      { key: "kronen", title: "Kronen & Brücken", text: "Metallkeramik oder Vollzirkon, präzise gefertigt in unserem eigenen Zahnlabor – Brücken oft in einer Woche fertig.", price: "ab 210 €", img: "assets/foto/labor.webp", alt: "Zahntechnikerin bearbeitet eine Krone im hauseigenen Labor" },
      { key: "allon4", title: "All-on-4", text: "Feste Zähne auf vier Implantaten – provisorisch schon nach 24 Stunden, oft ohne Knochenaufbau.", price: "ab 7.500 € / Kiefer" },
      { key: "veneers", title: "Veneers", text: "Hauchdünne Keramikschalen aus dem eigenen Labor für Form, Farbe und kleine Lücken.", price: "450 € / Zahn" },
      { key: "bleaching", title: "Bleaching", text: "Biolase Laser-Bleaching oder Philips ZOOM! – mehrere Farbstufen heller in rund einer Stunde.", price: "ab 240 € / Kiefer" },
      { key: "aligner", title: "Nuvola Aligner", text: "Unsichtbare Zahnspange aus Italien – Ihr Ergebnis sehen Sie vorab in 3D.", price: "ab 1.490 €" },
      { key: "knochen", title: "Knochenaufbau & Sinuslift", text: "Mit Geistlich Bio-Oss, meist in derselben Sitzung wie die Implantation.", price: "ab 270 €" },
      { key: "chirurgie", title: "Kieferchirurgie", text: "Kürettage, Wurzelspitzenresektion und operative Zahnentfernung – schonend und schmerzfrei.", price: "auf Anfrage" },
      { key: "teleskop", title: "Teleskop­prothese", text: "Herausnehmbar, aber fest – ohne sichtbare Klammern, in etwa 8 Arbeitstagen fertig.", price: "ab 1.230 €" },
      { key: "geschiebe", title: "Geschiebe­prothese", text: "Kombinierter Zahnersatz aus fester Brücke und klammerfreier Teilprothese.", price: "auf Anfrage" },
      { key: "steg", title: "Stegprothese", text: "Prothese auf vier Implantaten mit Steg – gaumenfrei und sicher im Halt.", price: "auf Anfrage" },
      { key: "verschleiss", title: "Abgenutzte Zähne", text: "Zahnlänge, Form und Biss wiederherstellen – so substanzschonend wie möglich.", price: "nach Befund" },
      { key: "fuellungen", title: "Füllungen & Inlays", text: "Zahnfarbene Komposit- und Keramik-Inlays, die Ihre eigenen Zähne erhalten.", price: "auf Anfrage" },
      { key: "prophylaxe", title: "Zahnstein­entfernung", text: "Ultraschall, Air-Flow und Politur in 30–45 Minuten – schmerzlos.", price: "ab 40 €" }
    ]
  },
  lab: {
    kicker: "Eigenes Zahnlabor",
    title: "Zahntechnisches Labor im Haus",
    text: "Seit dem Jahr 2000 fertigen unsere 11 Zahntechniker – im Durchschnitt mit über 15 Jahren Erfahrung – Kronen, Brücken und Prothesen direkt im Haus. Arzt und Techniker stimmen Farbe und Form täglich auf kurzem Weg ab. Zirkon-Gerüste entstehen per CAD/CAM, und Sie sparen sich zusätzliche Reisen.",
    img: "assets/foto/labor-2.webp", alt: "Zahntechnikerin am Arbeitsplatz im Labor des Smile Zentrums",
    img2: "assets/foto/labor-3.webp", alt2: "Zahntechniker bei der digitalen Planung im Labor",
    points: [
      "Digitale Abformung mit dem 3Shape TRIOS 3 – ohne Abdrucklöffel",
      "CAD/CAM-Fertigung von Zirkon und Metallkeramik",
      "Reparaturen, Provisorien und Aufbissschienen im Haus"
    ]
  },
  journey: {
    kicker: "Ablauf",
    title: "Neu bei uns? So läuft Ihre Behandlung ab",
    steps: [
      { title: "Angebot anfordern", text: "Schicken Sie uns Ihren Heil- und Kostenplan oder ein aktuelles Röntgenbild – Sie erhalten ein richtunggebendes Angebot." },
      { title: "Gratis Erstberatung", text: "Untersuchung, Röntgen und ein persönlicher Behandlungsplan. Auf Wunsch beginnen wir noch am selben Tag." },
      { title: "Behandlung in Győr", text: "Feste Ärztin oder fester Arzt, deutschsprachige Betreuung. Wir buchen Ihnen gern ein Zimmer in unserer Partnerpension." },
      { title: "Garantie & Nachsorge", text: "Sie erhalten einen Garantieschein über 5 Jahre. Ihre Rechnung reichen Sie wie gewohnt bei Ihrer Kasse ein." }
    ],
    docsTitle: "Für Ihren ersten Termin",
    docs: ["Allergiepass (falls vorhanden)", "Liste Ihrer Medikamente", "Bei Blutverdünnern: Bestätigung Ihres Hausarztes", "Aktuelles Röntgenbild oder 3D-CT (falls vorhanden)"],
    pdf: "Anamnesebogen (PDF)",
    pdfUrl: "https://smilezentrum.hu/wp-content/uploads/2026/01/Anamnesebogen-2026.pdf",
    pdfNote: "Vorab zu Hause ausfüllen und mitbringen – so sparen Sie Wartezeit."
  },
  guarantee: {
    kicker: "Garantie",
    title: "5 Jahre Garantie",
    text: "Am Ende Ihrer Behandlung erhalten Sie einen Garantieschein. Er bestätigt, dass für Ihren Zahnersatz nur weltweit anerkannte Materialien verwendet wurden, und gilt 5 Jahre für alle im Labor gefertigten Zahnersätze und die bei uns eingesetzten Implantate.",
    condTitle: "Voraussetzungen",
    cond: ["Gute Mundhygiene", "Befolgung der zahnärztlichen Anweisungen", "Sachgemäße Pflege des Zahnersatzes", "Vollständige Bezahlung der Behandlung", "Einhaltung der Kontrolltermine"],
    ctrlTitle: "Kontrolltermine",
    ctrl: ["Implantatgetragener Zahnersatz: erste Kontrolle innerhalb von 6 Monaten", "Anderer Zahnersatz: erste Kontrolle nach 12 Monaten", "Danach jeweils innerhalb von 12 Monaten"]
  },
  travel: {
    kicker: "Anreise",
    title: "Günstige Lage, einfache Anfahrt",
    text: "Sie können uns sowohl mit dem Auto als auch mit dem Zug oder Flugzeug ganz einfach erreichen.",
    photo: "assets/foto/haus.webp", photoAlt: "Das zweistöckige Gebäude des Smile Zentrums mit Vorplatz und Parkplätzen",
    photoCap: "Bálint Mihály utca 121 – kostenlose Parkplätze direkt im Hof",
    timesTitle: "Fahrzeit bis zu uns",
    timesNote: "Richtwerte mit dem Auto, ohne Stau.",
    times: [
      { from: "Grenze Nickelsdorf", km: "50 km", t: "ca. 30 Min." },
      { from: "Bratislava", km: "85 km", t: "ca. 1 Std." },
      { from: "Wien", km: "120 km", t: "ca. 1 Std. 15 Min." }
    ],
    gps: "GPS: 47° 40′ 43.5″ N, 17° 36′ 57.8″ E",
    tabs: [
      { label: "Mit dem Auto", title: "Ab Nickelsdorf ca. 30 Minuten", text: "Über die Autobahn M1 bis zur Abfahrt „Sopron, Csorna, Győr“, dann Richtung Győr-Centrum. Bei der dritten Ampel links in die Kossuth Lajos utca, nach dem Lidl zweimal rechts (Selyem utca, Bálint Mihály utca). Kostenlose Parkplätze im Hof.", tip: "Tipp: Die Komitats-Vignette für Győr-Moson-Sopron reicht oft aus und ist günstiger als die Landesvignette." },
      { label: "Mit der Bahn", title: "Bahnhof Győr – 5 Minuten mit dem Taxi", text: "Direkte Züge aus Wien und Budapest. Vom Bahnhof Győr bringt Sie ein Taxi in etwa 5 Minuten für ca. 8–10 € zu uns.", tip: "Als Zielbahnhof „Győr“ eingeben." },
      { label: "Mit dem Flugzeug", title: "Kostenloser Transfer vom Flughafen", text: "Sie landen in Wien, Budapest oder Bratislava? Wir holen Sie kostenlos ab und bringen Sie wieder zurück. Bitte zuerst den Termin vereinbaren, dann den Flug buchen und uns Flugnummer und Zeiten schicken.", tip: "Transfer gilt für Wien, Budapest und Bratislava." }
    ]
  },
  stay: {
    kicker: "Übernachten",
    title: "Übernachtungstipps",
    text: "Wir buchen Ihnen gern ein Zimmer – in unserer Partnerpension oder einer Unterkunft Ihrer Wahl. Rufen Sie uns dazu einfach gebührenfrei an. Die Preise sind Angaben der Unterkünfte und können sich ändern.",
    items: [
      { name: "Pension Relax", addr: "Rába utca 60, 9025 Győr", dist: "6–7 Gehminuten", text: "Direkt an der Raab, 2019 renoviert: 12 klimatisierte Zimmer, reichhaltiges Frühstück, geschlossener Gratis-Parkplatz, große Hofterrasse.", single: "60 €", double: "70 €", url: "http://www.relaxpanzio.hu", img: "assets/foto/hotel-relax.webp", alt: "Zimmer der Pension Relax in Győr" },
      { name: "Hotel ICON", addr: "Radó sétány 1, 9025 Győr", dist: "Stadtzentrum, Radó-Insel", text: "Ruhige Lage auf der Radó-Insel, Zimmer teils mit Balkon, gemütliches Restaurant im Haus.", single: "ab 59 €", double: "ab 69 €", url: "https://icongyor.com/hotel/", img: "assets/foto/hotel-icon.webp", alt: "Zimmer im Hotel ICON auf der Radó-Insel" },
      { name: "Hotel Famulus", addr: "Budai út 4–6, 9024 Győr", dist: "ca. 3 km", text: "4-Sterne-Hotel neben dem Einkaufszentrum Árkád, Restaurant Podium mit internationaler Küche.", single: "ab 95 €", double: "ab 95 €", url: "https://famulushotel.hu/", img: "assets/foto/hotel-famulus.webp", alt: "Lobby des Hotels Famulus in Győr" }
    ]
  },
  team: {
    kicker: "Ärzteteam",
    title: "Wir stellen Ihnen das Team Ihrer Zahnklinik vor",
    text: "Unsere Zahnärzte sind ein eingespieltes, hochprofessionelles und erfahrenes Team. Arzt und Patient begrüßen sich bei uns auch nach Jahren noch wie alte Bekannte.",
    filters: [
      { key: "alle", label: "Alle" },
      { key: "impl", label: "Implantologie" },
      { key: "chir", label: "Kieferchirurgie" },
      { key: "aest", label: "Ästhetik" },
      { key: "proth", label: "Prothetik" }
    ],
    items: [
      { key: "banhidi", name: "Dr. Balázs Bánhidi", role: "Implantologe, Fachzahnarzt für Mund-Kieferchirurgie, Prothetik", tags: "impl chir proth", img: "assets/foto/dr-banhidi.webp" },
      { key: "kover", name: "Dr. Balázs Kövér", role: "Implantologe, Fachzahnarzt für Mund-Kieferchirurgie, Prothetik", tags: "impl chir proth", img: "assets/foto/dr-kover.webp" },
      { key: "kiss", name: "Dr. Bence Kiss", role: "Implantologe, Fachzahnarzt, ästhetische Zahnheilkunde, Prothetik", tags: "impl aest proth", img: "assets/foto/dr-kiss.webp" },
      { key: "gulyas", name: "Dr. Ádám Gulyás", role: "Implantologe, Fachzahnarzt", tags: "impl", img: "assets/foto/dr-gulyas.webp" },
      { key: "gaspar", name: "Dr. Hella Gáspár", role: "Fachzahnärztin, ästhetische Zahnheilkunde, Prothetik", tags: "aest proth", img: "assets/foto/dr-gaspar.webp" },
      { key: "bereczki", name: "Dr. Katalin Bereczki", role: "Fachzahnärztin, ästhetische Zahnheilkunde, Prothetik", tags: "aest proth", img: "assets/foto/dr-bereczki.webp" },
      { key: "nagy", name: "Dr. Zsuzsanna Nagy", role: "Fachzahnärztin, ästhetische Zahnheilkunde, Prothetik", tags: "aest proth", img: "assets/foto/dr-nagy.webp" },
      { key: "hargitai", name: "Dr. Máté Hargitai", role: "Fachzahnarzt, Ästhetik & mikroskopische Endodontie", tags: "aest", img: "assets/foto/dr-hargitai.webp" },
      { key: "brasnyo", name: "Dr. Annamária Brasnyó", role: "Fachzahnärztin, ästhetische Zahnheilkunde", tags: "aest", img: "assets/foto/dr-brasnyo.webp" },
      { key: "opra", name: "Dr. Zsuzsanna Opra", role: "Fachzahnärztin, ästhetische Zahnheilkunde", tags: "aest", img: "assets/foto/dr-opra.webp" }
    ]
  },
  story: {
    kicker: "Über uns",
    title: "Unsere Geschichte",
    img: "assets/foto/haus-2.webp", alt: "Das Smile Zentrum in der Bálint Mihály utca 121 in Győr",
    items: [
      { year: "1997", text: "Eröffnung im Frühjahr in einem Familienhaus in Győr – mit einem Team aus acht Personen. Dr. Hella Gáspár ist von Anfang an dabei." },
      { year: "2000", text: "Gründung des eigenen Zahnlabors für hochwertigen Zahnersatz in kurzer Zeit." },
      { year: "2006", text: "Umzug in das neue, zweistöckige Klinikgebäude in der Bálint Mihály utca 121 – nahe der Autobahn und der Altstadt." },
      { year: "Heute", text: "Zwölf Behandlungsräume, Panorama-Röntgen, 3D-Computertomographie und digitale Abformung." }
    ]
  },
  gallery: {
    kicker: "Fotogalerie",
    title: "Unser Team erwartet Sie in einer angenehmen, freundlichen Atmosphäre",
    text: "Mit modern ausgestatteten Sprechzimmern und einem gemütlichen Aufenthaltsbereich.",
    items: [
      { img: "assets/foto/lounge-2.webp", alt: "Lounge im Erdgeschoss mit Glasboden und türkisen Sesseln" },
      { img: "assets/foto/empfang.webp", alt: "Empfangstheke des Smile Zentrums" },
      { img: "assets/foto/behandlung-6.webp", alt: "Behandlung mit drei Mitarbeiterinnen im Behandlungsraum" },
      { img: "assets/foto/raum-3.webp", alt: "Moderner Behandlungsstuhl in hellem Raum" },
      { img: "assets/foto/ct.webp", alt: "Aufnahme im 3D-Computertomographen" },
      { img: "assets/foto/lounge-5.webp", alt: "Sitzecke mit Informationsmaterial" },
      { img: "assets/foto/behandlung-7.webp", alt: "Behandlung mit dem Röntgenbild im Blick am Bildschirm" },
      { img: "assets/foto/beratung.webp", alt: "Persönliches Beratungsgespräch in der Lounge" },
      { img: "assets/foto/haus-4.webp", alt: "Außenansicht der Klinik mit Garten" }
    ]
  },
  videos: {
    kicker: "Videos",
    title: "Videogalerie",
    items: [
      { id: "jN-ZE-fPX-I", title: "Flug durch unsere Behandlungsräume" },
      { id: "QW-P0sDE344", title: "Unser klinikeigenes Zahnlabor" },
      { id: "EaX33CIBKFw", title: "Patienten erzählen über ihre Erfahrungen" },
      { id: "4JE26VCREak", title: "Smile Zentrum klärt auf: Implantation" },
      { id: "rocdDyjeyq4", title: "Metallkeramik vs. Zirkonium" },
      { id: "ONOa940zyn8", title: "Moderne Diagnostikmethoden" },
      { id: "nHHp9qqy8gY", title: "Bleaching – Fragen und Fakten" },
      { id: "2GSKoEnm6hU", title: "Warum professionelle Zahnreinigung?" },
      { id: "lVjfLJV3_p8", title: "Die Anreise eines Zahnpatienten" },
      { id: "kKZ4_WfuNdY", title: "Zahnklinik und Sightseeing in Győr" }
    ],
    more: "Alle Videos auf YouTube"
  },
  reviews: {
    kicker: "Patientenstimmen",
    title: "Unsere Bewertungen sprechen für sich",
    items: [
      { text: "Super tolle nette Assistentinnen und Ärzte. Sprechen alle sehr gut Deutsch. Ich bin eine starke Angst-Patientin, aber auch diese Angst haben sie mir mit sehr viel Geduld und Fingerspitzengefühl genommen. Die Preise sind wirklich günstig, aber trotzdem tolles Material und saubere Arbeit. Vielen Dank, dass ihr mir mein Selbstbewusstsein wiedergegeben habt.", name: "Jennifer Meltzer", doc: "Patientin von Dr. Annamária Brasnyó" },
      { text: "Schon beim Erstgespräch hatte ich den Eindruck, hier in guten Händen zu sein, was sich beim Eingriff (Implantate und Sinuslift) nur noch bestätigt hat. Es verlief alles reibungslos und sehr professionell. Was die Nachbetreuung angeht, sie könnte besser nicht sein.", name: "Manuela Stegmann", doc: "Patientin von Dr. Zsuzsanna Opra" },
      { text: "Meine Frau und ich sind schon seit Jahren im Smile Zentrum Patienten und immer wieder überrascht, wie ein Termin ohne Wartezeit eingehalten wird. Das gesamte Team ist sehr kompetent und freundlich.", name: "Klaus Unterlechner", doc: "Patient von Dr. Hella Gáspár" },
      { text: "Beste ZahnärztInnen, beste Betreuung ever. Alles in allem eine Betreuung, die ich in Wien nicht annähernd erfahren habe. Meine Empfehlung aus vollem Herz und Verstand!", name: "Valentina Stone", doc: "Patientin von Dr. Katalin Bereczki" },
      { text: "Tolles qualifiziertes Ärzteteam. Material und Behandlung erstklassig. Preis ok. Alle neuen Kronen super angepasst.", name: "Günther Palaver", doc: "Patient von Dr. Zsuzsanna Opra" },
      { text: "Meine erste Behandlung liegt mittlerweile neun Jahre zurück, und es verlief alles zu meinem besten Empfinden. Ich kann das Ärzteteam und ihre Assistentinnen mit bestem Gewissen empfehlen.", name: "Johann Polessnig", doc: "Patient von Dr. Balázs Kövér" },
      { text: "Hatte mir heuer im Sommer alle Zähne machen lassen und, da ich in Tirol immer schlechte Erfahrungen gemacht hatte, auch große Angst. Aber alle waren mehr als freundlich und haben mir meine Angst genommen. Es ist eine Reise wert!", name: "Lena Santeler", doc: "Patientin von Dr. Zsuzsanna Opra" },
      { text: "Freundliches, hilfsbereites Personal! Angenehmes Ambiente! Absolute Termintreue. Sehr gute ärztliche Beratung und kostengünstige Behandlung!", name: "Hans L.", doc: "Patient von Dr. Annamária Brasnyó" },
      { text: "Wir fahren immer zu dritt, und die freundlichen Damen schaffen es immer, uns einen Termin am gleichen Tag, zur gleichen Uhrzeit und für jeden bei der gleichen Ärztin oder dem gleichen Arzt zu organisieren.", name: "Wolfgang Bartik", doc: "Patient von Dr. Zsuzsanna Opra" },
      { text: "Von der Rezeption bis zum Implantat: Alles klappt perfekt. Die Mitarbeiter und Ärzte sind super freundlich und alle sprechen perfekt Deutsch.", name: "Karl Exler", doc: "Patient von Dr. Annamária Brasnyó" },
      { text: "Die Ärzte hier sind sehr gut ausgebildet und professionell. Immer alle sehr freundlich und alle können sehr gut Deutsch. Komme schon seit 16 Jahren her.", name: "Edith Luritzhofer", doc: "Patientin von Dr. Hella Gáspár" },
      { text: "Schnelle Terminvergabe, super nettes Team, immer freundlich! Kurze Wartezeit. Gute Aufklärung über die bevorstehende Behandlung. Vielen Dank an das gesamte Team!", name: "Astrid Schuster", doc: "Patientin von Dr. Zsuzsanna Nagy" },
      { text: "Dr. Kövér hat ein breites Fachgebiet. Ich habe mir ein Zahnimplantat von ihm einsetzen lassen. Bin zufrieden und finde, dass er ein guter und vertrauenswürdiger Zahnarzt ist.", name: "Edith Koberner", doc: "Patientin von Dr. Balázs Kövér" },
      { text: "Es war wirklich ein angenehmes Gefühl, bei einem Zahnarzt zu sein. Ich habe immer große Angst vor dem Zahnarzt, aber sie nehmen dir die Angst. Preis-Leistung ist top, immer wieder gerne.", name: "Daniel Bubalo", doc: "Patient von Dr. Balázs Bánhidi" },
      { text: "Dr. Bánhidi und sein Team machen auf mich einen sehr professionellen Eindruck. Es klingt etwas skurril, aber ich fahre gerne zu Smile, weil dort nette Leute sind.", name: "Peter Gallhofer", doc: "Patient von Dr. Balázs Bánhidi" },
      { text: "Bin seit 2017 Patient und war immer sehr zufrieden. Man fühlt sich rundherum wohl.", name: "Matthias Hauser", doc: "Patient von Dr. Balázs Bánhidi" },
      { text: "Sehr freundlich und kompetent! Unkompliziert! Saubere Zahnklinik!", name: "Marcello Scuderia", doc: "Patient von Dr. Annamária Brasnyó" },
      { text: "Danke für den liebevollen Empfang und für die professionelle Behandlung. Sehr zu empfehlen!", name: "Elisabeth Wolschlager", doc: "Patientin von Dr. Balázs Kövér" }
    ]
  },
  prices: {
    kicker: "Preise",
    title: "Preisliste",
    text: "Alle Preise inklusive Material- und Laborkosten sowie zahnärztlichem Honorar.",
    note: "Sie haben bereits einen Kostenplan aus Österreich, Deutschland oder der Schweiz? Schicken Sie ihn uns – wir erstellen Ihnen ein Vergleichsangebot.",
    groups: [
      { title: "Diagnose & Vorsorge", items: [
        { name: "Voruntersuchung & Kostenvoranschlag", price: "gratis" },
        { name: "Digitale Panorama-Röntgenaufnahme", price: "55 €" },
        { name: "Professionelle Zahnsteinentfernung", price: "ab 40 €" }
      ] },
      { title: "Implantologie", items: [
        { name: "Zahnimplantat", price: "ab 470 €" },
        { name: "Implantat inklusive Krone", price: "ab 930 €" },
        { name: "Knochenaufbau", price: "270 – 470 €" },
        { name: "Sinuslift", price: "470 – 890 €" },
        { name: "All-on-4 (pro Kiefer)", price: "ab 7.500 €" },
        { name: "All-on-6 (pro Kiefer)", price: "ab 11.250 €" }
      ] },
      { title: "Kronen, Brücken & Zahnersatz", items: [
        { name: "Metallkeramikkrone", price: "ab 210 €" },
        { name: "Zirkonkrone", price: "ab 370 €" },
        { name: "3-gliedrige Metallkeramikbrücke", price: "ab 630 €" },
        { name: "3-gliedrige Zirkonbrücke", price: "ab 1.110 €" },
        { name: "Teleskopkrone", price: "ab 340 €" },
        { name: "Teleskopprothese", price: "ab 1.230 €" }
      ] },
      { title: "Ästhetik", items: [
        { name: "Keramik-Veneer (pro Zahn)", price: "450 €" },
        { name: "Biolase Laser-Bleaching (pro Kiefer)", price: "240 €" },
        { name: "Philips ZOOM! Bleaching (beide Kiefer)", price: "480 €" },
        { name: "Nuvola Aligner – leichte Korrektur", price: "ab 1.490 €" },
        { name: "Nuvola Aligner – komplexe Korrektur", price: "ab 4.100 €" },
        { name: "Aligner-Diagnose & 3D-Planung", price: "ab 400 €" }
      ] }
    ]
  },
  gyor: {
    kicker: "Győr",
    title: "Győr – die Stadt der Begegnungen",
    text: "Győr liegt auf halbem Weg zwischen Wien und Budapest – mit barocker Altstadt, Thermalbad und guter Küche. Unsere Tipps für die Zeit zwischen den Terminen:",
    items: [
      { key: "stadt", title: "Győr – die Stadt der Begegnungen", text: "Geschichte, Feste und das industrielle Erbe der größten Stadt Westungarns.", img: "assets/foto/gyor-stadt.webp", alt: "Blick über die Altstadt von Győr" },
      { key: "spaziergang", title: "Spaziergang zur Altstadt", text: "Vom Smile Zentrum entlang der Raab bis zur Basilika – mit allen Sehenswürdigkeiten.", img: "assets/foto/gyor-rado.webp", alt: "Die Raab und die Radó-Insel in Győr" },
      { key: "tipps", title: "Insider-Tipps", text: "Vom Zoo über die Markthalle bis zum Thermalbad und stylischen Restaurant.", img: "assets/foto/gyor-markthalle.webp", alt: "Händler in der Markthalle von Győr" },
      { key: "ausflug", title: "Ausflüge in die Umgebung", text: "Pannonhalma, Tata, Zirc und Nagycenk – Kurztrips rund um Győr.", img: "assets/foto/gyor-ausflug.webp", alt: "Die Erzabtei Pannonhalma auf dem Hügel" }
    ]
  },
  blog: {
    kicker: "Ratgeber",
    title: "Aktuelles aus unserem Blog",
    items: [
      { key: "abformung", title: "Digitale Abformung – Dr. Kiss im Gespräch", text: "Präzise 3D-Scans statt Abdruckmasse: wann der Intraoralscanner sinnvoll ist.", img: "assets/foto/planung.webp", alt: "Zahnarzt und Zahntechniker planen am Bildschirm" },
      { key: "sofort", title: "Sofortimplantation – Dr. Kiss im Gespräch", text: "Schneller feste Zähne – und worauf es dabei wirklich ankommt.", img: "assets/foto/behandlung-3.webp", alt: "Implantologe bei der Behandlung" },
      { key: "ungarn", title: "Zahnbehandlung in Ungarn – Qualität und faire Preise", text: "Warum Patienten aus Österreich, Deutschland und der Schweiz zu uns kommen.", img: "assets/foto/haus-3.webp", alt: "Das Smile Zentrum von außen" },
      { key: "fehlend", title: "Warum müssen fehlende Zähne ersetzt werden?", text: "Was eine Lücke für Biss, Kiefer und Nachbarzähne bedeutet.", img: "assets/foto/raum-2.webp", alt: "Behandlungsraum im Smile Zentrum" },
      { key: "karies", title: "Reden wir über Karies!", text: "Die drei größten Feinde unserer Zähne – und wie Sie vorbeugen.", img: "assets/foto/behandlung-4.webp", alt: "Zahnärztin bei einer Kontrolluntersuchung" },
      { key: "dietachmair", title: "„In Ungarn holte ich mir meinen Smile“", text: "Christian Dietachmair erzählt von seinem Zahnarztbesuch im Ausland.", img: "assets/foto/empfang-6.webp", alt: "Patient und Mitarbeiterin am Empfang" },
      { key: "erfahrungen", title: "Erfahrungen mit ungarischen Zahnärzten", text: "Fünf Patientinnen und Patienten berichten, was für sie den Unterschied macht.", img: "assets/foto/empfang-2.webp", alt: "Empfang mit Mitarbeiterinnen und Patienten" }
    ]
  },
  magazin: {
    kicker: "Dental Magazin",
    title: "Das Smile Zentrum Magazin",
    text: "Über 100 Seiten über unsere Klinik, das Ärzteteam und das Zahnlabor – dazu ein Reiseführer für Győr mit Stadtplan, Insider-Tipps und Übernachtungstipps, Patientenberichte und zum Entspannen sogar ein Gulasch-Rezept.",
    lang: "",
    pdf: "https://smilezentrum.hu/wp-content/uploads/2025/03/Smile_Zentrum_Magazin_2025_0226_v2.pdf",
    cover: "assets/foto/magazin-cover.webp", coverAlt: "Titelseite des Smile Zentrum Magazins",
    read: "Magazin online lesen", dl: "Als PDF herunterladen (13 MB)", jump: "Direkt zu", full: "Vollbild", exitFull: "Vollbild schließen", hint: "Zum Blättern auf die Seite klicken, wischen oder die Pfeiltasten nutzen.", page: "Seite", prev: "Vorherige Seite", next: "Nächste Seite", count: 104,
    chapters: [
      { t: "Die Smile Zentrum Zahnklinik", p: "6" },
      { t: "Bildergalerie – Impressionen", p: "8" },
      { t: "Aus dem Sprechzimmer", p: "10" },
      { t: "Willkommen in Győr", p: "42" },
      { t: "Reiseführer", p: "66" },
      { t: "Patienten berichten", p: "72" },
      { t: "Entspannen", p: "84" }
    ]
  },
  faq: {
    kicker: "Häufige Fragen",
    title: "Wichtiges auf einen Blick",
    items: [
      { q: "Bezahlt meine Krankenkasse einen Zuschuss?", a: "Ja. Seit 2004 müssen die gesetzlichen Krankenkassen EU-weit Originalrechnungen akzeptieren und denselben Festzuschuss zahlen. Unsere Rechnungen werden also genauso anerkannt wie die einer österreichischen oder deutschen Praxis – Ihr Eigenanteil fällt dank unserer Preise deutlich niedriger aus." },
      { q: "Welche Garantie bekomme ich?", a: "Sie erhalten einen schriftlichen Garantieschein über 5 Jahre auf alle im Labor gefertigten Zahnersätze und die bei uns eingesetzten Implantate. Voraussetzung sind gute Mundhygiene und die Kontrolltermine." },
      { q: "Ist die Erstberatung wirklich kostenlos?", a: "Ja. Die Voruntersuchung und der Kostenvoranschlag sind gratis. Wenn Sie möchten, reservieren wir Ihnen für denselben Tag gleich einen ersten Behandlungstermin – so sparen Sie sich eine Reise." },
      { q: "Wie oft muss ich nach Győr kommen?", a: "Das hängt von Ihrer Behandlung ab. Brücken sind dank unseres eigenen Labors oft in einer Woche fertig, Teleskopprothesen in etwa 8 Arbeitstagen. Bei Implantaten braucht der Knochen 3–6 Monate zum Einheilen, daher sind meist zwei Aufenthalte nötig." },
      { q: "Tut eine Implantation weh?", a: "In aller Regel genügt eine örtliche Betäubung: Sie spüren während des Eingriffs eine Vibration und leichten Druck, aber keine Schmerzen. Ein Implantat dauert im Schnitt 30–60 Minuten. Für die Zeit danach erhalten Sie von Ihrer Ärztin oder Ihrem Arzt genaue Hinweise." },
      { q: "Helfen Sie bei Unterkunft und Anreise?", a: "Gerne. Wir buchen Ihnen ein Zimmer in unserer Partnerpension in der Nähe oder in einer Unterkunft Ihrer Wahl. Von den Flughäfen Wien, Budapest und Bratislava holen wir Sie kostenlos ab." },
      { q: "Welche Unterlagen soll ich mitbringen?", a: "Wenn vorhanden: Allergiepass, Medikamentenliste und ein aktuelles Röntgenbild oder eine 3D-CT-Aufnahme. Wenn Sie Blutverdünner nehmen und eine Zahnentfernung oder Implantation geplant ist, bringen Sie bitte die Bestätigung Ihres Hausarztes über das Absetzen bzw. Umstellen mit." }
    ]
  },
  contact: {
    kicker: "Kontakt",
    title: "Wie können wir Ihnen helfen?",
    text: "Wenn Sie Fragen zu Ihrer zahnärztlichen Behandlung, zu unseren Preisen oder zur Übernachtung haben, wenden Sie sich bitte an uns! Schicken Sie uns gern auch Ihr vorhandenes Angebot oder Ihr aktuelles Röntgenbild – und sehen Sie, wie viel Sie sparen können.",
    address: "Bálint Mihály utca 121, 9025 Győr, Ungarn",
    email: "info@smilezentrum.hu",
    phone: "+36 96 431 210",
    phone2: "+36 96 528 910",
    mobile: "+36 30 936 1839",
    whatsapp: "+36 30 904 1884",
    closed: [{ from: "2026-12-19", to: "2027-01-03" }],
    free: [
      { land: "Österreich", nr: "+43 800 28 14 20", tel: "+43800281420" },
      { land: "Deutschland", nr: "+49 800 1 82 73 29", tel: "+498001827329" },
      { land: "Schweiz", nr: "+41 800 83 76 17", tel: "+41800837617" }
    ],
    hours: [
      { d: "Montag – Freitag", h: "8:00 – 18:00" },
      { d: "Samstag (telefonisch)", h: "8:00 – 14:00" }
    ],
    btn: "Anfrage senden",
    privacy: "Ihre Angaben verwenden wir nur, um Ihre Anfrage zu beantworten."
  },
  footer: {
    text: "Zahnklinik in Győr für Patientinnen und Patienten aus Österreich, Deutschland und der Schweiz."
  }
};

/* ---------- Árlista: EGYETLEN forrás (admin › Árlista) ----------
   Ebből jön az árlista, a kezeléskártyák „ab …” ára és a Sparrechner. A szöveges ár nyelvenként
   automatikusan készül (ab 470 € / 470 €-tól / from €470). kind: from | fixed | range | free | ask */
window.SE_DEFAULTS.pricing = { "updated": "2026-12-01", "groups": [ { "id": "diagnose-vorsorge", "title": { "de": "Diagnose & Vorsorge", "hu": "Diagnosztika és megelőzés", "en": "Diagnosis & prevention" }, "items": [ { "id": "voruntersuchung-kostenvoranschlag", "name": { "de": "Voruntersuchung & Kostenvoranschlag", "hu": "Első vizsgálat és árajánlat", "en": "First examination & quote" }, "kind": "free", "price": null, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "digitale-panorama-rontgenaufnahme", "name": { "de": "Digitale Panorama-Röntgenaufnahme", "hu": "Digitális panoráma-röntgen", "en": "Digital panoramic X-ray" }, "kind": "fixed", "price": 55, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "professionelle-zahnsteinentfernung", "name": { "de": "Professionelle Zahnsteinentfernung", "hu": "Professzionális fogkő-eltávolítás", "en": "Professional scaling" }, "kind": "from", "price": 40, "to": null, "cmp": null, "calc": false, "qty": 0 } ] }, { "id": "implantologie", "title": { "de": "Implantologie", "hu": "Implantológia", "en": "Implantology" }, "items": [ { "id": "zahnimplantat", "name": { "de": "Zahnimplantat", "hu": "Fogimplantátum", "en": "Dental implant" }, "kind": "from", "price": 470, "to": null, "cmp": { "at": 900, "de": 1380, "ch": 1750 }, "calc": true, "qty": 1 }, { "id": "implantat-inklusive-krone", "name": { "de": "Implantat inklusive Krone", "hu": "Implantátum koronával", "en": "Implant including crown" }, "kind": "from", "price": 930, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "knochenaufbau", "name": { "de": "Knochenaufbau", "hu": "Csontpótlás", "en": "Bone grafting" }, "kind": "range", "price": 270, "to": 470, "cmp": null, "calc": false, "qty": 0 }, { "id": "sinuslift", "name": { "de": "Sinuslift", "hu": "Sinuslift", "en": "Sinus lift" }, "kind": "range", "price": 470, "to": 890, "cmp": null, "calc": false, "qty": 0 }, { "id": "all-on-4-pro-kiefer", "name": { "de": "All-on-4 (pro Kiefer)", "hu": "All-on-4 (állcsontonként)", "en": "All-on-4 (per jaw)" }, "kind": "from", "price": 7500, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "all-on-6-pro-kiefer", "name": { "de": "All-on-6 (pro Kiefer)", "hu": "All-on-6 (állcsontonként)", "en": "All-on-6 (per jaw)" }, "kind": "from", "price": 11250, "to": null, "cmp": null, "calc": false, "qty": 0 } ] }, { "id": "kronen-brucken-zahnersatz", "title": { "de": "Kronen, Brücken & Zahnersatz", "hu": "Korona, híd és fogpótlás", "en": "Crowns, bridges & dentures" }, "items": [ { "id": "metallkeramikkrone", "name": { "de": "Metallkeramikkrone", "hu": "Fémkerámia korona", "en": "Metal-ceramic crown" }, "kind": "from", "price": 210, "to": null, "cmp": { "at": 380, "de": 500, "ch": 780 }, "calc": true, "qty": 0 }, { "id": "zirkonkrone", "name": { "de": "Zirkonkrone", "hu": "Cirkónium korona", "en": "Zirconia crown" }, "kind": "from", "price": 370, "to": null, "cmp": { "at": 660, "de": 830, "ch": 1250 }, "calc": true, "qty": 2 }, { "id": "3-gliedrige-metallkeramikbrucke", "name": { "de": "3-gliedrige Metallkeramikbrücke", "hu": "3 tagú fémkerámia híd", "en": "3-unit metal-ceramic bridge" }, "kind": "from", "price": 630, "to": null, "cmp": { "at": 1140, "de": 1500, "ch": 2340 }, "calc": true, "qty": 0 }, { "id": "3-gliedrige-zirkonbrucke", "name": { "de": "3-gliedrige Zirkonbrücke", "hu": "3 tagú cirkónium híd", "en": "3-unit zirconia bridge" }, "kind": "from", "price": 1110, "to": null, "cmp": { "at": 1980, "de": 2490, "ch": 3750 }, "calc": true, "qty": 0 }, { "id": "teleskopkrone", "name": { "de": "Teleskopkrone", "hu": "Teleszkóp korona", "en": "Telescopic crown" }, "kind": "from", "price": 340, "to": null, "cmp": { "at": 690, "de": 850, "ch": 1300 }, "calc": true, "qty": 0 }, { "id": "teleskopprothese", "name": { "de": "Teleskopprothese", "hu": "Teleszkópos fogsor", "en": "Telescopic denture" }, "kind": "from", "price": 1230, "to": null, "cmp": null, "calc": false, "qty": 0 } ] }, { "id": "asthetik", "title": { "de": "Ästhetik", "hu": "Esztétika", "en": "Aesthetics" }, "items": [ { "id": "keramik-veneer-pro-zahn", "name": { "de": "Keramik-Veneer (pro Zahn)", "hu": "Kerámia héj (fogankként)", "en": "Ceramic veneer (per tooth)" }, "kind": "fixed", "price": 450, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "biolase-laser-bleaching-pro-kiefer", "name": { "de": "Biolase Laser-Bleaching (pro Kiefer)", "hu": "Biolase lézeres fehérítés (állcsontonként)", "en": "Biolase laser whitening (per jaw)" }, "kind": "fixed", "price": 240, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "philips-zoom-bleaching-beide-kiefer", "name": { "de": "Philips ZOOM! Bleaching (beide Kiefer)", "hu": "Philips ZOOM! fehérítés (mindkét állcsont)", "en": "Philips ZOOM! whitening (both jaws)" }, "kind": "fixed", "price": 480, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "nuvola-aligner-leichte-korrektur", "name": { "de": "Nuvola Aligner – leichte Korrektur", "hu": "Nuvola fogszabályozó – enyhe korrekció", "en": "Nuvola aligners – mild correction" }, "kind": "from", "price": 1490, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "nuvola-aligner-komplexe-korrektur", "name": { "de": "Nuvola Aligner – komplexe Korrektur", "hu": "Nuvola fogszabályozó – összetett korrekció", "en": "Nuvola aligners – complex correction" }, "kind": "from", "price": 4100, "to": null, "cmp": null, "calc": false, "qty": 0 }, { "id": "aligner-diagnose-3d-planung", "name": { "de": "Aligner-Diagnose & 3D-Planung", "hu": "Fogszabályozási diagnózis és 3D-terv", "en": "Aligner diagnosis & 3D planning" }, "kind": "from", "price": 400, "to": null, "cmp": null, "calc": false, "qty": 0 } ] } ] };
/* kezeléskártya → árlista-tétel (+ egység) */
window.SE_DEFAULTS.services.items.forEach(function (s) { var m = {"implantate":["zahnimplantat"],"kronen":["metallkeramikkrone"],"allon4":["all-on-4-pro-kiefer","jaw"],"veneers":["keramik-veneer-pro-zahn","tooth"],"bleaching":["biolase-laser-bleaching-pro-kiefer","jaw"],"aligner":["nuvola-aligner-leichte-korrektur"],"knochen":["knochenaufbau"],"teleskop":["teleskopprothese"],"prophylaxe":["professionelle-zahnsteinentfernung"]}[s.key]; if (m) { s.priceRef = m[0]; if (m[1]) s.priceUnit = m[1]; } });

/* ---------- Nyitvatartás (admin › Nyitvatartás) ----------
   days: hétfő … vasárnap; null = zárva. phone: csak telefonon érhetők el. closed: zárva tartás (a hero „most nyitva” jelzése is ebből számol) */
window.SE_DEFAULTS.schedule = {
  days: [
    { open: "08:00", close: "18:00" }, { open: "08:00", close: "18:00" }, { open: "08:00", close: "18:00" },
    { open: "08:00", close: "18:00" }, { open: "08:00", close: "18:00" },
    { open: "08:00", close: "14:00", phone: true }, null
  ],
  closed: [{ from: "2026-12-19", to: "2027-01-03", label: "Karácsonyi szünet" }]
};
/* értesítősáv időzítése: from–to között látszik (üres = nincs korlát) */
window.SE_DEFAULTS.notice.from = "2026-12-01";
window.SE_DEFAULTS.notice.to = "2027-01-03";
/* szekciók sorrendje és elrejtése (szerkesztő › Blokkok); üres = az index.html sorrendje */
window.SE_DEFAULTS.layout = { order: [], hidden: [] };
/* SEO-mezők és szövegek fordításai, amelyeket az adminban/szerkesztőben írtak át (az i18n.js fölé kerül) */
window.SE_DEFAULTS.i18n = { hu: {}, en: {} };
