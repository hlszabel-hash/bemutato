/* Részletes tartalmak (kezelések, orvosok, cikkek) nyelvenként – a régi smilezentrum.hu aloldalaiból tömörítve.
   Szerkezet: t = kezelések, d = orvosok, a = cikkek. Blokk: { h, p } vagy { h, ul: [...] }. */
window.SZ_DETAIL = window.SZ_DETAIL || {};
window.SZ_DETAIL.de = {
  t: {
    implantate: { title: "Zahnimplantate", lead: "Ein Implantat ist eine künstliche Zahnwurzel aus Titan, die fest mit dem Kieferknochen verwächst. Darauf halten Einzelkronen, Brücken sowie Teil- und Vollprothesen – stabil, schön und funktionell wie eigene Zähne.", price: "Implantat ab 470 € · inklusive Krone ab 930 €", blocks: [
      { h: "Implantatsysteme", p: "Wir verwenden Implantate von Nobel Biocare, Camlog und Cortex. Dank 3D-CT-Planung setzen wir sie präzise und schonend – Implantationen gehören bei uns zum täglichen Standard." },
      { h: "Aus drei Teilen", ul: ["Implantat – die künstliche Zahnwurzel im Kiefer", "Abutment – das unsichtbare Verbindungsstück aus Titan", "Suprakonstruktion – Krone, Brücke oder Prothese, in Form und Farbe an Ihre Zähne angepasst"] },
      { h: "So läuft die Behandlung ab", ul: ["Untersuchung, 3D-CT und Beratung", "Individueller Behandlungsplan mit Kostenvoranschlag", "Implantation unter örtlicher Betäubung", "Einheilphase von 3–6 Monaten", "Aufbau mit dem endgültigen Zahnersatz", "Nachsorge und regelmäßige Kontrollen"] },
      { h: "Sofortimplantation", p: "Bei stabilen Knochenverhältnissen kann das Implantat direkt nach der Zahnentfernung eingesetzt werden – das spart Zeit und einen zusätzlichen Eingriff. Ob das für Sie in Frage kommt, entscheiden wir individuell." },
      { h: "Häufige Fragen", ul: ["Schmerzen? Unter örtlicher Betäubung spüren Sie nur Vibration und leichten Druck – keine Schmerzen.", "Dauer: durchschnittlich 30–60 Minuten pro Implantat.", "Arbeit: in der Regel schon am nächsten Tag wieder möglich.", "Sport, Sauna, Solarium und Sonnenbäder: 2 Wochen lang meiden.", "Rauchen erschwert die Einheilung – idealerweise davor und danach verzichten."] },
      { h: "Krankenkasse", p: "Die gesetzlichen Kassen zahlen EU-weit denselben Festzuschuss – egal, ob Sie in Österreich oder in Ungarn behandelt werden." }
    ] },
    allon4: { title: "All-on-4", lead: "Feste Zähne auf nur vier Implantaten – das Konzept von Prof. Paulo Maló mit dem Implantatsystem von Nobel Biocare. Ideal für alle, die einen ganzen Kiefer neu versorgen möchten.", price: "ab 7.500 € pro Kiefer · All-on-6 ab 11.250 €", blocks: [
      { h: "Was bedeutet All-on-4?", p: "Zwei Implantate werden im Frontbereich gerade, zwei im hinteren Bereich leicht schräg gesetzt. So halten sie auch bei wenig Knochen – oft ganz ohne Knochenaufbau oder Sinuslift." },
      { h: "Feste Zähne in 24 Stunden", p: "Schon am nächsten Tag erhalten Sie eine provisorische, verschraubte Brücke. Nach 3–4 Monaten Heilung folgt der endgültige Zahnersatz." },
      { h: "Für Sie geeignet, wenn Sie …", ul: ["eine schnelle Lösung mit kurzer Heilungszeit suchen", "keinen herausnehmbaren Zahnersatz tragen möchten", "wegen Parodontose lockere Zähne haben", "wieder fest zubeißen, sprechen und lachen möchten"] },
      { h: "Ablauf", ul: ["Setzen der Implantate", "Provisorische feste Zähne nach 24 Stunden", "Fäden ziehen", "Regelmäßige Kontrollen während der Einheilung", "Der endgültige Zahnersatz – ohne Gaumenplatte", "Nachsorge"] },
      { h: "Kosten", p: "Je nach Implantattyp und Material liegen die Gesamtkosten bei etwa 7.500–12.000 € pro Kiefer – in Österreich oft bis zu 18.000 €." }
    ] },
    kronen: { title: "Kronen & Brücken", lead: "Kronen ersetzen größere Teile beschädigter Zähne, Brücken schließen Lücken von einem bis zu vier Zähnen. Beide entstehen in unserem eigenen Labor.", price: "Metallkeramikkrone ab 210 € · Zirkonkrone ab 370 €", blocks: [
      { h: "Wann eine Krone?", ul: ["wenn ein großes Stück vom Zahn abgebrochen ist", "bei verfärbten oder vielfach gefüllten Zähnen", "wenn Karies den Zahn stark zerstört hat"] },
      { h: "Wann eine Brücke?", ul: ["für festen Zahnersatz ohne Implantat", "wenn die Nachbarzähne ohnehin große Füllungen haben", "für eine schnelle Lösung – Brücken sind oft in einer Woche fertig", "zur Schienung gelockerter Zähne"] },
      { h: "Die Materialien", ul: ["Metallkeramik – bewährt, stabil und preiswert", "Verblendkronen auf Zirkongerüst – sehr natürliche Optik", "Vollzirkon – extrem bruchfest, metallfrei und gut verträglich"] },
      { h: "So verläuft die Behandlung", p: "Beschleifen, digitaler oder klassischer Abdruck, Provisorium, Anprobe und Einsetzen – Arzt und Zahntechniker stimmen Farbe und Form direkt im Haus ab." }
    ] },
    veneers: { title: "Veneers", lead: "Hauchdünne Keramikschalen für die Frontzähne – eine minimalinvasive Alternative zu Kronen oder Zahnspange.", price: "Keramik-Veneer 450 € pro Zahn", blocks: [
      { h: "Sinnvoll für …", ul: ["kleine Lücken im Frontzahnbereich", "eine schönere Zahnform", "leicht schief stehende Zähne", "abgebrochene Ecken und Schmelzdefekte", "zu kurze Zähne und Verfärbungen"] },
      { h: "Nicht geeignet bei …", ul: ["Fehlstellungen mit falschem Biss – hier hilft nur eine Zahnspange", "nächtlichem Zähneknirschen oder sehr starkem Biss", "extremen Verfärbungen – dann ist eine Krone besser"] },
      { h: "Zwei Termine", p: "Beim ersten Termin werden die Zähne leicht beschliffen und abgeformt, beim zweiten klebt der Zahnarzt die in unserem Labor gefertigten Veneers auf." },
      { h: "Preisvergleich", p: "In Österreich zahlen Sie für ein Veneer meist 700–1.500 €, bei uns 450 €. Da Veneers meist ästhetisch sind, zahlt die Kasse in der Regel nichts dazu." }
    ] },
    bleaching: { title: "Bleaching", lead: "Kaffee, Tee, Rauchen und die Zeit verfärben die Zähne. Mit unseren In-Office-Methoden werden sie in rund einer Stunde mehrere Farbstufen heller.", price: "Biolase Laser 240 € pro Kiefer · Philips ZOOM! 480 €", blocks: [
      { h: "Biolase Laser-Bleaching", p: "Das Bleichgel wird jeweils einige Sekunden durch Laserlicht aktiviert – bei Bedarf sogar nur an einem einzelnen Zahn." },
      { h: "Philips ZOOM!", p: "Aufhellung um bis zu 6–8 Nuancen mit LED-Licht – besonders sanft, mit ACP (amorphes Kalziumphosphat), das den Zahnschmelz stärkt und Empfindlichkeit reduziert." },
      { h: "Gut vorbereitet", ul: ["Vorher eine professionelle Zahnreinigung", "Kein Fluorid kurz vor dem Bleaching", "Danach 3–5 Tage „weiße Diät“: kein Kaffee, Tee, Rotwein, Cola oder andere färbende Lebensmittel"] },
      { h: "Gut zu wissen", ul: ["Kronen, Brücken und Füllungen verändern ihre Farbe nicht – sichtbare alte Füllungen müssen eventuell danach erneuert werden", "In Schwangerschaft und Stillzeit besser später bleichen", "Karies, Parodontose oder undichte Füllungen werden vorher behandelt", "Unter 18 Jahren raten wir vom Bleaching ab"] }
    ] },
    aligner: { title: "Nuvola Aligner", lead: "Unsichtbare Zahnspange aus Italien: transparente, herausnehmbare Schienen bewegen Ihre Zähne sanft in die richtige Position.", price: "ab 1.490 € · Diagnose & 3D-Planung ab 400 € (190 € anrechenbar)", blocks: [
      { h: "Ergebnis vorab sehen", p: "Nach dem 3D-Scan erhalten Sie in 7–10 Tagen eine Animation Ihres zukünftigen Lächelns. Erst wenn Sie zufrieden sind, werden die Aligner produziert." },
      { h: "Vorteile", ul: ["nahezu unsichtbar", "herausnehmbar zum Essen und Zähneputzen", "keine Drähte und Brackets", "einfache Mundhygiene"] },
      { h: "Geeignet bei", ul: ["eng stehenden oder überlappenden Zähnen", "Zahnlücken", "leichtem bis mittlerem Überbiss", "bestimmten Formen von Kreuz- oder offenem Biss"] },
      { h: "Preise", ul: ["Leichte Korrektur ab 1.490 € (Österreich ab 4.500 €)", "Mittlere Korrektur ab 2.590 €", "Größere Korrektur ab 3.590 €", "Komplexe Korrektur ab 4.100 € (Österreich ab 7.700 €)"] }
    ] },
    knochen: { title: "Knochenaufbau & Sinuslift", lead: "Fehlt nach Parodontose oder längerem Zahnverlust Knochen, findet ein Implantat keinen Halt. Dann bauen wir den Kiefer gezielt wieder auf.", price: "Knochenaufbau 270–470 € · Sinuslift 470–890 €", blocks: [
      { h: "Mit Geistlich Bio-Oss", p: "Das natürliche Knochenersatzmaterial dient als Gerüst, das nach und nach von eigenem Knochen durchwachsen wird." },
      { h: "Meist in einer Sitzung", p: "Knochenaufbau und Implantation erfolgen oft gleichzeitig unter örtlicher Betäubung (30–90 Minuten). Bis genügend Knochen vorhanden ist, vergehen 4–6 Monate." },
      { h: "Sinuslift", p: "Fehlt Knochen im Bereich der oberen Backenzähne, wird der Boden der Kieferhöhle angehoben und Aufbaumaterial eingebracht. Danach eine Woche lang nicht schnäuzen, tauchen oder schwer heben." }
    ] },
    chirurgie: { title: "Kieferchirurgie", lead: "Neben Implantaten bieten unsere Fachzahnärzte für Mund-Kieferchirurgie ein breites Spektrum an Eingriffen – schonend und schmerzfrei.", price: "Preis nach Befund", blocks: [
      { h: "Kürettage", p: "Entfernung von tiefem Zahnstein und entzündetem Gewebe aus Zahnfleischtaschen (25–45 Minuten). Geschlossen, offen oder als besonders schonende Lasertherapie." },
      { h: "Wurzelspitzenresektion", p: "Die Wurzelspitze wird um 2–3 mm gekürzt und der Kanal verschlossen – so bleibt der Zahn erhalten." },
      { h: "Operative Zahnentfernung", p: "Für verlagerte Weisheitszähne oder abgebrochene Wurzeln, unter örtlicher Betäubung." }
    ] },
    teleskop: { title: "Teleskopprothese", lead: "Herausnehmbar und trotzdem fest: Ihre eigenen Zähne tragen Primärkronen, auf die die Prothese mit passgenauen Sekundärkronen aufgeschoben wird.", price: "ab 1.230 €", blocks: [
      { h: "Ideal, wenn Sie …", ul: ["noch einige stabile Zähne haben", "keine Implantate möchten oder zu wenig Knochen haben", "keine sichtbaren Klammern möchten", "eine schnelle Lösung suchen – fertig in etwa 8 Arbeitstagen"] },
      { h: "Vorteile", ul: ["kein Halt durch Klammern nötig", "gleichmäßige Belastung der Restzähne", "leicht zu pflegen", "bei Zahnverlust erweiterbar"] },
      { h: "Pflege", p: "Nachts herausnehmen und reinigen, Zahnfleisch sanft massieren und einmal im Jahr zur professionellen Prothesenreinigung." }
    ] },
    geschiebe: { title: "Geschiebeprothese", lead: "Ein kombinierter Zahnersatz: eine feste Brücke auf Ihren Frontzähnen und eine klammerfreie Teilprothese für die fehlenden Backenzähne.", price: "40–70 % günstiger als in Österreich oder Deutschland", blocks: [
      { h: "Die optimale Wahl, wenn …", ul: ["mehrere benachbarte Backenzähne fehlen", "Implantate nicht in Frage kommen", "eine feste Vollversorgung nicht mehr, eine Vollprothese aber noch nicht nötig ist"] },
      { h: "Fast unsichtbar", p: "Der herausnehmbare Teil ist über eine feine mechanische Verankerung mit der Brücke verbunden – ohne sichtbare Klammern." },
      { h: "Vier Termine", p: "Beschleifen und Provisorium, Gerüstanprobe nach 3–4 Tagen, ästhetische Anprobe nach weiteren 5 Tagen, dann das Einsetzen." }
    ] },
    steg: { title: "Stegprothese", lead: "Vier Implantate werden mit einem individuell gefertigten Metallsteg verbunden, auf dem die Prothese sicher einrastet.", price: "deutlich günstiger als All-on-4", blocks: [
      { h: "Für Sie geeignet, wenn Sie …", ul: ["keine eigenen Zähne mehr haben", "vorne genug, hinten aber zu wenig Knochen haben", "keine klassische Vollprothese tragen möchten"] },
      { h: "Vorteile", ul: ["gaumenfrei – voller Geschmack", "natürliches Kaugefühl", "zur Reinigung einfach herausnehmbar", "beugt Kieferschwund vor"] },
      { h: "Ablauf", p: "Zuerst werden die Implantate gesetzt. Während der Einheilung tragen Sie Ihre bisherige oder eine provisorische Prothese, danach folgen Steg und endgültiger Zahnersatz." }
    ] },
    verschleiss: { title: "Abgenutzte Zähne", lead: "Stark abgenutzte, kurze Zähne? Wir stellen Zahnform, Funktion und Ästhetik wieder her – und erhalten dabei so viel natürliche Zahnsubstanz wie möglich.", price: "nach Befund und Kostenvoranschlag", blocks: [
      { h: "Typische Anzeichen", ul: ["Zähne beim Lächeln kaum sichtbar", "immer wieder abbrechende Kanten", "spürbare Veränderungen beim Biss"] },
      { h: "Ursachen", ul: ["Knirschen und Pressen", "Säurehaltige Speisen und Getränke", "Ungleichmäßige Belastung", "Natürliche Abnutzung"] },
      { h: "Mögliche Lösungen", ul: ["Direkter Kompositaufbau", "Keramik-Veneers aus dem eigenen Labor", "Inlays, Onlays und Overlays", "Kronen bei stark geschwächten Zähnen"] },
      { h: "Vorgehen", p: "Untersuchung und Funktionsanalyse, schriftlicher Befund mit Kostenvoranschlag, Rehabilitation und Nachsorge – bei Bruxismus zum Beispiel mit einer Schiene." }
    ] },
    fuellungen: { title: "Füllungen & Inlays", lead: "Kleiner Eingriff, große Wirkung: Wer Karies früh behandeln lässt, spart sich später aufwendige und teure Eingriffe.", price: "Preis nach Befund", blocks: [
      { h: "Zeit für eine Füllung, wenn …", ul: ["Sie ein Loch sehen oder fühlen", "ein Zahn abgebrochen ist", "Sie empfindlich auf Kälte, Wärme oder Süßes reagieren", "Sie Zahnschmerzen haben"] },
      { h: "Komposit-Füllung", p: "Zahnfarben, in Schichten aufgebaut und mit Licht gehärtet – haltbar 5–10 Jahre." },
      { h: "Inlay und Onlay", p: "Bei größeren Defekten fertigen wir im Labor passgenaue Einlagen aus Komposit oder Keramik – stabiler und langlebiger als eine große Füllung." }
    ] },
    prophylaxe: { title: "Zahnsteinentfernung", lead: "30–45 Minuten, schmerzlos – und eine der besten Investitionen in die Lebensdauer Ihrer Zähne und Implantate.", price: "ab 40 €", blocks: [
      { h: "Zahnbelag oder Zahnstein?", p: "Belag lässt sich wegputzen. Bleibt er liegen, verkalkt er nach wenigen Tagen zu Zahnstein, den nur der Zahnarzt oder die Dentalhygienikerin entfernen kann." },
      { h: "So arbeiten wir", ul: ["Untersuchung", "Ultraschall-Zahnsteinentfernung", "Air-Flow gegen Verfärbungen", "Reinigung der Zwischenräume und Politur"] },
      { h: "Auch für Zahnersatz", p: "Implantate, Kronen und Prothesen brauchen genauso viel Pflege wie eigene Zähne – sonst drohen Entzündungen." }
    ] }
  },
  d: {
    banhidi: { since: "2008", text: "Studienabschluss 2000, danach sechs Jahre an der Abteilung für Mund-, Gesichts- und Kieferchirurgie des Szent-János-Krankenhauses in Budapest. 2008 Weiterbildungsprüfung in dentoalveolärer Chirurgie, 2013 „M.Sc. in Implantology and Dental Surgery“. Schwerpunkte: Implantologie, Techniken des Knochenaufbaus und implantatgetragene Prothetik." },
    kover: { since: "2005", text: "Geboren 1977, Diplom 2002 in Debrecen, danach über zwei Jahre am Universitätsklinikum. Seit 2005 im Smile Zentrum, unterbrochen nur 2009 für ein Jahr als Zahnarzt in England. 2013 „Master of Implantology“ an der Universität Münster – seitdem mehrere tausend erfolgreiche Implantationen." },
    kiss: { since: "", text: "Studium an der Semmelweis-Universität Budapest (Abschluss 2014), 2017 Facharzt für konservierende Zahnheilkunde und Prothetik. Seit 2020 Schwerpunkt Implantologie und digitale Zahntechnik. Motto: Gewissenhafte und präzise Arbeit steht an oberster Stelle." },
    gulyas: { since: "", text: "Diplom an der Universität Pécs. Auch er ging als Kind nicht gerne zum Zahnarzt – deshalb kann er die Ängste seiner Patienten gut nachvollziehen. Sein Ziel: positive, individuell angepasste und schmerzfreie Lösungen – im engen Teamwork mit erfahrenen Kolleginnen und Kollegen." },
    gaspar: { since: "1997", text: "Studium in Szeged (1994), drei Jahre später als erste Ärztin des Smile Zentrums gestartet – dafür zog sie mit ihrer Familie in die Nähe von Győr. Durch die lange Zeit in der Klinik begleitet sie viele Patienten über Jahrzehnte. Ihr ist wichtig, dass der Zahnersatz zur Persönlichkeit und zu den Erwartungen passt; außerdem legt sie großen Wert auf Prävention und Mundhygiene." },
    bereczki: { since: "2011", text: "Studium an der Universität für Zahnmedizin und Pharmazie in Marosvásárhely (2008), Fachprüfung 2013 an der Semmelweis-Universität. Seit 2011 im Smile Zentrum, Fachgebiet Prothetik. Ihre Prioritäten: hochwertige Arbeit und zufriedene Patienten." },
    nagy: { since: "", text: "Studium in Pécs (1998), Staatsexamen 2000 mit „sehr gut“. Über 22 Jahre Erfahrung in konservierender Zahnheilkunde und Zahnersatz, einschließlich implantatgetragener Versorgungen. Ihr ist ein respektvolles, beruhigendes Arzt-Patienten-Verhältnis besonders wichtig." },
    hargitai: { since: "", text: "Facharzt für konservierende Zahnheilkunde und Prothetik mit Schwerpunkt ästhetische Restaurationen und mikroskopische Wurzelkanalbehandlung. Als Referent teilt er sein Wissen bei nationalen und internationalen Fachveranstaltungen. „Zahnmedizin ist eine Verbindung von Wissenschaft und Kunst.“" },
    brasnyo: { since: "2012", text: "Diplom 2004 an der Universität Szeged, Fachprüfung in konservierender Zahnheilkunde und Zahnersatzkunde 2007. Seit April 2012 im Smile Zentrum. Sie erklärt jeden Arbeitsschritt ausführlich und einfach, damit sich ihre Patienten im Behandlungsstuhl sicher fühlen." },
    opra: { since: "2006", text: "Diplom 2002 in Pécs, Fachprüfung 2004 an der Semmelweis-Universität. Die Grundlagen lernte sie in der Praxis ihres Vaters mit 50 Jahren Erfahrung. Seit 2006 im Smile Zentrum. „Ein Lächeln soll nicht nur schön, sondern auch dauerhaft und schmerzlos sein.“" }
  },
  a: {
    abformung: { lead: "Moderne Abdrucknahme ohne Abdrucklöffel: Dr. Bence Kiss erklärt, wann der Intraoralscanner sinnvoll ist.", blocks: [
      { h: "Wie funktioniert das?", p: "Mit dem 3Shape TRIOS 3 erfasst eine kleine Kamera Zähne und Kiefer in 3D – ohne Abdruckmasse. Die Daten gehen direkt an unser Labor." },
      { h: "Die Vorteile", ul: ["kein Würgereiz, keine Abdruckmasse", "sehr präzise Passform", "Ergebnis sofort am Bildschirm sichtbar", "schnellere Fertigung im Labor"] },
      { h: "Wann nicht geeignet?", p: "In einzelnen Situationen – etwa bei eingeschränkter Sicht, direkt nach chirurgischen Eingriffen oder bei besonderen technischen Anforderungen – ist die klassische Methode sinnvoller. Wir entscheiden individuell." }
    ] },
    sofort: { lead: "Schneller feste Zähne? Dr. Bence Kiss erklärt, wie eine Sofortimplantation den Behandlungsweg verkürzen kann.", blocks: [
      { h: "Was bedeutet das?", p: "Das Implantat wird direkt nach der Zahnentfernung eingesetzt. Das kann die Behandlungsdauer verkürzen und einen zusätzlichen Eingriff ersparen." },
      { h: "Nicht empfohlen bei …", ul: ["aktiven Entzündungen", "sehr dünnem oder stark geschädigtem Knochen", "starkem Rauchen", "größerem Knochenverlust bei der Zahnentfernung"] }, { h: "Der Eingriff", p: "Unter lokaler Betäubung und in der Regel schmerzfrei. Wo eine Sofortimplantation nicht passt, ist die verzögerte Implantation die sicherere Alternative." }
    ] },
    ungarn: { lead: "Ungarn ist seit Jahrzehnten ein Zentrum der europäischen Zahnmedizin. Patienten aus Österreich, Deutschland und der Schweiz sparen hier deutlich – bei gleicher Qualität.", blocks: [
      { h: "Warum Ungarn?", p: "Unsere Ärzte sind in Ungarn ausgebildet – einem Land mit langer, international anerkannter zahnmedizinischer Tradition –, sprechen fließend Deutsch und arbeiten nach westeuropäischen Standards." },
      { h: "Ihre Vorteile", ul: ["Seit 1997 in Győr", "Eigenes Zahnlabor", "5 Jahre Garantie", "30 Minuten ab der Grenze"] }
    ] },
    fehlend: { lead: "„Weil eine Lücke nicht schön ist“ – das ist nur die halbe Antwort. Gerade fehlende Backenzähne werden oft jahrelang nicht ersetzt.", blocks: [
      { h: "Was eine Lücke bewirkt", ul: ["Nachbarzähne verlieren den Halt und kippen in die Lücke", "Gegenzähne wachsen in die Lücke hinein", "Fehlbelastungen lassen den Kieferknochen schwinden", "verschobene Zähne sind schwerer zu reinigen – Karies droht", "schlecht zerkleinerte Nahrung belastet den Magen"] },
      { h: "Unser Rat", p: "Je früher eine Lücke versorgt wird, desto einfacher und günstiger ist die Lösung – ob Brücke, Implantat oder Prothese." }
    ] },
    karies: { lead: "Karies ist eine der häufigsten Krankheiten der Welt – obwohl man ihr gut vorbeugen kann.", blocks: [
      { h: "Die drei größten Feinde", ul: ["Zucker, Säuren und Kohlenhydrate – auch versteckt in Brot, Müsli und Säften", "Zähneputzen direkt nach dem Essen – besser 30 Minuten warten", "Plaque – bildet sich 4–12 Stunden nach dem Putzen neu"] },
      { h: "Symptome", ul: ["Verfärbungen und Flecken", "Empfindlichkeit bei Süßem, Kaltem und Warmem", "Schmerzen beim Kauen"] },
      { h: "Vorbeugen", p: "Gründlich putzen, Zahnzwischenräume reinigen, nach dem Essen mit Wasser spülen oder zuckerfreien Kaugummi kauen – und regelmäßig zur Kontrolle und professionellen Zahnreinigung." }
    ] },
    dietachmair: { lead: "Christian Dietachmair erzählt, wie er nach schlechten Kindheitserfahrungen den Weg zum Zahnarzt nach Ungarn fand.", blocks: [
      { h: "Ein vielversprechender Anfang", p: "Überrascht hat ihn schon die kostenlose Telefonnummer und das ausgezeichnete Deutsch am Telefon. Das Angebot für zwei Implantate kam schnell, war übersichtlich – und lag über 50 % unter dem Kostenvoranschlag einer deutschen Klinik." }, { h: "Die Behandlung", p: "Zwei Implantate mit Knochenaufbau: Die Betäubung hat er kaum gespürt, der Eingriff war schmerzlos und schneller als gedacht – begleitet von der Rockmusik des Zahnarztes." },
      { h: "Ein glänzendes Lächeln aus Ungarn", p: "Nach der Einheilung folgten Aufbau und Kronen. Als Sänger steht er oft auf der Bühne: „Diesen Smile kann ich nun wieder bedenkenlos aufsetzen.“" }
    ] },
    erfahrungen: { lead: "Mundpropaganda ist die beste Quelle: Patientinnen und Patienten berichten, was ihre Behandlung zu einer positiven Erfahrung gemacht hat.", blocks: [
      { h: "Was den Unterschied macht", ul: ["Preis-Leistungs-Verhältnis", "Qualität der Arbeit", "Optimale Behandlungsplanung", "Atmosphäre und Betreuung"] }, { h: "Es berichten", p: "Sylvia Holler, Uwe Fischer, Christoph Königsecker, Manuela Stegmann und Karl Feichtenschlager. Uwe Fischer: „Hauptvorteil ist erstens, dass vieles auf einmal gemacht wird, man braucht nicht zu oft zu kommen. Zweitens: Das Preis-Leistungs-Verhältnis ist einfach weit besser als in Österreich.“" }
    ] },
    stadt: { lead: "Győr ist mit rund 125.000 Einwohnern die größte und modernste Stadt Westungarns – auf halbem Weg zwischen Wien und Budapest.", blocks: [
      { h: "Barocke Altstadt", p: "Barocke, romantische und klassizistische Häuser und Paläste, Museen, Kirchen und die Basilika – wie für Besucher geschaffen." },
      { h: "Feste im Jahr", ul: ["Juni: Győrer Sommer und Ungarisches Tanzfestival", "August: Kinderfestival, Barockhochzeit und Győrer Weinfest", "September: Festival der Ungarischen Traditionen", "Dezember: Weihnachtsmarkt im Lichterglanz"] },
      { h: "Industrie", p: "Im Internationalen Industriepark sind zahlreiche Firmen ansässig, darunter AUDI – dazu mehrere große Einkaufszentren." }
    ] },
    spaziergang: { lead: "Bei schönem Wetter lohnt sich der Spaziergang von der Klinik entlang der Raab bis in die historische Innenstadt.", blocks: [
      { h: "Die Route", p: "Der Bálint Mihály utca folgen, an der dritten Kreuzung in die Rába utca – oder auf dem Hochwasserdamm direkt am Fluss entlang." },
      { h: "Sehenswürdigkeiten", ul: ["Synagoge", "Széchenyi-István-Universität", "Radó-Insel", "Bischofsburg mit Aussichtsturm", "Karmelitenkirche", "Basilika", "Benediktiner-Gebäudekomplex", "Bootsfahrer-Denkmal", "Rathaus"] }
    ] },
    tipps: { lead: "Unsere Lieblingsorte in Győr – für die freie Zeit zwischen zwei Terminen.", blocks: [
      { h: "Tipps", ul: ["Árkád Einkaufszentrum – über 120 Geschäfte", "Kuglóf Art Konditorei", "La Mareda Restaurant", "Markthalle", "Gaststätte Arany Szarvas auf der Radó-Insel", "Xantus-János-Zoo", "Rába Quelle – Heil-, Thermal- und Erlebnisbad"] }
    ] },
    ausflug: { lead: "Verbinden Sie Ihren Termin mit einem kleinen Kurzurlaub in der Umgebung.", blocks: [
      { h: "Ausflugsziele", ul: ["Pannonhalma – die über 1000 Jahre alte Benediktinerabtei, ca. 20 km südlich (UNESCO-Welterbe)", "Tata – die Stadt der Wasser mit Burg und Seen", "Zirc – Zisterzienserabtei und Arboretum im Bakony", "Nagycenk – das Schloss der Familie Széchenyi"] }
    ] }
  }
};
