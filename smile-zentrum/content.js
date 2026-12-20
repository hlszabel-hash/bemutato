/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja.
   Forrás: smilezentrum.hu (2026-12-20), a régi oldal elírásai javítva. */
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
    { label: "Behandlungen", href: "#behandlungen" },
    { label: "Sparrechner", href: "#sparrechner" },
    { label: "Ablauf & Anreise", href: "#anreise" },
    { label: "Team", href: "#team" },
    { label: "Preise", href: "#preise" },
    { label: "Kontakt", href: "#kontakt" }
  ],
  hero: {
    kicker: "Zahnklinik in Győr · seit 1997",
    title: "Zahnmedizin mit Ruhe und Präzision – *30 Minuten* hinter der Grenze.",
    text: "Implantate, Kronen und Zahnersatz aus dem eigenen Labor, von einem festen, deutschsprachigen Ärzteteam. Westeuropäische Materialien, ungarische Preise – und 5 Jahre Garantie.",
    btn: "Kostenloses Angebot",
    btn2: "Ersparnis berechnen",
    img: "assets/foto/lounge.webp",
    alt: "Wartebereich des Smile Zentrums mit Glasdach, türkisen Sesseln und Pflanzen",
    img2: "assets/foto/haus.webp",
    alt2: "Das zweistöckige Klinikgebäude des Smile Zentrums in Győr mit Vorplatz",
    route: "Grenze Nickelsdorf → Smile Zentrum",
    routeTime: "ca. 30 Min.",
    stats: [
      { n: "1997", l: "gegründet in Győr" },
      { n: "12", l: "Behandlungsräume" },
      { n: "5 Jahre", l: "Garantie auf Zahnersatz" },
      { n: "40–60 %", l: "Ersparnis gegenüber AT/DE/CH" }
    ]
  },
  usp: [
    "Deutschsprachige Betreuung",
    "Eigenes Zahnlabor seit 2000",
    "5 Jahre Garantie",
    "Kostenloser Flughafentransfer",
    "Gleicher Kassenzuschuss wie zu Hause",
    "Materialien von Ivoclar, Camlog, Nobel Biocare"
  ],
  calc: {
    kicker: "Sparrechner",
    title: "Was kostet Ihre Behandlung *bei uns* – und was zu Hause?",
    text: "Wählen Sie Behandlungen und Anzahl. Der Rechner vergleicht unsere Preise mit den durchschnittlichen Preisen in Österreich, Deutschland und der Schweiz.",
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
  services: {
    kicker: "Behandlungen",
    title: "Alles für Ihr Lächeln *unter einem Dach*",
    text: "Von der Prophylaxe bis zur Komplettversorgung mit All-on-4 – geplant mit Panorama-Röntgen und 3D-CT, gefertigt im eigenen Labor.",
    items: [
      { title: "Zahnimplantate", text: "Vier erfahrene Implantologen, Sofortimplantation, Knochenaufbau und Sinuslift – mit Implantatsystemen von Camlog und Nobel Biocare.", price: "ab 470 €", img: "assets/foto/behandlung.webp", alt: "Implantologe und Assistentin bei einer Behandlung im Smile Zentrum" },
      { title: "Kronen & Brücken", text: "Metallkeramik oder Zirkon, präzise gefertigt in unserem eigenen Zahnlabor – kurze Wege, kurze Aufenthalte.", price: "ab 210 €", img: "assets/foto/labor.webp", alt: "Zahntechnikerin bearbeitet eine Krone im hauseigenen Labor" },
      { title: "All-on-4", text: "Feste Zähne auf vier Implantaten – für alle, die einen ganzen Kiefer neu versorgen möchten.", price: "ab 7.500 €" },
      { title: "Zahnersatz", text: "Teleskop-, Geschiebe- und Stegprothesen – festsitzend oder herausnehmbar, auf Ihre Bedürfnisse zugeschnitten.", price: "Teleskopkrone ab 340 €" },
      { title: "Veneers & Bleaching", text: "Ästhetische Zahnheilkunde für ein natürlich helles Lächeln, inklusive Laser-Bleaching.", price: "Bleaching ab 240 €" },
      { title: "Kieferchirurgie", text: "Zahnentfernungen, Wurzelspitzenresektion, Knochenaufbau und Sinuslift durch Fachzahnärzte für Mund-Kieferchirurgie.", price: "Knochenaufbau ab 270 €" },
      { title: "Füllungen & Inlays", text: "Zahnfarbene Füllungen und Inlays, die Ihre eigenen Zähne möglichst lange erhalten.", price: "auf Anfrage" },
      { title: "Prophylaxe", text: "Professionelle Zahnreinigung und Zahnsteinentfernung – die Basis für jede weitere Behandlung.", price: "ab 40 €" }
    ]
  },
  lab: {
    kicker: "Eigenes Zahnlabor",
    title: "Ihre Krone entsteht *ein Stockwerk weiter*",
    text: "Seit dem Jahr 2000 fertigen unsere Zahntechniker Kronen, Brücken und Prothesen direkt im Haus. Arzt und Techniker stimmen Farbe und Form auf kurzem Weg ab – deshalb sind viele Arbeiten schon nach wenigen Tagen fertig, und Sie sparen sich zusätzliche Reisen.",
    img: "assets/foto/labor-2.webp", alt: "Zahntechnikerin am Arbeitsplatz im Labor des Smile Zentrums",
    img2: "assets/foto/labor-3.webp", alt2: "Zahntechniker bei der digitalen Planung im Labor",
    points: [
      "Digitale Abformung ohne Abdrucklöffel",
      "Zirkon und Metallkeramik aus einer Hand",
      "Nacharbeiten direkt vor Ort"
    ]
  },
  journey: {
    kicker: "Ablauf",
    title: "In vier Schritten zu *Ihrem neuen Lächeln*",
    steps: [
      { title: "Angebot anfordern", text: "Schicken Sie uns Ihren Heil- und Kostenplan oder ein aktuelles Röntgenbild – Sie erhalten ein richtunggebendes Angebot." },
      { title: "Gratis Erstberatung", text: "Untersuchung, Röntgen und ein persönlicher Behandlungsplan. Auf Wunsch beginnen wir noch am selben Tag." },
      { title: "Behandlung in Győr", text: "Feste Ärztin oder fester Arzt, deutschsprachige Betreuung. Wir buchen Ihnen gern ein Zimmer in unserer Partnerpension." },
      { title: "Garantie & Nachsorge", text: "5 Jahre Garantie auf Kronen, Brücken, Zahnersatz und Implantate. Ihre Rechnung reichen Sie bei Ihrer Kasse ein." }
    ]
  },
  travel: {
    kicker: "Anreise",
    title: "So einfach kommen Sie *zu uns*",
    tabs: [
      { label: "Mit dem Auto", title: "Ab Nickelsdorf ca. 30 Minuten", text: "Über die Autobahn M1 bis zur Abfahrt „Sopron, Csorna, Győr“, dann Richtung Győr-Centrum. Bei der dritten Ampel links in die Kossuth Lajos utca, nach dem Lidl zweimal rechts (Selyem utca, Bálint Mihály utca). Kostenlose Parkplätze im Hof.", tip: "Tipp: Die Komitats-Vignette für Győr-Moson-Sopron reicht oft aus und ist günstiger als die Landesvignette." },
      { label: "Mit der Bahn", title: "Bahnhof Győr – 5 Minuten mit dem Taxi", text: "Direkte Züge aus Wien und Budapest. Vom Bahnhof Győr bringt Sie ein Taxi in etwa 5 Minuten für ca. 8–10 € zu uns.", tip: "Als Zielbahnhof „Győr“ eingeben." },
      { label: "Mit dem Flugzeug", title: "Kostenloser Transfer vom Flughafen", text: "Sie landen in Wien, Budapest oder Bratislava? Wir holen Sie kostenlos ab und bringen Sie wieder zurück. Bitte zuerst den Termin vereinbaren, dann den Flug buchen und uns Flugnummer und Zeiten schicken.", tip: "Transfer gilt für Wien, Budapest und Bratislava." }
    ]
  },
  team: {
    kicker: "Ärzteteam",
    title: "Ein festes Team – *seit Jahren dieselben Gesichter*",
    text: "Viele unserer Ärztinnen, Ärzte und Assistentinnen sind seit über zehn Jahren im Smile Zentrum. So begleitet Sie Ihre Ärztin oder Ihr Arzt durch die gesamte Behandlung.",
    filters: [
      { key: "alle", label: "Alle" },
      { key: "impl", label: "Implantologie" },
      { key: "chir", label: "Kieferchirurgie" },
      { key: "aest", label: "Ästhetik" },
      { key: "proth", label: "Prothetik" }
    ],
    items: [
      { name: "Dr. Balázs Bánhidi", role: "Implantologe, Fachzahnarzt für Mund-Kieferchirurgie, Prothetik", tags: "impl chir proth", img: "assets/foto/dr-banhidi.webp" },
      { name: "Dr. Balázs Kövér", role: "Implantologe, Fachzahnarzt für Mund-Kieferchirurgie, Prothetik", tags: "impl chir proth", img: "assets/foto/dr-kover.webp" },
      { name: "Dr. Bence Kiss", role: "Implantologe, Fachzahnarzt, ästhetische Zahnheilkunde, Prothetik", tags: "impl aest proth", img: "assets/foto/dr-kiss.webp" },
      { name: "Dr. Ádám Gulyás", role: "Implantologe, Fachzahnarzt", tags: "impl", img: "assets/foto/dr-gulyas.webp" },
      { name: "Dr. Hella Gáspár", role: "Fachzahnärztin, ästhetische Zahnheilkunde, Prothetik – seit 1997 im Team", tags: "aest proth", img: "assets/foto/dr-gaspar.webp" },
      { name: "Dr. Katalin Bereczki", role: "Fachzahnärztin, ästhetische Zahnheilkunde, Prothetik", tags: "aest proth", img: "assets/foto/dr-bereczki.webp" },
      { name: "Dr. Zsuzsanna Nagy", role: "Fachzahnärztin, ästhetische Zahnheilkunde, Prothetik", tags: "aest proth", img: "assets/foto/dr-nagy.webp" },
      { name: "Dr. Máté Hargitai", role: "Fachzahnarzt, Ästhetik & Endodontie", tags: "aest", img: "assets/foto/dr-hargitai.webp" },
      { name: "Dr. Annamária Brasnyó", role: "Fachzahnärztin, ästhetische Zahnheilkunde", tags: "aest", img: "assets/foto/dr-brasnyo.webp" },
      { name: "Dr. Zsuzsanna Opra", role: "Fachzahnärztin, ästhetische Zahnheilkunde", tags: "aest", img: "assets/foto/dr-opra.webp" }
    ]
  },
  story: {
    kicker: "Seit 1997",
    title: "Vom Familienhaus zur *Zahnklinik mit zwölf Behandlungsräumen*",
    img: "assets/foto/haus-2.webp", alt: "Das Smile Zentrum in der Bálint Mihály utca 121 in Győr",
    items: [
      { year: "1997", text: "Eröffnung im Frühjahr in einem Familienhaus in Győr – mit einem Team aus acht Personen. Dr. Hella Gáspár ist von Anfang an dabei." },
      { year: "2000", text: "Gründung des eigenen Zahnlabors für hochwertigen Zahnersatz in kurzer Zeit." },
      { year: "2006", text: "Umzug in das neue, zweistöckige Klinikgebäude in der Bálint Mihály utca 121 – nahe der Autobahn und der Altstadt." },
      { year: "Heute", text: "Zwölf Behandlungsräume, Panorama-Röntgen, 3D-Computertomographie und digitale Abformung." }
    ]
  },
  gallery: {
    kicker: "Einblicke",
    title: "Hell, ruhig, *ohne Wartezimmer-Gefühl*",
    items: [
      { img: "assets/foto/lounge-2.webp", alt: "Lounge im Erdgeschoss mit Glasboden und türkisen Sesseln" },
      { img: "assets/foto/empfang.webp", alt: "Empfangstheke des Smile Zentrums" },
      { img: "assets/foto/behandlung-6.webp", alt: "Behandlung mit drei Mitarbeiterinnen im Behandlungsraum" },
      { img: "assets/foto/raum-3.webp", alt: "Moderner Behandlungsstuhl in hellem Raum" },
      { img: "assets/foto/ct.webp", alt: "Aufnahme im 3D-Computertomographen" },
      { img: "assets/foto/lounge-5.webp", alt: "Sitzecke mit Informationsmaterial" },
      { img: "assets/foto/behandlung-7.webp", alt: "Ärztin erklärt einer Patientin das Röntgenbild am Bildschirm" },
      { img: "assets/foto/beratung.webp", alt: "Persönliches Beratungsgespräch in der Lounge" },
      { img: "assets/foto/haus-4.webp", alt: "Außenansicht der Klinik mit Garten" }
    ]
  },
  reviews: {
    kicker: "Patientenstimmen",
    title: "Was unsere Patientinnen und Patienten *sagen*",
    items: [
      { text: "Meine Frau und ich sind schon seit Jahren im Smile Zentrum Patienten und immer wieder überrascht, wie ein Termin ohne Wartezeit eingehalten wird. Das gesamte Team ist sehr kompetent und freundlich.", name: "Klaus Unterlechner", doc: "Patient von Dr. Hella Gáspár" },
      { text: "Tolles qualifiziertes Ärzteteam. Material und Behandlung erstklassig. Preis ok. Alle neuen Kronen super angepasst.", name: "Günther Palaver", doc: "Patient von Dr. Zsuzsanna Opra" },
      { text: "Freundliches, hilfsbereites Personal! Angenehmes Ambiente! Absolute Termintreue. Sehr gute ärztliche Beratung und kostengünstige Behandlung!", name: "Hans L.", doc: "Patient von Dr. Annamária Brasnyó" },
      { text: "Schnelle Terminvergabe, super nettes Team, immer freundlich! Kurze Wartezeit. Gute Aufklärung über die bevorstehende Behandlung. Vielen Dank an das gesamte Team!", name: "Astrid Schuster", doc: "Patientin von Dr. Zsuzsanna Nagy" },
      { text: "Dr. Kövér hat ein breites Fachgebiet. Ich habe mir ein Zahnimplantat von ihm einsetzen lassen. Bin zufrieden und finde, dass er ein guter und vertrauenswürdiger Zahnarzt ist.", name: "Edith Koberner", doc: "Patientin von Dr. Balázs Kövér" },
      { text: "Es war wirklich ein angenehmes Gefühl, bei einem Zahnarzt zu sein. Das Personal ist top und super freundlich. Ich habe immer große Angst vor dem Zahnarzt, aber sie nehmen dir die Angst. Preis-Leistung ist top, immer wieder gerne.", name: "Daniel Bubalo", doc: "Patient von Dr. Balázs Bánhidi" }
    ]
  },
  prices: {
    kicker: "Preise",
    title: "Transparente Preise, *inklusive Labor*",
    text: "Alle Preise inklusive Material- und Laborkosten sowie zahnärztlichem Honorar.",
    items: [
      { name: "Voruntersuchung & Kostenvoranschlag", price: "gratis" },
      { name: "Digitale Panorama-Röntgenaufnahme", price: "55 €" },
      { name: "Professionelle Zahnsteinentfernung", price: "ab 40 €" },
      { name: "Krone", price: "ab 210 €" },
      { name: "Laser-Bleaching", price: "ab 240 €" },
      { name: "Knochenaufbau", price: "ab 270 €" },
      { name: "Implantat", price: "ab 470 €" },
      { name: "Brücke", price: "ab 630 €" },
      { name: "All-on-4", price: "ab 7.500 €" }
    ],
    note: "Sie haben bereits einen Kostenplan aus Österreich, Deutschland oder der Schweiz? Schicken Sie ihn uns – wir erstellen Ihnen ein Vergleichsangebot."
  },
  faq: {
    kicker: "Häufige Fragen",
    title: "Gut zu wissen, *bevor Sie kommen*",
    items: [
      { q: "Bezahlt meine Krankenkasse einen Zuschuss?", a: "Ja. Unsere Rechnungen werden von den Krankenkassen genauso akzeptiert wie die einer österreichischen oder deutschen Praxis. Sie erhalten denselben Festzuschuss – Ihr Eigenanteil fällt dank unserer Preise deutlich niedriger aus." },
      { q: "Welche Garantie bekomme ich?", a: "Wir geben 5 Jahre Garantie auf alle Kronen und Brücken, auf festsitzenden und herausnehmbaren Zahnersatz sowie auf Implantate." },
      { q: "Ist die Erstberatung wirklich kostenlos?", a: "Ja. Die Voruntersuchung und der Kostenvoranschlag sind gratis. Wenn Sie möchten, reservieren wir Ihnen für denselben Tag gleich einen ersten Behandlungstermin – so sparen Sie sich eine Reise." },
      { q: "Wie oft muss ich nach Győr kommen?", a: "Das hängt von Ihrer Behandlung ab. Kronen und Brücken sind dank unseres eigenen Labors oft in wenigen Tagen fertig. Bei Implantaten braucht der Knochen Zeit zum Einheilen, daher sind meist zwei Aufenthalte nötig. Ihren genauen Zeitplan besprechen wir bei der Erstberatung." },
      { q: "Helfen Sie bei Unterkunft und Anreise?", a: "Gerne. Wir buchen Ihnen ein Zimmer in unserer Partnerpension in der Nähe oder in einer Unterkunft Ihrer Wahl. Von den Flughäfen Wien, Budapest und Bratislava holen wir Sie kostenlos ab." },
      { q: "Welche Unterlagen soll ich mitbringen?", a: "Wenn vorhanden: Allergiepass, Medikamentenliste und ein aktuelles Röntgenbild oder eine 3D-CT-Aufnahme. Wenn Sie Blutverdünner nehmen und eine Zahnentfernung oder Implantation geplant ist, bringen Sie bitte die Bestätigung Ihres Hausarztes über das Absetzen bzw. Umstellen mit." }
    ]
  },
  contact: {
    kicker: "Kontakt",
    title: "Rückruf oder *kostenloses Angebot* anfordern",
    text: "Schreiben Sie uns kurz, worum es geht – wir melden uns werktags innerhalb eines Tages. Sie können uns auch gebührenfrei anrufen.",
    address: "Bálint Mihály utca 121, 9025 Győr, Ungarn",
    email: "info@smilezentrum.hu",
    phone: "+36 96 431 210",
    phone2: "+36 96 528 910",
    mobile: "+36 30 936 1839",
    free: [
      { land: "Österreich", nr: "0800 28 14 20", tel: "+43800281420" },
      { land: "Deutschland", nr: "0800 1 82 73 29", tel: "+498001827329" },
      { land: "Schweiz", nr: "0800 83 76 17", tel: "+41800837617" }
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
