/* A főoldal magyar és angol szövegei. A német alap (content.js) fölé kerülnek (mélyen, tömböknél elemenként),
   ezért itt csak a szövegek szerepelnek – képek, árak számai, telefonszámok a német alapból jönnek. */
window.SZ_I18N = {
  hu: {
    partners: { label: "Partnereink anyagai és implantátumai" },
    meta: { title: "Fogászat Győrben – Smile Zentrum | Implantátum és fogpótlás", description: "Fogászati klinika Győrben, 1997 óta: implantátum 470 €-tól, korona 210 €-tól, saját fogtechnikai labor, 5 év garancia. Ingyenes első konzultáció." },
    notice: { text: "Karácsonyi nyitvatartás: 2026.12.19. és 2027.01.03. között zárva – sürgős esetben telefonos bejelentkezéssel december 21–23. és 28–30. között 8–17 óráig fogadunk." },
    menu: [{ label: "Rólunk" }, { label: "Kezelések" }, { label: "Árak" }, { label: "Csapat" }, { label: "Utazás és szállás" }, { label: "Magazin" }, { label: "Kapcsolat" }],
    ui: {
      skip: "Ugrás a tartalomra", menuOpen: "Menü megnyitása", menuClose: "Menü bezárása", noticeClose: "Értesítés bezárása", lang: "Nyelv",
      hotSmall: "Telefon", topCta: "Időpontot kérek", more: "Részletek", read: "Tovább olvasom", close: "Bezárás",
      offer: "Ingyenes árajánlat", call: "Hívás", watch: "Videó lejátszása",
      atUs: "nálunk", saveLbl: "Az Ön megtakarítása kb.", ourPrice: "Az Ön kezelése nálunk", saveChip: "{s} megtakarítás · −{p}%", upTo: "Akár {s} megtakarítás a svájci árakhoz képest.", avg: "Átlagár", us: "Smile Zentrum Győr",
      pct: "Ez nagyjából {p}%-kal kevesebb, mint {land}.", choose: "Válasszon legalább egy kezelést.",
      lands: { at: "Ausztria", de: "Németország", ch: "Svájc" }, landIn: { at: "Ausztriában", de: "Németországban", ch: "Svájcban" },
      landGroup: "Összehasonlítás", less: "kevesebb", plus: "több",
      calcMsg: "Érdekel: {list}. Kérek pontos árajánlatot.",
      filterGroup: "Szakterület szűrése", portrait: "Portré", since: "A Smile Zentrumban {y} óta",
      prevRev: "Előző vélemény", nextRev: "Következő vélemény", revOrig: "Eredeti, német nyelvű vélemények osztrák és német páciensektől.",
      compare: "Összehasonlító ajánlatot kérek", faqMore: "Nem találja a kérdését? Hívjon minket, vagy <a href=\"#kontakt\">írjon nekünk</a>.",
      free: "ingyenes", hu: "Magyarország", email: "E-mail", addr: "Cím", phoneHrs: "Telefonon elérhető", route: "Útvonal a Google Térképen",
      clinic: "Klinika", contactH: "Kapcsolat", legal: "Jogi információk", imprint: "Impresszum", privacy: "Adatvédelem", login: "Belépés",
      impText: "A cégjegyzékszám, az adószám és az illetékes kamara élesítés előtt kerül ide. A részletes adatkezelési tájékoztató (GDPR) is itt jelenik meg.",
      mapBorder: "Határ AT | HU", mapCap: "Határ → Smile Zentrum<br>az M1-es autópályán", mapTime: "≈ 30 perc",
      perNight: "éjszakánként reggelivel", single: "Egyágyas", double: "Kétágyas", toClinic: "a klinikáig",
      navSub: { geschichte: "Történetünk", labor: "Fogtechnikai labor", galerie: "Fotók", videos: "Videók", behandlungen: "Kezelések", ablauf: "A kezelés menete", garantie: "Garancia", sparrechner: "Árkalkulátor", preise: "Árlista", team: "Orvosaink", stimmen: "Vélemények", anreise: "Megközelítés", unterkunft: "Szállás", gyor: "Győr", magazin: "Magazin", ratgeber: "Blog", faq: "Gyakori kérdések" }, legUs: "Ár nálunk", legSave: "Az Ön megtakarítása", legLine: "Összehasonlító vonal: a mi árunk", openYes: "Most elérhetők vagyunk", openTill: "Ma {h} óráig · hívjon minket", openNo: "Most zárva vagyunk", openNext: "H–P 8–18 óra · szívesen visszahívjuk", openHol: "Karácsonyi szünet", openHolT: "Sürgős esetben telefonos bejelentkezéssel", whatsapp: "Írjon WhatsAppon", stayWeb: "Weboldal", stayMap: "Térkép", stayBook: "Szobafoglalás telefonon", stayMsg: "Kérem, foglaljanak nekem szobát: {n}. Érkezés: ",
      mbarCall: "Hívás", mbarOffer: "Ajánlat", guarantee: "5 év garancia",
      form: {
        title: "Az Ön kérése", legend: "Miben segíthetünk?",
        topics: ["Ingyenes árajánlat", "Visszahívás", "Első konzultáció", "Kérdés"],
        name: "Név", contact: "Telefon vagy e-mail", when: "Mikor hívhatjuk vissza?",
        whenOpts: ["Mindegy – amikor alkalmas", "9:00 – 12:00", "12:00 – 14:00", "14:00 – 17:00", "17:00 után"],
        msg: "Üzenet", msgPh: "pl. Hiányzik két őrlőfogam, és van egy osztrák árajánlatom …", wish: "Visszahívás"
      },
      msgs: { missing: "Kérjük, adja meg a nevét, telefonszámát vagy e-mail-címét és egy rövid üzenetet.", sending: "Küldés …", ok: "Köszönjük! Megkaptuk kérését, hamarosan jelentkezünk.", err: "A küldés nem sikerült. Kérjük, hívjon minket telefonon." },
      quiz: { step: "{n}. kérdés / {t}", next: "Tovább", back: "Vissza", restart: "Újrakezdés", send: "Elküldöm a csapatnak", msgIntro: "Implantátum-teszt eredménye:" }
    },
    hero: {
      kicker: "Fogászati klinika · 1997 óta",
      title: "Fogászati klinika Győrben – 30 percre a határtól.",
      text: "Praxisfilozófiánk alapja a minőségi fogászati ellátás, elérhető áron. Gondos tájékoztatás, személyre szabott kezelési terv, saját fogtechnikai labor és 5 év garancia.",
      btn: "Ingyenes árajánlat", btn2: "Megtakarítás kiszámítása",
      alt: "A Smile Zentrum üvegtetős váróterme türkiz fotelekkel és növényekkel",
      alt2: "A Smile Zentrum kétszintes épülete Győrben",
      route: "Határ (Hegyeshalom) → Smile Zentrum", routeTime: "kb. 30 perc",
      stats: [{ l: "alapítás Győrben" }, { l: "kezelőhelyiség" }, { n: "5 év", l: "garancia a fogpótlásra" }, { l: "pácienseink értékelése" }]
    },
    usp: ["Német nyelvű ellátás", "Saját labor 11 fogtechnikussal", "5 év garancia", "Ingyenes reptéri transzfer", "Ugyanaz a pénztári támogatás, mint otthon", "Nobel Biocare, Camlog és Cortex implantátumok"],
    calc: {
      kicker: "Árkalkulátor", title: "Szeretné tudni, mennyit spórolhat, ha fogászati kezelését Magyarországon végezteti?",
      text: "Kalkulátorunk segítségével összehasonlíthatja, hogy egy adott kezelés átlagosan mennyibe kerül Ausztriában, Németországban és Svájcban, illetve nálunk, a Smile Zentrumban.",
      note: "Irányárak anyaggal, laborral és orvosi díjjal. Kötelező érvényű ajánlatot az ingyenes első vizsgálat után vagy a röntgenképe alapján adunk.",
      btn: "Pontos árajánlatot kérek",
      items: [{ name: "Fogimplantátum" }, { name: "Fémkerámia korona" }, { name: "Cirkónium korona" }, { name: "3 tagú fémkerámia híd" }, { name: "3 tagú cirkónium híd" }, { name: "Teleszkóp korona" }]
    },
    quiz: {
      kicker: "Implantátum-teszt", title: "Implantátumra van szüksége?",
      text: "Ha hiányzó fogak pótlásáról van szó, az implantátumok jelentik a legkorszerűbb megoldást. Válaszoljon öt rövid kérdésre, és munkatársunk egy munkanapon belül jelentkezik egy első felméréssel.",
      done: "Köszönjük! A válaszai alapján már jól fel tudjuk mérni a helyzetét. Küldje el nekünk, és jelentkezünk.",
      items: [
        { q: "Hány foga hiányzik jelenleg?", a: ["Az összes", "Több mint 6", "3–6", "Kevesebb mint 3"] },
        { q: "Mi tartotta vissza eddig az implantációtól?", a: ["A költségek", "Félelem a beavatkozástól", "Nem tudom, nálam lehetséges-e", "Eddig nem volt rá időm"] },
        { q: "Visel most fogpótlást?", a: ["Implantátumot", "Hidat vagy koronát", "Rész- vagy teljes fogsort", "Nem viselek"] },
        { q: "Mióta áll fenn a fogproblémája?", a: ["Kevesebb mint 6 hónapja", "6–12 hónapja", "1–3 éve", "Több mint 3 éve"] },
        { q: "Mikor kezdené a kezelést?", a: ["Egy hónapon belül", "1–3 hónapon belül", "3–6 hónapon belül", "Még nem tudom"] }
      ]
    },
    services: {
      kicker: "Kezelések", title: "Fogászati kezelések",
      text: "Fogászati kezelések széles körét kínáljuk – a fogkőeltávolítástól az All-on-4 fix fogakig.",
      items: [
        { title: "Fogimplantátum", text: "Négy tapasztalt implantológus, 3D-CT-s tervezés, azonnali implantáció – Nobel Biocare, Camlog és Cortex implantátumokkal.", price: "470 €-tól", alt: "Implantológus és asszisztens kezelés közben" },
        { title: "Koronák és hidak", text: "Fémkerámia vagy teljes cirkónium, precízen a saját laborunkban – a híd gyakran egy hét alatt kész.", price: "210 €-tól", alt: "Fogtechnikus koronát készít a klinika laborjában" },
        { title: "All-on-4", text: "Rögzített fogak négy implantátumon – ideiglenesen már 24 óra alatt, gyakran csontpótlás nélkül.", price: "7 500 €-tól / állcsont" },
        { title: "Héjak (veneer)", text: "Lehelletvékony kerámiahéjak saját laborból – szebb forma és szín, a kis rések bezárása.", price: "450 € / fog" },
        { title: "Fogfehérítés", text: "Biolase lézer vagy Philips ZOOM! – kb. egy óra alatt több árnyalattal világosabb fogak.", price: "240 €-tól / állcsont" },
        { title: "Nuvola láthatatlan fogszabályozó", text: "Olasz, átlátszó sínek – az eredményt előre látja 3D-ben.", price: "1 490 €-tól" },
        { title: "Csontpótlás és sinuslift", text: "Geistlich Bio-Oss anyaggal, többnyire az implantációval egy ülésben.", price: "270 €-tól" },
        { title: "Szájsebészet", text: "Küret, gyökércsúcs-rezekció és műtéti foghúzás – kíméletesen, fájdalommentesen.", price: "egyedi árajánlat" },
        { title: "Teleszkópos fogsor", text: "Kivehető, mégis stabil – látható kapcsok nélkül, kb. 8 munkanap alatt elkészül.", price: "1 230 €-tól" },
        { title: "Rejtett elhorgonyzású fogsor", text: "Kombinált pótlás rögzített hídból és kapocs nélküli részleges fogsorból.", price: "egyedi árajánlat" },
        { title: "Stéges fogsor", text: "Fogsor négy implantátumra rögzített stégen – szájpadlás nélkül, biztos tartással.", price: "egyedi árajánlat" },
        { title: "Kopott fogak", text: "A foghossz, a forma és a harapás helyreállítása – a lehető legkíméletesebben.", price: "lelet alapján" },
        { title: "Tömések és inlayek", text: "Fogszínű kompozit és kerámia betétek, amelyek megőrzik a saját fogat.", price: "egyedi árajánlat" },
        { title: "Fogkő-eltávolítás", text: "Ultrahang, Air-Flow és polírozás 30–45 perc alatt – fájdalommentesen.", price: "40 €-tól" }
      ]
    },
    lab: {
      kicker: "Saját fogtechnikai labor", title: "Saját fogtechnikai laborunk",
      text: "2000 óta 11 fogtechnikusunk – átlagosan több mint 15 év tapasztalattal – házon belül készíti a koronákat, hidakat és fogsorokat. Az orvos és a technikus naponta, rövid úton egyezteti a színt és a formát. A cirkóniumvázak CAD/CAM-technológiával készülnek, és Önnek kevesebbszer kell utaznia.",
      alt: "Fogtechnikus a Smile Zentrum laborjában", alt2: "Fogtechnikusok digitális tervezés közben",
      points: ["Digitális lenyomat 3Shape TRIOS 3-mal – lenyomatkanál nélkül", "Cirkónium és fémkerámia CAD/CAM-gyártással", "Javítás, ideiglenes pótlás és harapásemelő sín házon belül"]
    },
    journey: {
      kicker: "A kezelés menete", title: "Először jár nálunk? Így zajlik a kezelés",
      steps: [
        { title: "Árajánlatkérés", text: "Küldje el meglévő kezelési tervét vagy friss röntgenképét – irányadó ajánlatot kap." },
        { title: "Ingyenes konzultáció", text: "Vizsgálat, röntgen és személyre szabott kezelési terv. Kérésére még aznap el is kezdjük." },
        { title: "Kezelés Győrben", text: "Állandó orvos, segítőkész csapat. Szívesen foglalunk szobát partnerpanziónkban." },
        { title: "Garancia és utógondozás", text: "5 évre szóló garanciajegyet kap. A számlát a szokásos módon benyújthatja a pénztárnak." }
      ],
      docsTitle: "Az első alkalomra hozza magával",
      docs: ["Allergiaigazolás (ha van)", "Gyógyszereinek listája", "Véralvadásgátló szedésekor háziorvosi igazolás", "Friss röntgen vagy 3D-CT (ha van)"],
      pdf: "Anamnézislap (PDF)", pdfNote: "Töltse ki otthon és hozza magával – így rövidebb a várakozás."
    },
    guarantee: {
      kicker: "Garancia", title: "5 év garancia",
      text: "A kezelés végén garanciajegyet kap. Ez igazolja, hogy fogpótlásához csak világszerte elismert anyagokat használtunk, és 5 évig érvényes minden laborban készült fogpótlásra és a nálunk beültetett implantátumokra.",
      condTitle: "Feltételek", cond: ["Megfelelő szájhigiénia", "Az orvosi utasítások betartása", "A fogpótlás szakszerű ápolása", "A kezelés teljes kifizetése", "A kontrollidőpontok betartása"],
      ctrlTitle: "Kontrollok", ctrl: ["Implantátumos pótlás: első kontroll 6 hónapon belül", "Egyéb fogpótlás: első kontroll 12 hónap után", "Ezután 12 havonta"]
    },
    travel: {
      kicker: "Megközelítés", title: "Könnyű megközelíthetőség, ingyenes saját parkoló",
      text: "Fogászatunk autóval, vonattal és repülővel is egyszerűen megközelíthető.",
      photoAlt: "A Smile Zentrum kétszintes épülete a térrel és a parkolóval",
      photoCap: "Bálint Mihály utca 121. – ingyenes parkoló az udvarunkban",
      timesTitle: "Menetidő hozzánk",
      timesNote: "Tájékoztató értékek autóval, dugó nélkül.",
      times: [
        { from: "Hegyeshalom, határ", t: "kb. 30 perc" },
        { from: "Pozsony", t: "kb. 1 óra" },
        { from: "Bécs", t: "kb. 1 óra 15 perc" }
      ],
      gps: "GPS: 47° 40′ 43.5″ É, 17° 36′ 57.8″ K",
      tabs: [
        { label: "Autóval", title: "A határtól kb. 30 perc", text: "Hegyeshalomtól az M1-es autópályán a „Sopron, Csorna, Győr” lehajtóig, majd Győr-Centrum felé. A harmadik lámpánál balra a Kossuth Lajos utcába, a Lidl után kétszer jobbra (Selyem utca, Bálint Mihály utca). Ingyenes parkolás az udvaron.", tip: "Tipp: a Győr-Moson-Sopron vármegyei matrica gyakran elég, és olcsóbb az országosnál." },
        { label: "Vonattal", title: "Győri pályaudvar – 5 perc taxival", text: "Közvetlen vonatok Bécsből és Budapestről. A győri pályaudvarról taxival kb. 5 perc alatt, nagyjából 8–10 €-ért ér a klinikára.", tip: "Célállomásként „Győr”-t adja meg." },
        { label: "Repülővel", title: "Ingyenes reptéri transzfer", text: "Bécsbe, Budapestre vagy Pozsonyba érkezik? Ingyenesen elhozzuk a repülőtérről, és vissza is visszük. Előbb egyeztessen időpontot, utána foglalja a járatot, és küldje el a járatszámot és az időpontokat.", tip: "A transzfer Bécsből, Budapestről és Pozsonyból érhető el." }
      ]
    },
    stay: {
      kicker: "Szállás", title: "Szállás a klinika közelében",
      text: "Szívesen foglalunk szobát partnerpanziónkban vagy az Ön által választott szálláson – ehhez elég felhívnia minket. Az árak a szállások saját árai, és változhatnak.",
      items: [
        { dist: "6–7 perc gyalog", text: "Közvetlenül a Rába partján, 2019-ben felújítva: 12 klimatizált szoba, bőséges reggeli, zárt ingyenes parkoló, nagy udvari terasz.", single: "60 €", double: "70 €", alt: "A Relax Panzió szobája Győrben" },
        { dist: "Belváros, Radó-sziget", text: "Csendes környezet a Radó-szigeten, részben erkélyes szobák, hangulatos étterem a házban.", single: "59 €-tól", double: "69 €-tól", alt: "Szoba a Radó-szigeti Hotel ICON-ban" },
        { dist: "kb. 3 km", text: "Négycsillagos szálloda az Árkád mellett, Podium étterem nemzetközi konyhával.", single: "95 €-tól", double: "95 €-tól", alt: "A győri Hotel Famulus előcsarnoka" }
      ]
    },
    team: {
      kicker: "Orvoscsapat", title: "Bemutatkozik a győri Smile Zentrum Fogászat csapata",
      text: "Fogorvosaink egy összeszokott, magasan képzett, tapasztalt csapatot alkotnak. Orvos és páciens nálunk évek múltán is régi ismerősként üdvözli egymást.",
      filters: [{ label: "Mindenki" }, { label: "Implantológia" }, { label: "Szájsebészet" }, { label: "Esztétika" }, { label: "Fogpótlás" }],
      items: [
        { name: "Dr. Bánhidi Balázs", role: "Implantológus, szájsebész szakorvos, fogpótlás" },
        { name: "Dr. Kövér Balázs", role: "Implantológus, szájsebész szakorvos, fogpótlás" },
        { name: "Dr. Kiss Bence", role: "Implantológus, szakorvos, esztétikai fogászat, fogpótlás" },
        { name: "Dr. Gulyás Ádám", role: "Implantológus, szakorvos" },
        { name: "Dr. Gáspár Hella", role: "Szakorvos, esztétikai fogászat, fogpótlás – 1997 óta a csapatban" },
        { name: "Dr. Bereczki Katalin", role: "Szakorvos, esztétikai fogászat, fogpótlás" },
        { name: "Dr. Nagy Zsuzsanna", role: "Szakorvos, esztétikai fogászat, fogpótlás" },
        { name: "Dr. Hargitai Máté", role: "Szakorvos, esztétikai fogászat és mikroszkópos gyökérkezelés" },
        { name: "Dr. Brasnyó Annamária", role: "Szakorvos, esztétikai fogászat" },
        { name: "Dr. Opra Zsuzsanna", role: "Szakorvos, esztétikai fogászat" }
      ]
    },
    story: {
      kicker: "Rólunk", title: "1997 óta Győrben",
      alt: "A Smile Zentrum a győri Bálint Mihály utca 121. alatt",
      items: [
        { text: "Megnyitás tavasszal egy győri családi házban, nyolcfős csapattal. Dr. Gáspár Hella kezdettől velünk van." },
        { text: "Saját fogtechnikai labor alapítása a gyors, minőségi fogpótlásért." },
        { text: "Költözés a Bálint Mihály utca 121. alatti új, kétszintes klinikaépületbe – közel az autópályához és a belvároshoz." },
        { year: "Ma", text: "Tizenkét kezelő, panoráma-röntgen, 3D-CT és digitális lenyomatvétel." }
      ]
    },
    gallery: {
      kicker: "Fotók", title: "Csapatunk kellemes, barátságos légkörben várja Önt",
      text: "A kezelések modern eszközparkkal felszerelt rendelőkben zajlanak. Páciensei kényelmét otthonos, tágas, klimatizált váró szolgálja.",
      items: [{ alt: "Földszinti társalgó üvegpadlóval és türkiz fotelekkel" }, { alt: "A Smile Zentrum recepciója" }, { alt: "Kezelés három munkatárssal" }, { alt: "Modern kezelőszék világos helyiségben" }, { alt: "Felvétel a 3D-CT-ben" }, { alt: "Ülősarok tájékoztató anyagokkal" }, { alt: "Kezelés, a képernyőn a röntgenkép" }, { alt: "Személyes konzultáció a társalgóban" }, { alt: "A klinika épülete kerttel" }]
    },
    videos: {
      kicker: "Videók", title: "Videógaléria",
      items: [{ title: "Repülés a kezelőink között" }, { title: "Saját fogtechnikai laborunk" }, { title: "Pácienseink mesélnek" }, { title: "Az implantációról" }, { title: "Fémkerámia vagy cirkónium?" }, { title: "Modern diagnosztika" }, { title: "Fogfehérítés – kérdések és tények" }, { title: "Miért fontos a professzionális fogtisztítás?" }, { title: "Egy páciens utazása" }, { title: "Fogászat és városnézés Győrben" }],
      more: "Összes videó a YouTube-on"
    },
    reviews: {
      kicker: "Vélemények", title: "Pácienseink mondták",
      items: [{ doc: "Dr. Brasnyó Annamária páciense" }, { doc: "Dr. Opra Zsuzsanna páciense" }, { doc: "Dr. Gáspár Hella páciense" }, { doc: "Dr. Bereczki Katalin páciense" }, { doc: "Dr. Opra Zsuzsanna páciense" }, { doc: "Dr. Kövér Balázs páciense" }, { doc: "Dr. Opra Zsuzsanna páciense" }, { doc: "Dr. Brasnyó Annamária páciense" }, { doc: "Dr. Opra Zsuzsanna páciense" }, { doc: "Dr. Brasnyó Annamária páciense" }, { doc: "Dr. Gáspár Hella páciense" }, { doc: "Dr. Nagy Zsuzsanna páciense" }, { doc: "Dr. Kövér Balázs páciense" }, { doc: "Dr. Bánhidi Balázs páciense" }, { doc: "Dr. Bánhidi Balázs páciense" }, { doc: "Dr. Bánhidi Balázs páciense" }, { doc: "Dr. Brasnyó Annamária páciense" }, { doc: "Dr. Kövér Balázs páciense" }]
    },
    prices: {
      kicker: "Árak", title: "Árlista",
      text: "Minden ár tartalmazza az anyag- és laborköltséget, valamint az orvosi díjat.",
      note: "Van már árajánlata Ausztriából, Németországból vagy Svájcból? Küldje el – összehasonlító ajánlatot készítünk.",
      groups: [
        { title: "Diagnosztika és megelőzés", items: [{ name: "Első vizsgálat és árajánlat", price: "ingyenes" }, { name: "Digitális panoráma-röntgen" }, { name: "Professzionális fogkő-eltávolítás", price: "40 €-tól" }] },
        { title: "Implantológia", items: [{ name: "Fogimplantátum", price: "470 €-tól" }, { name: "Implantátum koronával", price: "930 €-tól" }, { name: "Csontpótlás" }, { name: "Sinuslift" }, { name: "All-on-4 (állcsontonként)", price: "7 500 €-tól" }, { name: "All-on-6 (állcsontonként)", price: "11 250 €-tól" }] },
        { title: "Korona, híd és fogpótlás", items: [{ name: "Fémkerámia korona", price: "210 €-tól" }, { name: "Cirkónium korona", price: "370 €-tól" }, { name: "3 tagú fémkerámia híd", price: "630 €-tól" }, { name: "3 tagú cirkónium híd", price: "1 110 €-tól" }, { name: "Teleszkóp korona", price: "340 €-tól" }, { name: "Teleszkópos fogsor", price: "1 230 €-tól" }] },
        { title: "Esztétika", items: [{ name: "Kerámia héj (fogankként)" }, { name: "Biolase lézeres fehérítés (állcsontonként)" }, { name: "Philips ZOOM! fehérítés (mindkét állcsont)" }, { name: "Nuvola fogszabályozó – enyhe korrekció", price: "1 490 €-tól" }, { name: "Nuvola fogszabályozó – összetett korrekció", price: "4 100 €-tól" }, { name: "Fogszabályozási diagnózis és 3D-terv", price: "400 €-tól" }] }
      ]
    },
    gyor: {
      kicker: "Győr", title: "Győr – a találkozások városa",
      text: "Győr félúton van Bécs és Budapest között – barokk belvárossal, termálfürdővel és jó konyhával. Tippjeink a kezelések közötti időre:",
      items: [
        { title: "Győr – a találkozások városa", text: "Nyugat-Magyarország legnagyobb városának története, fesztiváljai és ipari öröksége.", alt: "Kilátás a győri belvárosra" },
        { title: "Séta a belvárosba", text: "A klinikától a Rába mentén a bazilikáig – minden látnivalóval.", alt: "A Rába és a Radó-sziget" },
        { title: "Helyi tippek", text: "Az állatkerttől a vásárcsarnokon át a termálfürdőig és a hangulatos éttermekig.", alt: "Árus a győri vásárcsarnokban" },
        { title: "Kirándulások a környéken", text: "Pannonhalma, Tata, Zirc és Nagycenk – rövid kirándulások Győr körül.", alt: "A Pannonhalmi Főapátság a dombon" }
      ]
    },
    blog: {
      kicker: "Blog", title: "Miben segíthetünk?",
      items: [
        { title: "Digitális lenyomat – beszélgetés Dr. Kiss Bencével", text: "Pontos 3D-szkennelés lenyomatanyag helyett: mikor érdemes?", alt: "Fogorvos és fogtechnikus tervez a képernyőn" },
        { title: "Azonnali implantáció – beszélgetés Dr. Kiss Bencével", text: "Gyorsabban rögzített fogak – és amire igazán figyelni kell.", alt: "Implantológus kezelés közben" },
        { title: "Fogkezelés Magyarországon – minőség és korrekt árak", text: "Miért jönnek hozzánk páciensek Ausztriából, Németországból és Svájcból?", alt: "A Smile Zentrum kívülről" },
        { title: "Miért kell pótolni a hiányzó fogakat?", text: "Mit jelent egy foghiány a harapásra, az állcsontra és a szomszédos fogakra nézve?", alt: "Kezelőhelyiség a Smile Zentrumban" },
        { title: "Beszéljünk a fogszuvasodásról!", text: "Fogaink három legnagyobb ellensége – és a megelőzés.", alt: "Fogorvosnő kontrollvizsgálat közben" },
        { title: "„Magyarországon kaptam vissza a mosolyom”", text: "Christian Dietachmair mesél külföldi fogorvosi élményéről.", alt: "Páciens és munkatárs a recepción" },
        { title: "Tapasztalatok magyar fogorvosokkal", text: "Öt páciens meséli el, mi tette számukra pozitívvá a kezelést.", alt: "Recepció munkatársakkal és páciensekkel" }
      ]
    },
    magazin: {
      kicker: "Magazin", title: "A Smile Zentrum magazinja",
      text: "Több mint 100 oldal a klinikáról, az orvoscsapatról és a fogtechnikai laborról – mellé győri útikalauz várostérképpel, bennfentes tippekkel és szállásajánlóval, pácienstörténetek, sőt egy gulyásrecept is.",
      lang: "A magazin német nyelvű.",
      read: "Magazin online", dl: "Letöltés PDF-ben (13 MB)", jump: "Ugrás ide", full: "Teljes képernyő", exitFull: "Bezárás", hint: "Lapozáshoz kattintson az oldalra, húzza el, vagy használja a nyílbillentyűket.", page: "Oldal", prev: "Előző oldal", next: "Következő oldal",
      chapters: [{ t: "A Smile Zentrum fogászati klinika" }, { t: "Képgaléria" }, { t: "A rendelőből" }, { t: "Üdvözöljük Győrben" }, { t: "Útikalauz" }, { t: "Pácienseink mesélik" }, { t: "Kikapcsolódás" }]
    },
    faq: {
      kicker: "Gyakori kérdések", title: "A legfontosabb információk egy helyen",
      items: [
        { q: "Ad támogatást a pénztáram?", a: "Igen. 2004 óta az állami pénztáraknak EU-szerte el kell fogadniuk az eredeti számlát, és ugyanazt a fix támogatást kell fizetniük. A mi számláinkat tehát ugyanúgy elismerik, mint egy osztrák vagy német rendelőét – az önrész pedig áraink miatt jóval kisebb." },
        { q: "Milyen garanciát kapok?", a: "Írásos garanciajegyet kap 5 évre minden laborban készült fogpótlásra és a nálunk beültetett implantátumokra. Feltétel a jó szájhigiénia és a kontrollok betartása." },
        { q: "Tényleg ingyenes az első konzultáció?", a: "Igen. Az első vizsgálat és az árajánlat ingyenes. Kérésre ugyanarra a napra első kezelési időpontot is foglalunk – így megspórolhat egy utat." },
        { q: "Hányszor kell Győrbe jönnöm?", a: "A kezeléstől függ. A híd saját laborunknak köszönhetően gyakran egy hét alatt kész, a teleszkópos fogsor kb. 8 munkanap alatt. Implantátumnál a csontnak 3–6 hónap kell a gyógyuláshoz, ezért általában két alkalom szükséges." },
        { q: "Fáj az implantáció?", a: "Általában helyi érzéstelenítés is elég: a beavatkozás alatt rezgést és enyhe nyomást érez, fájdalmat nem. Egy implantátum beültetése átlagosan 30–60 perc. Az utána következő napokra orvosa pontos útmutatást ad." },
        { q: "Segítenek a szállásban és az utazásban?", a: "Szívesen. Szobát foglalunk partnerpanziónkban vagy az Ön által választott szálláson. A bécsi, budapesti és pozsonyi repülőtérről ingyen elhozzuk." },
        { q: "Milyen iratokat hozzak?", a: "Ha van: allergiaigazolást, gyógyszerlistát és friss röntgent vagy 3D-CT-t. Ha véralvadásgátlót szed, és foghúzás vagy implantáció várható, hozza el a háziorvos igazolását a gyógyszer elhagyásáról vagy átállításáról." }
      ]
    },
    contact: {
      kicker: "Kapcsolat", title: "Kérdése van? Forduljon hozzánk bizalommal",
      text: "Ha tájékozódni szeretne a fogpótlások, fogászati kezelések árairól vagy azok menetéről, írjon nekünk vagy hívjon minket. Összehasonlítaná árainkat? Küldje el meglévő árajánlatát vagy aktuális röntgenfelvételét, és elkészítjük árkalkulációnkat.",
      address: "Bálint Mihály utca 121, 9025 Győr",
      free: [{ land: "Ausztria" }, { land: "Németország" }, { land: "Svájc" }],
      hours: [{ d: "Hétfő – péntek" }, { d: "Szombat (telefonon)" }],
      btn: "Üzenet küldése", privacy: "Adatait kizárólag kérése megválaszolásához használjuk."
    },
    footer: { text: "Fogászati klinika Győrben, osztrák, német, svájci és magyar pácienseknek." }
  },

  en: {
    partners: { label: "Materials and implants from our partners" },
    meta: { title: "Dental Clinic Hungary – Smile Zentrum Győr | Implants & Crowns", description: "Dental clinic in Győr, 30 minutes from the Austrian border: implants from €470, crowns from €210, own dental lab, 5-year guarantee, German-speaking team since 1997. Free first consultation." },
    notice: { text: "Christmas opening hours: closed from 19 Dec 2026 to 3 Jan 2027 – emergencies by phone appointment on 21–23 and 28–30 December, 8 am–5 pm." },
    menu: [{ label: "About us" }, { label: "Treatments" }, { label: "Prices" }, { label: "Team" }, { label: "Your stay" }, { label: "Magazine" }, { label: "Contact" }],
    ui: {
      skip: "Skip to content", menuOpen: "Open menu", menuClose: "Close menu", noticeClose: "Close notice", lang: "Language",
      hotSmall: "Free call from Austria", topCta: "Book a consultation", more: "Learn more", read: "Read more", close: "Close",
      offer: "Free quote", call: "Call", watch: "Play video",
      atUs: "with us", saveLbl: "You save approx.", ourPrice: "Your treatment with us", saveChip: "{s} cheaper · −{p}%", upTo: "Up to {s} less than in Switzerland.", avg: "Average", us: "Smile Zentrum Győr",
      pct: "That is about {p}% less than {land}.", choose: "Choose at least one treatment.",
      lands: { at: "Austria", de: "Germany", ch: "Switzerland" }, landIn: { at: "in Austria", de: "in Germany", ch: "in Switzerland" },
      landGroup: "Compare with", less: "fewer", plus: "more",
      calcMsg: "I am interested in: {list}. Please send me a detailed quote.",
      filterGroup: "Filter by specialty", portrait: "Portrait of", since: "At Smile Zentrum since {y}",
      prevRev: "Previous review", nextRev: "Next review", revOrig: "Original reviews in German by our patients from Austria and Germany.",
      compare: "Request a comparison quote", faqMore: "Your question isn’t here? Call us free of charge or <a href=\"#kontakt\">write to us</a>.",
      free: "toll-free", hu: "Hungary", email: "Email", addr: "Address", phoneHrs: "Phone hours", route: "Plan route in Google Maps",
      clinic: "Clinic", contactH: "Contact", legal: "Legal", imprint: "Legal notice", privacy: "Privacy", login: "Login",
      impText: "Company registration number, tax number and the competent chamber will be added before publication. The full privacy policy (GDPR) will also appear here.",
      mapBorder: "Border AT | HU", mapCap: "Border → Smile Zentrum<br>via the M1 motorway", mapTime: "≈ 30 min",
      perNight: "per night incl. breakfast", single: "Single room", double: "Double room", toClinic: "to the clinic",
      navSub: { geschichte: "Our story", labor: "Dental lab", galerie: "Photos", videos: "Videos", behandlungen: "Treatments", ablauf: "How it works", garantie: "Guarantee", sparrechner: "Calculator", preise: "Price list", team: "Our dentists", stimmen: "Reviews", anreise: "Getting here", unterkunft: "Accommodation", gyor: "Győr", magazin: "Magazine", ratgeber: "Blog", faq: "FAQ" }, legUs: "Our price", legSave: "Your saving", legLine: "Reference line: our price", openYes: "We are available now", openTill: "Today until {h}:00 · call us free", openNo: "Currently closed", openNext: "Mon–Fri 8 am–6 pm · we will call you back", openHol: "Christmas break", openHolT: "Emergencies by phone appointment", whatsapp: "Message us on WhatsApp", stayWeb: "Website", stayMap: "Map", stayBook: "Book a room by phone", stayMsg: "Please book a room for me: {n}. Arrival: ",
      mbarCall: "Free call", mbarOffer: "Quote", guarantee: "5-year guarantee",
      form: {
        title: "Your enquiry", legend: "What is it about?",
        topics: ["Free quote", "Call-back", "First consultation", "Question"],
        name: "Name", contact: "Phone or email", when: "When may we call you back?",
        whenOpts: ["Any time", "9:00 – 12:00", "12:00 – 14:00", "14:00 – 17:00", "After 17:00"],
        msg: "Your message", msgPh: "e.g. I am missing two molars and have a treatment plan from Austria …", wish: "Call-back"
      },
      msgs: { missing: "Please enter your name, phone or email and a short message.", sending: "Sending …", ok: "Thank you! We have received your enquiry and will get back to you shortly.", err: "Sending failed. Please call us free of charge." },
      quiz: { step: "Question {n} of {t}", next: "Next", back: "Back", restart: "Start again", send: "Send result to the team", msgIntro: "My implant check:" }
    },
    hero: {
      kicker: "Dental clinic in Hungary · since 1997",
      title: "Your dental clinic in Hungary – 30 minutes from the border.",
      text: "High-quality, professional dental care at affordable prices, focused on patients from abroad. Careful advice, a treatment plan tailored to you, dentures from our own lab and a 5-year guarantee.",
      btn: "Free quote", btn2: "Calculate savings",
      alt: "Waiting area of Smile Zentrum with glass roof, turquoise armchairs and plants",
      alt2: "The two-storey Smile Zentrum building in Győr",
      route: "Nickelsdorf border → Smile Zentrum", routeTime: "approx. 30 min",
      stats: [{ l: "founded in Győr" }, { l: "treatment rooms" }, { n: "5 years", l: "guarantee on restorations" }, { l: "patient rating" }]
    },
    usp: ["German-speaking care", "Own lab with 11 technicians", "5-year guarantee", "Free airport transfer", "Same insurance subsidy as at home", "Nobel Biocare, Camlog and Cortex implants"],
    calc: {
      kicker: "Price calculator", title: "How much can you save on dental treatment in Hungary?",
      text: "Find out how much cheaper our prices are compared with Austria, Germany and Switzerland. Choose the treatment and quantity.",
      note: "Guide prices including materials, lab work and fees. You receive a binding quote after the free first examination or based on your X-ray.",
      btn: "Request a detailed quote",
      items: [{ name: "Dental implant" }, { name: "Metal-ceramic crown" }, { name: "Zirconia crown" }, { name: "3-unit metal-ceramic bridge" }, { name: "3-unit zirconia bridge" }, { name: "Telescopic crown" }]
    },
    quiz: {
      kicker: "Implant check", title: "Do you need implants?",
      text: "When it comes to replacing missing teeth, implants are the most modern solution. Answer five short questions and our team will get back to you within one working day with a first assessment.",
      done: "Thank you! Your answers already tell us a lot about your situation. Send them to us and we will get back to you.",
      items: [
        { q: "How many teeth are you missing?", a: ["All teeth", "More than 6", "3 to 6", "Fewer than 3"] },
        { q: "What has kept you from implant treatment so far?", a: ["The cost", "Fear of the procedure", "I don’t know if implants are possible for me", "I haven’t had time"] },
        { q: "Do you currently wear a restoration?", a: ["Implants", "Bridges or crowns", "Partial or full denture", "No restoration"] },
        { q: "How long have you had this dental problem?", a: ["Under 6 months", "6–12 months", "1–3 years", "Over 3 years"] },
        { q: "When would you like to start?", a: ["Within a month", "In 1–3 months", "In 3–6 months", "Not sure yet"] }
      ]
    },
    services: {
      kicker: "Treatments", title: "Dental treatments",
      text: "We offer a full range of treatments – from scale removal to fixed teeth with All-on-4.",
      items: [
        { title: "Dental implants", text: "Four experienced implantologists, 3D CT planning, immediate implantation – with Nobel Biocare, Camlog and Cortex implants.", price: "from €470", alt: "Implantologist and assistant during treatment" },
        { title: "Crowns & bridges", text: "Metal-ceramic or full zirconia, made precisely in our own lab – bridges often ready in a week.", price: "from €210", alt: "Dental technician working on a crown" },
        { title: "All-on-4", text: "Fixed teeth on four implants – temporary teeth within 24 hours, often without bone grafting.", price: "from €7,500 / jaw" },
        { title: "Veneers", text: "Wafer-thin ceramic shells from our lab for shape, colour and small gaps.", price: "€450 / tooth" },
        { title: "Teeth whitening", text: "Biolase laser or Philips ZOOM! – several shades lighter in about an hour.", price: "from €240 / jaw" },
        { title: "Nuvola aligners", text: "Invisible braces from Italy – see your result in 3D beforehand.", price: "from €1,490" },
        { title: "Bone grafting & sinus lift", text: "With Geistlich Bio-Oss, usually in the same session as the implant.", price: "from €270" },
        { title: "Oral surgery", text: "Curettage, apicoectomy and surgical extraction – gentle and pain-free.", price: "on request" },
        { title: "Telescopic denture", text: "Removable yet firm – no visible clasps, ready in about 8 working days.", price: "from €1,230" },
        { title: "Attachment denture", text: "Combined restoration of a fixed bridge and a clasp-free partial denture.", price: "on request" },
        { title: "Bar-retained denture", text: "Denture on four implants with a bar – palate-free and secure.", price: "on request" },
        { title: "Worn teeth", text: "Restoring tooth length, shape and bite – as conservatively as possible.", price: "after examination" },
        { title: "Fillings & inlays", text: "Tooth-coloured composite and ceramic inlays that preserve your own teeth.", price: "on request" },
        { title: "Scaling & cleaning", text: "Ultrasound, Air-Flow and polishing in 30–45 minutes – painless.", price: "from €40" }
      ]
    },
    lab: {
      kicker: "Own dental laboratory", title: "Our own dental laboratory",
      text: "Since 2000, our 11 dental technicians – with over 15 years of experience on average – have made crowns, bridges and dentures in-house. Dentist and technician agree on colour and shape every day. Zirconia frameworks are produced by CAD/CAM, and you save extra trips.",
      alt: "Dental technician at work in the Smile Zentrum lab", alt2: "Technicians during digital planning",
      points: ["Digital impressions with 3Shape TRIOS 3 – no trays", "CAD/CAM production of zirconia and metal-ceramic", "Repairs, temporaries and night guards in-house"]
    },
    journey: {
      kicker: "How it works", title: "New here? How your treatment works",
      steps: [
        { title: "Request a quote", text: "Send us your treatment plan or a recent X-ray – you will receive a guide quote." },
        { title: "Free consultation", text: "Examination, X-ray and a personal treatment plan. If you wish, we start the same day." },
        { title: "Treatment in Győr", text: "A permanent dentist and a caring team. We are happy to book a room in our partner guesthouse." },
        { title: "Guarantee & aftercare", text: "You receive a 5-year guarantee certificate. Submit your invoice to your insurer as usual." }
      ],
      docsTitle: "For your first appointment",
      docs: ["Allergy card (if available)", "List of your medication", "If you take blood thinners: confirmation from your GP", "Recent X-ray or 3D CT (if available)"],
      pdf: "Medical history form (PDF)", pdfNote: "Fill it in at home and bring it along – it saves waiting time."
    },
    guarantee: {
      kicker: "Guarantee", title: "5-year guarantee",
      text: "At the end of your treatment you receive a guarantee certificate. It confirms that only internationally recognised materials were used and is valid for 5 years on all lab-made restorations and implants placed at our clinic.",
      condTitle: "Conditions", cond: ["Good oral hygiene", "Following the dentist’s instructions", "Proper care of the restoration", "Full payment of the treatment", "Attending check-ups"],
      ctrlTitle: "Check-ups", ctrl: ["Implant restorations: first check within 6 months", "Other restorations: first check after 12 months", "Then every 12 months"]
    },
    travel: {
      kicker: "Getting here", title: "Convenient location, easy to reach",
      text: "You can reach us easily by car, train or plane.",
      photoAlt: "The two-storey Smile Zentrum building with its forecourt and car park",
      photoCap: "Bálint Mihály utca 121 – free parking in our courtyard",
      timesTitle: "Driving time to us",
      timesNote: "Approximate times by car, without traffic.",
      times: [
        { from: "Nickelsdorf border", t: "approx. 30 min" },
        { from: "Bratislava", t: "approx. 1 h" },
        { from: "Vienna", t: "approx. 1 h 15 min" }
      ],
      gps: "GPS: 47° 40′ 43.5″ N, 17° 36′ 57.8″ E",
      tabs: [
        { label: "By car", title: "About 30 minutes from Nickelsdorf", text: "Take the M1 motorway to the exit “Sopron, Csorna, Győr”, then follow Győr-Centrum. Turn left into Kossuth Lajos utca at the third traffic light, then twice right after Lidl (Selyem utca, Bálint Mihály utca). Free parking in the courtyard.", tip: "Tip: the county vignette for Győr-Moson-Sopron is often enough and cheaper than the national one." },
        { label: "By train", title: "Győr station – 5 minutes by taxi", text: "Direct trains from Vienna and Budapest. A taxi from Győr station takes about 5 minutes and costs approx. €8–10.", tip: "Enter “Győr” as your destination." },
        { label: "By plane", title: "Free airport transfer", text: "Landing in Vienna, Budapest or Bratislava? We pick you up and take you back free of charge. Please book your appointment first, then your flight, and send us flight number and times.", tip: "Transfer available from Vienna, Budapest and Bratislava." }
      ]
    },
    stay: {
      kicker: "Accommodation", title: "Where to stay",
      text: "We are happy to book a room for you – in our partner guesthouse or a place of your choice. Just give us a call. Prices are set by the accommodation and may change.",
      items: [
        { dist: "6–7 min walk", text: "Right on the Rába river, renovated in 2019: 12 air-conditioned rooms, generous breakfast, secure free parking, large courtyard terrace.", single: "€60", double: "€70", alt: "Room at Pension Relax in Győr" },
        { dist: "City centre, Radó Island", text: "Quiet location on Radó Island, some rooms with balcony, cosy restaurant in the house.", single: "from €59", double: "from €69", alt: "Room at Hotel ICON on Radó Island" },
        { dist: "approx. 3 km", text: "4-star hotel next to Árkád shopping centre, Podium restaurant with international cuisine.", single: "from €95", double: "from €95", alt: "Lobby of Hotel Famulus in Győr" }
      ]
    },
    team: {
      kicker: "Our dentists", title: "Meet the team of your dental clinic",
      text: "Our dentists are an experienced, highly professional team that has worked together for years. Even after many years, dentist and patient greet each other like old friends.",
      filters: [{ label: "All" }, { label: "Implantology" }, { label: "Oral surgery" }, { label: "Aesthetics" }, { label: "Prosthodontics" }],
      items: [
        { role: "Implantologist, oral surgeon, prosthodontics" },
        { role: "Implantologist, oral surgeon, prosthodontics" },
        { role: "Implantologist, specialist dentist, aesthetic dentistry, prosthodontics" },
        { role: "Implantologist, specialist dentist" },
        { role: "Specialist dentist, aesthetic dentistry, prosthodontics – on the team since 1997" },
        { role: "Specialist dentist, aesthetic dentistry, prosthodontics" },
        { role: "Specialist dentist, aesthetic dentistry, prosthodontics" },
        { role: "Specialist dentist, aesthetics & microscope-assisted root canal treatment" },
        { role: "Specialist dentist, aesthetic dentistry" },
        { role: "Specialist dentist, aesthetic dentistry" }
      ]
    },
    story: {
      kicker: "About us", title: "In Győr since 1997",
      alt: "Smile Zentrum at Bálint Mihály utca 121 in Győr",
      items: [
        { text: "Opened in spring in a family house in Győr with a team of eight. Dr. Hella Gáspár has been there from day one." },
        { text: "We open our own dental laboratory for high-quality restorations in a short time." },
        { text: "Move to the new two-storey clinic at Bálint Mihály utca 121 – close to the motorway and the old town." },
        { year: "Today", text: "Twelve treatment rooms, panoramic X-ray, 3D computed tomography and digital impressions." }
      ]
    },
    gallery: {
      kicker: "Photo gallery", title: "Our team welcomes you in a pleasant, friendly atmosphere",
      text: "With modern treatment rooms and a comfortable lounge.",
      items: [{ alt: "Ground-floor lounge with glass floor and turquoise armchairs" }, { alt: "Smile Zentrum reception" }, { alt: "Treatment with three staff members" }, { alt: "Modern dental chair in a bright room" }, { alt: "Scan in the 3D CT" }, { alt: "Seating area with information material" }, { alt: "Treatment with the X-ray on screen" }, { alt: "Personal consultation in the lounge" }, { alt: "Clinic building with garden" }]
    },
    videos: {
      kicker: "Videos", title: "Video gallery",
      items: [{ title: "Flight through our treatment rooms" }, { title: "Our in-house dental lab" }, { title: "Patients share their experience" }, { title: "Explained: implantation" }, { title: "Metal-ceramic vs. zirconia" }, { title: "Modern diagnostics" }, { title: "Whitening – questions and facts" }, { title: "Why professional cleaning?" }, { title: "A patient’s journey" }, { title: "Dentistry and sightseeing in Győr" }],
      more: "All videos on YouTube (German)"
    },
    reviews: {
      kicker: "Reviews", title: "Our reviews speak for themselves",
      items: [{ doc: "Patient of Dr. Annamária Brasnyó" }, { doc: "Patient of Dr. Zsuzsanna Opra" }, { doc: "Patient of Dr. Hella Gáspár" }, { doc: "Patient of Dr. Katalin Bereczki" }, { doc: "Patient of Dr. Zsuzsanna Opra" }, { doc: "Patient of Dr. Balázs Kövér" }, { doc: "Patient of Dr. Zsuzsanna Opra" }, { doc: "Patient of Dr. Annamária Brasnyó" }, { doc: "Patient of Dr. Zsuzsanna Opra" }, { doc: "Patient of Dr. Annamária Brasnyó" }, { doc: "Patient of Dr. Hella Gáspár" }, { doc: "Patient of Dr. Zsuzsanna Nagy" }, { doc: "Patient of Dr. Balázs Kövér" }, { doc: "Patient of Dr. Balázs Bánhidi" }, { doc: "Patient of Dr. Balázs Bánhidi" }, { doc: "Patient of Dr. Balázs Bánhidi" }, { doc: "Patient of Dr. Annamária Brasnyó" }, { doc: "Patient of Dr. Balázs Kövér" }]
    },
    prices: {
      kicker: "Prices", title: "Price list",
      text: "All prices include materials, laboratory costs and the dentist’s fee.",
      note: "Already have a treatment plan from Austria, Germany or Switzerland? Send it to us – we will prepare a comparison quote.",
      groups: [
        { title: "Diagnosis & prevention", items: [{ name: "First examination & quote", price: "free" }, { name: "Digital panoramic X-ray", price: "€55" }, { name: "Professional scaling", price: "from €40" }] },
        { title: "Implantology", items: [{ name: "Dental implant", price: "from €470" }, { name: "Implant including crown", price: "from €930" }, { name: "Bone grafting", price: "€270 – 470" }, { name: "Sinus lift", price: "€470 – 890" }, { name: "All-on-4 (per jaw)", price: "from €7,500" }, { name: "All-on-6 (per jaw)", price: "from €11,250" }] },
        { title: "Crowns, bridges & dentures", items: [{ name: "Metal-ceramic crown", price: "from €210" }, { name: "Zirconia crown", price: "from €370" }, { name: "3-unit metal-ceramic bridge", price: "from €630" }, { name: "3-unit zirconia bridge", price: "from €1,110" }, { name: "Telescopic crown", price: "from €340" }, { name: "Telescopic denture", price: "from €1,230" }] },
        { title: "Aesthetics", items: [{ name: "Ceramic veneer (per tooth)", price: "€450" }, { name: "Biolase laser whitening (per jaw)", price: "€240" }, { name: "Philips ZOOM! whitening (both jaws)", price: "€480" }, { name: "Nuvola aligners – mild correction", price: "from €1,490" }, { name: "Nuvola aligners – complex correction", price: "from €4,100" }, { name: "Aligner diagnosis & 3D planning", price: "from €400" }] }
      ]
    },
    gyor: {
      kicker: "Győr", title: "Győr – the city of encounters",
      text: "Győr lies halfway between Vienna and Budapest – with a baroque old town, thermal spa and good food. Our tips for the time between appointments:",
      items: [
        { title: "Győr – the city of encounters", text: "History, festivals and industrial heritage of Western Hungary’s largest city.", alt: "View over Győr’s old town" },
        { title: "A walk to the old town", text: "From the clinic along the Rába to the basilica – with all the sights.", alt: "The Rába river and Radó Island" },
        { title: "Insider tips", text: "From the zoo and market hall to the thermal spa and stylish restaurants.", alt: "Vendor at the Győr market hall" },
        { title: "Day trips nearby", text: "Pannonhalma, Tata, Zirc and Nagycenk – short trips around Győr.", alt: "Pannonhalma Archabbey on its hill" }
      ]
    },
    blog: {
      kicker: "Blog", title: "Latest from our blog",
      items: [
        { title: "Digital impressions – talking to Dr. Kiss", text: "Precise 3D scans instead of impression material: when does it make sense?", alt: "Dentist and technician planning on screen" },
        { title: "Immediate implantation – talking to Dr. Kiss", text: "Fixed teeth sooner – and what really matters.", alt: "Implantologist during treatment" },
        { title: "Dental treatment in Hungary – quality and fair prices", text: "Why patients come to us from Austria, Germany and Switzerland.", alt: "Smile Zentrum from outside" },
        { title: "Why should missing teeth be replaced?", text: "What a gap means for your bite, jaw and neighbouring teeth.", alt: "Treatment room at Smile Zentrum" },
        { title: "Let’s talk about tooth decay!", text: "The three biggest enemies of our teeth – and how to prevent decay.", alt: "Dentist during a check-up" },
        { title: "“I got my smile back in Hungary”", text: "Christian Dietachmair tells of his dental visit abroad.", alt: "Patient and staff at reception" },
        { title: "Experiences with Hungarian dentists", text: "Five patients describe what made the difference for them.", alt: "Reception with staff and patients" }
      ]
    },
    magazin: {
      kicker: "Magazine", title: "The Smile Zentrum magazine",
      text: "Over 100 pages about our clinic, the dental team and the lab – plus a Győr travel guide with city map, insider tips and places to stay, patient stories and even a goulash recipe.",
      lang: "The magazine is in German.",
      read: "Read the magazine online", dl: "Download PDF (13 MB)", jump: "Jump to", full: "Full screen", exitFull: "Exit full screen", hint: "Click a page, swipe or use the arrow keys to turn pages.", page: "Page", prev: "Previous page", next: "Next page",
      chapters: [{ t: "The Smile Zentrum dental clinic" }, { t: "Photo gallery" }, { t: "From the surgery" }, { t: "Welcome to Győr" }, { t: "Travel guide" }, { t: "Patient stories" }, { t: "Time to relax" }]
    },
    faq: {
      kicker: "FAQ", title: "Important information at a glance",
      items: [
        { q: "Will my health insurance contribute?", a: "Yes. Since 2004, statutory insurers must accept original invoices across the EU and pay the same fixed subsidy. Our invoices are recognised just like those of an Austrian or German practice – and your own share is much lower thanks to our prices." },
        { q: "What guarantee do I get?", a: "You receive a written 5-year guarantee on all lab-made restorations and implants placed at our clinic, provided you maintain good oral hygiene and attend check-ups." },
        { q: "Is the first consultation really free?", a: "Yes. The first examination and the quote are free. If you wish, we can book your first treatment on the same day – saving you a trip." },
        { q: "How often do I need to come to Győr?", a: "It depends on your treatment. Bridges are often ready within a week thanks to our own lab, telescopic dentures in about 8 working days. With implants the bone needs 3–6 months to heal, so usually two stays are needed." },
        { q: "Does implantation hurt?", a: "Local anaesthesia is usually enough: during the procedure you feel vibration and slight pressure, but no pain. One implant takes 30–60 minutes on average. Your dentist will give you clear instructions for the days afterwards." },
        { q: "Do you help with accommodation and travel?", a: "Gladly. We book a room in our partner guesthouse nearby or a place of your choice, and pick you up free of charge from Vienna, Budapest and Bratislava airports." },
        { q: "What documents should I bring?", a: "If available: allergy card, medication list and a recent X-ray or 3D CT. If you take blood thinners and an extraction or implant is planned, please bring your GP’s confirmation about stopping or adjusting them." }
      ]
    },
    contact: {
      kicker: "Contact", title: "How can we help you?",
      text: "If you have questions about your treatment, our prices or accommodation, please get in touch. You can also send us an existing quote or a recent X-ray and see how much you can save.",
      address: "Bálint Mihály utca 121, 9025 Győr, Hungary",
      free: [{ land: "Austria" }, { land: "Germany" }, { land: "Switzerland" }],
      hours: [{ d: "Monday – Friday" }, { d: "Saturday (phone)" }],
      btn: "Send enquiry", privacy: "We only use your details to answer your enquiry."
    },
    footer: { text: "Dental clinic in Győr for patients from Austria, Germany, Switzerland and beyond." }
  }
};
