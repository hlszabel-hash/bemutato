/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Vitrin", href: "#vitrin" },
    { label: "Tortatervező", href: "#retegezo" },
    { label: "Ünnepek", href: "#unnep" },
    { label: "Kávézó", href: "#kavezo" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Café Melba Cukrászda és Kávézó – Siófok, Fő utca",
    description: "Mignonok, francia desszertek, egyedi és esküvői torták, ünnepi aprósütemények Siófok szívében, a Fő utcán. Tortarendelés online."
  },
  brand: { name: "Melba", tag: "Cukrászda · Kávézó · Siófok" },
  hero: {
    kicker: "Siófok, Fő u. 172.",
    title: "Színes vitrin, *kedves* csapat, Siófok szívében",
    text: "Francia mignonok, gyümölcs formájú desszertek, klasszikus szeletek és egyedi torták – minden nap frissen, reggel kilenctől. Ülj be egy kávéra, vagy rendeld meg az ünnepi tortát.",
    btn: "Tortát tervezek",
    btn2: "Mi van a vitrinben?",
    stat: "510 Google-vélemény · 5 700 követő",
    strip: [
      { src: "assets/kepek/vitrin-mignon.jpg", alt: "Mignonok és szeletek a vitrinben" },
      { src: "assets/kepek/kupolak.jpg", alt: "Fényes kupola-desszertek" },
      { src: "assets/kepek/koszorus-torta.jpg", alt: "Koszorús ünnepi torta" },
      { src: "assets/kepek/tartletek.jpg", alt: "Gyümölcsös tartaletek" },
      { src: "assets/kepek/melba-szelet.jpg", alt: "Rétegezett mousse-szelet" },
      { src: "assets/kepek/csokis-torta.jpg", alt: "Csokoládétorta mézeskalács-díszítéssel" },
      { src: "assets/kepek/vitrin.jpg", alt: "A teljes süteményes vitrin" }
    ]
  },
  vitrin: {
    kicker: "A vitrinből",
    title: "Kis remekművek, *naponta* újra",
    text: "A kínálat napról napra változik – ez csak egy kis ízelítő. Egész tortát és nagyobb tálat előre érdemes kérni.",
    items: [
      { src: "assets/kepek/kupolak.jpg", t: "Kupola-desszertek", d: "mogyorós, málnás, tükörglazúrral" },
      { src: "assets/kepek/tartletek.jpg", t: "Gyümölcsös tartaletek", d: "vajas omlós tészta, friss gyümölcs" },
      { src: "assets/kepek/melba-szelet.jpg", t: "Mousse-szeletek", d: "rétegről rétegre, könnyű krémekkel" },
      { src: "assets/kepek/mezes-szelet.jpg", t: "Mézes szelet", d: "a klasszikus, csokoládéval" },
      { src: "assets/kepek/vitrin-mignon.jpg", t: "Mignonok", d: "színes habok, eper, áfonya" },
      { src: "assets/kepek/fagyi.jpg", t: "Fagylalt", d: "kehelyben vagy tölcsérben" }
    ]
  },
  builder: {
    kicker: "Tortatervező",
    title: "Rakd össze *rétegről rétegre*",
    text: "Születésnapra, esküvőre, céges ünnepre. Válaszd ki a rétegeket és a díszítést – mi megsütjük, és visszaigazoljuk az árat.",
    base: ["Vaníliás piskóta", "Csokoládés piskóta", "Diós-mézes lap", "Mandulás dacquoise"],
    cream: ["Vaníliás mascarpone", "Étcsokoládé-mousse", "Pisztáciakrém", "Fehércsokis-málnás"],
    fruit: ["Málnazselé", "Barackos (Melba)", "Erdei gyümölcs", "Nincs gyümölcsréteg"],
    top: ["Krém és virág", "Tükörglazúr", "Csokoládécsorgatás", "Koszorú friss gyümölccsel"],
    sizes: ["8 szelet", "12 szelet", "16 szelet", "2 emelet (30 fő)"]
  },
  xmas: {
    kicker: "Ünnepi aprósütemény",
    title: "Kifli, habcsók, *dobozba* csomagolva",
    text: "Vaníliás kifli, hógolyó, habcsók, linzer és társai – díszdobozban ajándéknak vagy az ünnepi asztalra. Kérd előre, összekészítjük.",
    images: [
      { src: "assets/kepek/vaniliaskifli.jpg", alt: "Vaníliás kifli tálcán" },
      { src: "assets/kepek/habcsok.jpg", alt: "Karamellás habcsók" },
      { src: "assets/kepek/hogolyo.jpg", alt: "Hógolyó díszcsomagolásban" },
      { src: "assets/kepek/aprosuti-doboz.jpg", alt: "Aprósütemény-dobozok" }
    ],
    hoursTitle: "Ünnepi nyitvatartás",
    hours: [
      { d: "December 23.", h: "9:00–17:30" },
      { d: "December 24.", h: "9:00–11:00" },
      { d: "December 25–26.", h: "Zárva" },
      { d: "December 27–30.", h: "9:00–17:30" },
      { d: "December 31.", h: "9:00–11:00" },
      { d: "Január 1.", h: "Zárva" },
      { d: "Január 2–3.", h: "9:00–17:30" }
    ]
  },
  cafe: {
    kicker: "A kávézó",
    title: "Lime zöld székek, *jó kávé*",
    text: "Világos, modern terem a Fő utcán, fényes vitrin, kedves kiszolgálás. Beülni egy szeletre és egy cappuccinóra, vagy csak gyorsan elvinni a vasárnapi tortát.",
    images: [
      { src: "assets/kepek/terem.jpg", alt: "A kávézó terme" },
      { src: "assets/kepek/espresso.jpg", alt: "Frissen lefőtt espresso" },
      { src: "assets/kepek/boxok.jpg", alt: "Kényelmes boxok" },
      { src: "assets/kepek/bejarat.jpg", alt: "A Café Melba bejárata a Fő utcán" }
    ],
    reviews: [
      { q: "Csodaszép és isteni finom esküvői tortát kaptunk, 2 emeletes, 2 ízben. Mindenkinek nagyon tetszett, egy morzsa sem maradt belőle.", a: "Google-vélemény" },
      { q: "Már belépéskor egy igazán kedves, figyelmes csapat fogad, a színes, igényes választék pedig maga a gyönyörűség.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Rendelj *tortát*, vagy írj nekünk",
    address: "8600 Siófok, Fő u. 172.",
    phone: "06 84 310 179",
    email: "melbacafe.siofok@gmail.com",
    hours: "Minden nap 9:00–17:30",
    facebook: "https://www.facebook.com/cafemelbasiofok/",
    mapq: "Café Melba Cukrászda és Kávézó, Siófok, Fő u. 172"
  },
  footer: { text: "Cukrászda és kávézó Siófok szívében." }
};
