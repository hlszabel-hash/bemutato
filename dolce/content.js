/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Dolce vagy Salato?", href: "#valaszto" },
    { label: "Kávépult", href: "#kave" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Terasz", href: "#terasz" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Dolce e Salato Kávézó és Cukrászda – Gárdony, Szabadság út 5.",
    description: "Igazi olasz kávé, házi sütemények, torták és sós falatok Gárdonyban, a Velencei-tó partján. Terasz, elvitel, tortarendelés."
  },
  hero: {
    kicker: "Gárdony · Szabadság út 5. · a K&H mellett",
    title: "Egy igazi *olasz kávé* – mellé valami édes, vagy valami sós.",
    text: "Családias kávézó a Velencei-tónál: helyieknek, nyaralóknak, átutazóknak. Gyere be úgy, mintha hazajönnél.",
    btn: "Mit kérjek ma?",
    btn2: "Tortát rendelnék"
  },
  pick: {
    kicker: "Dolce vagy Salato?",
    title: "Mondd meg, *hogy* vagy – mi kitaláljuk",
    text: "Válaszd ki, mikor jössz és milyen kedved van: összerakunk egy párost a pultból.",
    note: "A párosítás példa – a napi kínálat a vitrinben változik."
  },
  coffee: {
    kicker: "A kávépult",
    title: "Kávé, *ahogy* Olaszországban",
    text: "Gurmana Caffè babkávé, rendesen beállított gép, csésze, ahogy kell. Mellé egy apró csokis bonbon – mindig.",
    items: [
      { n: "Espresso", d: "rövid, sűrű, crema a tetején" },
      { n: "Macchiato", d: "espresso egy kanál tejhabbal" },
      { n: "Cappuccino", d: "selymes hab, reggelente a legjobb" },
      { n: "Latte macchiato", d: "magas pohárban, rétegesen" },
      { n: "Affogato", d: "fagyi a nyakon öntött espressóval" }
    ],
    a: "assets/kepek/espresso.jpg",
    b: "assets/kepek/latte.jpg"
  },
  shelf: {
    kicker: "A vitrin",
    title: "Ma is *frissen* sütöttük",
    items: [
      { src: "assets/kepek/vitrin.jpg", t: "A vitrin egy átlagos délelőtt" },
      { src: "assets/kepek/malnas.jpg", t: "Málnás sajttorta" },
      { src: "assets/kepek/mogyoros.jpg", t: "Mogyorós krémtorta" },
      { src: "assets/kepek/pite.jpg", t: "Házi pite, frissen szeletelve" },
      { src: "assets/kepek/asztal.jpg", t: "Két kávé, két szelet – így szoktuk" }
    ]
  },
  cake: {
    kicker: "Tortarendelés",
    title: "Születésnapra, névnapra, *nyaralás* végére",
    text: "Egész tortát, süteményes tálat előre is kérhetsz – írd meg, mikorra és hány főre, és visszaszólunk."
  },
  terrace: {
    kicker: "A terasz",
    title: "Zöld napellenző, *tóparti* délután",
    text: "Nyáron a fedett teraszon ülünk, növények között, pár perc sétára a víztől. Télen bent várunk, ugyanazzal a kávéval.",
    a: "assets/kepek/terasz.jpg",
    b: "assets/kepek/kirakat.jpg"
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Írj, hívj, vagy *ugorj be*",
    text: "Tortát, süteményes tálat, nagyobb kávés rendelést itt kérhetsz. Visszaírunk.",
    address: "2483 Gárdony, Szabadság út 5. (a K&H bank mellett)",
    phone: "+36 30 320 9288",
    email: "kavezogardony@gmail.com",
    facebook: "https://www.facebook.com/dolcekavezo",
    mapq: "Dolce e Salato Kávézó és Cukrászda, Gárdony, Szabadság út 5"
  },
  footer: { text: "Olasz kávé, házi sütemények és sós falatok Gárdonyban, a Velencei-tónál." }
};
