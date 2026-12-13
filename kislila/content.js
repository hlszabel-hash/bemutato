/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Alkalmak", href: "#alkalmak" },
    { label: "Kínálat", href: "#kinalat" },
    { label: "Rólam", href: "#rolam" },
    { label: "Képtár", href: "#kepek" }
  ],
  meta: {
    title: "Kis Lila Virágbolt – virágüzlet Kecskeméten, a Tinódi utcában",
    description: "Csokrok, asztaldíszek, esküvői és kegyeleti virágdíszek, ajándékkosarak Kecskeméten. Rendeljen alkalomra – Valentin-napra is."
  },
  brand: { name: "Kis Lila Virágbolt", tag: "Kecskemét · Tinódi u. 11." },
  hero: {
    kicker: "Virágbolt Kecskeméten",
    title: "Csokor *minden* alkalomra",
    text: "Friss vágott virág, egyedi csokrok, asztaldíszek és kosarak – a Tinódi utcai kis boltban, ahol a virágkötés anyáról lányra szállt.",
    btn: "Csokrot rendelek",
    btn2: "Milyen alkalomra?",
    imgs: [
      { src: "assets/kepek/irisz-csokor.jpg", alt: "Lila írisz- és alstroemeria-csokor" },
      { src: "assets/kepek/orchidea-csokor.jpg", alt: "Rózsaszín orchideás csokor" },
      { src: "assets/kepek/voros-rozsak.jpg", alt: "Vörös rózsák zöld levelekkel" },
      { src: "assets/kepek/napraforgo-csokor.jpg", alt: "Napraforgós, narancssárga gerberás csokor" },
      { src: "assets/kepek/feher-rozsa-csokor.jpg", alt: "Fehér rózsa- és orchideacsokor" }
    ],
    note: "83 vélemény a Google-ön"
  },
  occasions: {
    kicker: "Alkalom-választó",
    title: "Mire *viszi* a virágot?",
    intro: "Válassza ki az alkalmat – mutatunk két ötletet a saját munkáinkból, és egy gombnyomással rendelhet is.",
    items: [
      { name: "Valentin-nap", tip: "Vörös rózsa szálban vagy csokorban, lila írisszel – február 14-re érdemes pár nappal előbb szólni.", a: "assets/kepek/voros-rozsak.jpg", b: "assets/kepek/irisz-csokor.jpg" },
      { name: "Születésnap", tip: "Vidám, színes csokor napraforgóval, gerberával – vagy egy virágkosár, ami vázát sem kér.", a: "assets/kepek/napraforgo-csokor.jpg", b: "assets/kepek/liliom-gerbera-csokor.jpg" },
      { name: "Névnap", tip: "Kisebb, elegáns csokor orchideával vagy egy cserepes virág, ami sokáig emlékeztet.", a: "assets/kepek/orchidea-csokor.jpg", b: "assets/kepek/rozsakosar.jpg" },
      { name: "Köszönet", tip: "Pedagógusnak, orvosnak, szomszédnak: virág- és ajándékkosár csokoládéval, borral.", a: "assets/kepek/ajandekkosar.jpg", b: "assets/kepek/feher-rozsa-csokor.jpg" },
      { name: "Esküvő", tip: "Menyasszonyi csokor, kitűző, asztal- és autódísz – egyeztessük a ruhához és a helyszínhez.", a: "assets/kepek/menyasszonyi-csokor.jpg", b: "assets/kepek/gyertyas-asztaldisz.jpg" },
      { name: "Részvét", tip: "Sírcsokor, koszorú, kegyeleti dísz – szalagfelirattal, a temetés időpontjára elkészítve.", a: "assets/kepek/kegyeleti-koszoru.jpg", b: "assets/kepek/feher-menyasszonyi-csokor.jpg" },
      { name: "Csak úgy", tip: "Nem kell ok egy csokorhoz. Szárazvirág-köteg levendulával, ami hónapokig szép marad.", a: "assets/kepek/levendula-kotegek.jpg", b: "assets/kepek/asztaldisz.jpg" }
    ]
  },
  valentine: {
    title: "Február 14. – *Valentin-nap*",
    text: "A legtöbben az utolsó napokban keresnek virágot. Adja le előre a rendelését, és mi félretesszük a legszebb rózsákat.",
    btn: "Előrendelés Valentin-napra"
  },
  offer: {
    kicker: "Kínálat",
    title: "Ami a *boltban* várja",
    items: [
      { title: "Csokrok", text: "Előre elkészített és rendelésre kötött alkalmi csokrok, különleges virágokból is.", img: "assets/kepek/liliom-gerbera-csokor.jpg", alt: "Liliomos-gerberás csokor" },
      { title: "Asztaldíszek", text: "Ünnepi és hétköznapi asztaldíszek, adventi díszek gyertyával.", img: "assets/kepek/adventi-asztaldisz.jpg", alt: "Adventi asztaldísz piros gyertyával" },
      { title: "Virág- és ajándékkosarak", text: "Összeállítjuk rendelésre – virággal, csokoládéval, itallal.", img: "assets/kepek/ajandekkosar.jpg", alt: "Ajándékkosár pezsgővel és csokoládéval" },
      { title: "Esküvő és rendezvény", text: "Menyasszonyi csokor, dekoráció készítése és helyszíni telepítése.", img: "assets/kepek/menyasszonyi-csokor.jpg", alt: "Menyasszonyi csokor liliommal és rózsával" },
      { title: "Szárazvirág, koszorúk", text: "Egyedi készítésű szárazvirág-koszorúk és -díszek, adventi koszorúk.", img: "assets/kepek/adventi-koszoru.jpg", alt: "Piros adventi koszorú" },
      { title: "Kegyeleti virágdíszek", text: "Sírcsokrok, temetési koszorúk, kegyeleti díszek szalaggal.", img: "assets/kepek/kegyeleti-koszoru.jpg", alt: "Fehér kegyeleti koszorú" }
    ]
  },
  about: {
    kicker: "Rólam",
    title: "Nálunk a szakma *anyáról lányra* szállt",
    text: "Rapcsákné Brusznyiczki Edit vagyok, a Kis Lila Virágbolt virágkötője. Szeretem a virágokat, nyitott, kísérletező típus vagyok, és kedvelem a kihívásokat – egy különleges kérés nálam nem gond, hanem öröm.",
    text2: "A bolt kialakításában a sokrétűség és az újdonságok követése a fő szempont: friss vágott virág, cserepes növények, ajándéktárgyak és saját készítésű díszek várják a Tinódi utcában.",
    motto: "„A legjobb reklám az elégedett ügyfél!”",
    img: "assets/kepek/bolt-homlokzat.jpg",
    alt: "A Kis Lila Virágbolt a Tinódi utcában, a bejárat előtt virágokkal",
    img2: "assets/kepek/uzlet-belso.jpg",
    alt2: "Virágok és díszek a bolt belsejében"
  },
  order: {
    kicker: "Rendelés",
    title: "Írja meg, *mire* kéri",
    text: "Visszahívjuk, és megbeszéljük a részleteket. Telefonon is szívesen fogadjuk a rendelést.",
    tip: "Esküvőre és rendezvényre érdemes 2–3 héttel előbb szólni."
  },
  gallery: {
    kicker: "Képtár",
    title: "A *saját* munkáink",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Friss képek a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/irisz-csokor.jpg", alt: "Lila írisz-csokor" },
      { src: "assets/kepek/menyasszonyi-csokor.jpg", alt: "Menyasszonyi csokor" },
      { src: "assets/kepek/gyertyas-asztaldisz.jpg", alt: "Asztaldísz gyertyákkal" },
      { src: "assets/kepek/rozsakosar.jpg", alt: "Rózsás virágkosár" },
      { src: "assets/kepek/levendula-kotegek.jpg", alt: "Levendulás szárazvirág-kötegek" },
      { src: "assets/kepek/feher-menyasszonyi-csokor.jpg", alt: "Fehér menyasszonyi csokor" },
      { src: "assets/kepek/asztaldisz.jpg", alt: "Ünnepi asztaldísz" },
      { src: "assets/kepek/orchidea-csokor.jpg", alt: "Orchideás csokor" },
      { src: "assets/kepek/adventi-koszoru.jpg", alt: "Adventi koszorú" },
      { src: "assets/kepek/uzlet-belso.jpg", alt: "A bolt belseje" }
    ]
  },
  contact: {
    address: "6000 Kecskemét, Tinódi u. 11.",
    phone: "+36 20 215 0856",
    phone2: "(76) 499-329",
    email: "info@kislilavirag.hu",
    facebook: "https://www.facebook.com/search/top?q=Kis%20Lila%20Vir%C3%A1gbolt%20Kecskem%C3%A9t",
    mapq: "Kis Lila Virágbolt, Kecskemét, Tinódi utca 11",
    hours: [
      { d: "Hétfő–péntek", h: "7:30–17:30" },
      { d: "Szombat", h: "7:30–13:00" },
      { d: "Vasárnap", h: "zárva" }
    ]
  },
  footer: { text: "Szép és virágos napot kívánunk!" }
};
