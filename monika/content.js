/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Karácsony", href: "#karacsony" },
    { label: "Sütikassza", href: "#kassza" },
    { label: "Fagyi & kávé", href: "#fagyi" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Mónika Fagylaltozó és Cukrászda – 1988 óta · Ajka, Futó u. 10.",
    description: "Családi cukrászda és fagylaltozó Ajkán 1988 óta: sütemények, torták rendelésre, karácsonyi sütibox, beigli, fagylalt, terasz, parkoló."
  },
  brand: { name: "Mónika", tag: "Fagylaltozó és Cukrászda", since: "1988 óta" },
  hero: {
    kicker: "Ajka, Futó u. 10. · parkoló, terasz",
    title: "A *fakuckó*, ahol 1988 óta sütünk",
    text: "Kis, kedves cukrászda a város szélén: sok-sok sütemény, rendelésre torta, nyáron fagylalt az árnyas teraszon. Térképen elmentve – ahogy egyik vendégünk írta, „biztos megálló lesz”.",
    btn: "Karácsonyi kínálat",
    btn2: "Mit kapok 2000 Ft-ért?",
    stat: "330 Google-vélemény · 3 500 követő",
    image: { src: "assets/kepek/faepulet.jpg", alt: "A Mónika Cukrászda piros faépülete" }
  },
  xmas: {
    kicker: "Karácsonyi kínálat · átvétel dec. 22–23.",
    title: "Doboz, *beigli*, fatörzs",
    boxes: [
      { t: "Ünnepi sütibox", p: "9 500 Ft/doboz", d: "3-3 db mézes krémes, zserbó, diós kosárka, mignon, fenyőfa isler, gesztenyés-meggyes rolád, kókuszrolád, hókifli." },
      { t: "Rolád box", p: "7 500 Ft/doboz", d: "3-3 db kókusz-, citrom-, gesztenyés-meggyes, piskóta- és csokirolád." }
    ],
    list: [
      { n: "Karácsonyi fatörzs torta, 12 szeletes, gesztenyés", p: "7 000 Ft" },
      { n: "Mákos vagy diós guba (zsúr, 8 szeletes)", p: "7 500 Ft" },
      { n: "Karácsonyi torta, 10 szeletes", p: "6 500 Ft" },
      { n: "Beigli 0,5 kg – diós / mákos", p: "3 900 / 3 700 Ft" },
      { n: "Beigli 0,5 kg – gesztenyés / zserbós", p: "4 500 Ft" },
      { n: "Pozsonyi kifli, diós vagy mákos", p: "700 Ft" },
      { n: "Sóstea / édestea sütemény", p: "6 300 / 7 600 Ft/kg" },
      { n: "Sajtos rúd", p: "6 300 Ft/kg" },
      { n: "Kis isler, kis linzer", p: "5 500 Ft/kg" }
    ],
    hours: "Ünnepi nyitvatartás: dec. 21. (H) zárva · dec. 22. 9:30–17:00 · dec. 23. 9:30–16:00 · dec. 24–28. zárva",
    images: [
      { src: "assets/kepek/karacsonyi-tortak.jpg", alt: "Karácsonyi torták" },
      { src: "assets/kepek/fatorzs-es-aprosuti.jpg", alt: "Fatörzs torta és aprósütemény" },
      { src: "assets/kepek/mikulas-sutik.jpg", alt: "Mikulásos sütemények" }
    ]
  },
  till: {
    kicker: "Sütikassza",
    title: "Mennyit *költenél*?",
    text: "Húzd el a csúszkát – megmutatjuk, mit kapsz érte a mostani árainkon. Pontosan így kérheted a pultnál, vagy előre is rendelheted.",
    items: [
      { n: "Kis dominó", p: 300 },
      { n: "Kis puncs szelet", p: 300 },
      { n: "Mézes krémes", p: 350 },
      { n: "Diós kosárka", p: 350 },
      { n: "Gesztenye szív", p: 500 },
      { n: "Zserbó", p: 500 },
      { n: "Ünnepi mignon", p: 500 },
      { n: "Gesztenyés-meggyes rolád", p: 650 },
      { n: "Karamellás ünnepi tarte", p: 800 },
      { n: "Hókifli", p: 250 },
      { n: "Kókuszgolyó", p: 250 }
    ]
  },
  ice: {
    kicker: "Fagyi & kávé",
    title: "Terasz, parkoló, *jó kávé*",
    text: "Sok asztal bent, terasz kint, parkoló az ajtó előtt. Jegeskávé, fagyikehely, kávé egy szelettel – és rendelésre születésnapi torta is.",
    images: [
      { src: "assets/kepek/jegeskave-kehely.jpg", alt: "Jegeskávé és fagylaltkehely" },
      { src: "assets/kepek/kave-es-szelet.jpg", alt: "Kávé és szelet a teraszon" },
      { src: "assets/kepek/terem.jpg", alt: "A fa lambériás terem" },
      { src: "assets/kepek/szulinapi-torta.jpg", alt: "Születésnapi torta rendelésre" },
      { src: "assets/kepek/vitrin.jpg", alt: "A süteményes vitrin" },
      { src: "assets/kepek/kokuszgolyo.jpg", alt: "Kókuszgolyók" }
    ],
    reviews: [
      { q: "Kedves, tiszta kis cukrászda a város szélén, nagyon finom süteményekkel. Biztos megálló lesz máskor is.", a: "Google-vélemény" },
      { q: "Nagyon sok sütemény van. Kis aranyos hely, kedves kiszolgálás. Kinn terasz, benn is sok asztal. Rendelésre is sütnek.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Rendelj *előre*",
    address: "8400 Ajka, Futó u. 10.",
    phone: "06 20 532 7040",
    phone2: "06 70 315 5747",
    email: "monikafagyizo@gmail.com",
    hours: "K–V 9:30–17:00 · Hétfő zárva",
    facebook: "https://www.facebook.com/monikacukraszdafagyizo/",
    mapq: "Mónika Fagylaltozó és Cukrászda, Ajka, Futó u. 10"
  },
  footer: { text: "Családi fagylaltozó és cukrászda Ajkán, 1988 óta." }
};
