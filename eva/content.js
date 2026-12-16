/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Rendelőtábla", href: "#tabla" },
    { label: "Torták", href: "#tortak" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Éva Cukrászda – sütemények, torták, bejgli, Mosonmagyaróvár",
    description: "Kilós sütemények, bejgli, mézeskalács és egyedi torták a Flesch Károly utcában, Mosonmagyaróváron. Rendelj online is!"
  },
  brand: { name: "Éva", tag: "Cukrászda · Mosonmagyaróvár" },
  hero: {
    kicker: "Flesch Károly u. 15.",
    title: "Sütis tálak, torták, *szeretettel*",
    text: "Krémes, zserbó, vaníliás kifli kilóra, egyedi torta minden alkalomra – nálunk a vitrin mindig tele van. Gyere be, vagy add le a rendelésed itt!",
    btn: "Rendelek a tábláról",
    btn2: "Tortát kérek",
    image: { src: "assets/kepek/vitrin.jpg", alt: "Teli süteményes vitrin" },
    stat: "4,5 ★ · 67 Google-vélemény · 3600 követő"
  },
  board: {
    kicker: "Rendelőtábla",
    title: "Írd fel, *mennyit* kérsz",
    text: "Ugyanaz a tábla, mint nálunk a pultnál – csak itt te írod fel. Kattints a + jelre, és mi összeadjuk.",
    note: "Az árak nem tartalmazzák a csomagolást: dobozonként 300 Ft.",
    items: [
      { n: "Vegyes krémes süti", p: 5200, u: "kg" },
      { n: "Édes teasütemény", p: 5200, u: "kg" },
      { n: "Vaníliás kifli", p: 5200, u: "kg" },
      { n: "Sajtos pálcika", p: 5200, u: "kg" },
      { n: "Sajtkrémmel töltött roló", p: 5200, u: "kg" },
      { n: "Sajtos tallér", p: 5800, u: "kg" },
      { n: "Keksztekercs, kókuszos kocka", p: 5200, u: "kg" },
      { n: "Diós zserbó", p: 5200, u: "kg" },
      { n: "Diós bejgli (500 g)", p: 2500, u: "db" },
      { n: "Mákos bejgli (500 g)", p: 2500, u: "db" },
      { n: "Gesztenyés bejgli (500 g)", p: 2500, u: "db" },
      { n: "Zserbós bejgli (500 g)", p: 2700, u: "db" },
      { n: "Mézeskalács", p: 6500, u: "kg" }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Minden *ünnepre* egy torta",
    text: "Születésnapra, esküvőre, keresztelőre – vendégeink szerint nemcsak finom, hanem szép is. Írd meg, mit szeretnél!",
    items: [
      { src: "assets/kepek/eskuvoi-torta.jpg", t: "Kétemeletes esküvői torta fehér rózsával" },
      { src: "assets/kepek/drip-torta.jpg", t: "Csokis-málnás drip torta" },
      { src: "assets/kepek/pisztacias-torta.jpg", t: "Pisztáciás születésnapi torta" },
      { src: "assets/kepek/citromos-tortak.jpg", t: "Citromos habcsókos torták" }
    ]
  },
  vitrin: {
    kicker: "A vitrinből",
    title: "Szeletre, *tálcára*",
    text: "Francia krémes, habroló, zserbó, teasütemény – minden nap frissen. Helyben is megkóstolhatod.",
    images: [
      { src: "assets/kepek/kremes-tal.jpg", alt: "Krémes szeletek tálcán" },
      { src: "assets/kepek/teasutemeny.jpg", alt: "Teasütemények tálakon" },
      { src: "assets/kepek/szeletek-tanyeron.jpg", alt: "Szeletes sütemények tányéron" },
      { src: "assets/kepek/kremes-szelet.jpg", alt: "Krémes szelet" },
      { src: "assets/kepek/poharkrem.jpg", alt: "Pohárkrémek" },
      { src: "assets/kepek/mezeskalacs.jpg", alt: "Csomagolt mézeskalácsok" },
      { src: "assets/kepek/szeletek-unnepi.jpg", alt: "Ünnepi szeletek" },
      { src: "assets/kepek/vitrin-2.jpg", alt: "A vitrin" }
    ]
  },
  reviews: {
    items: [
      { q: "Szerintem nagyon finom tortát készítenek, én már 2 éve tőlük rendelem. És nem csak finom, hanem szép is, és minden igényt eddig szuperül teljesítettek.", who: "Google-vélemény" },
      { q: "Finom ízek, nagy választék, legyen az sós vagy édes. Nagyobb megrendelések és egyedi torták is biztonsággal rendelhetők.", who: "Google-vélemény" },
      { q: "Friss sütemények, melyek nem csak az ízlelőbimbókat, de a szemet is kényeztetik! Elfogadható árak, udvarias kiszolgálás.", who: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Gyere be, vagy *írj* nekünk",
    address: "9200 Mosonmagyaróvár, Flesch Károly u. 15.",
    phone: "06 30 267 5143",
    email: "",
    hours: "Vasárnap 12 óráig is nyitva",
    facebook: "https://www.facebook.com/evacukimovar",
    mapq: "Éva Cukrászda, Mosonmagyaróvár, Flesch Károly u. 15",
    tip: "Kapacitásunk véges – az ünnepi rendelést add le időben!"
  },
  footer: { text: "Sütemények, torták és bejgli Mosonmagyaróváron." }
};
