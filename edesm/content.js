/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Bejgli", href: "#bejgli" },
    { label: "A pultból", href: "#pult" },
    { label: "Kávézó", href: "#kavezo" },
    { label: "Kártya", href: "#kartya" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "ÉdesM Cukrászda – kalács, pogácsa, bejgli · Szarvas",
    description: "ÉdesM cukrászda Szarvason, a Kossuth téren: omlós túrós pogácsa, foszlós házi kalács, klasszikus sütemények, bejgli rendelésre, kávézó."
  },
  brand: { name: "ÉdesM cukrászda", tag: "Szarvas · Kossuth tér 3/1." },
  hero: {
    kicker: "Szarvas · Kossuth tér",
    title: "Omlós pogácsa, *foszlós* kalács, klasszikus ízek",
    text: "Ha szereted az omlós túrós pogácsát, a foszlós házi kalácsot és a klasszikus ízvilágú süteményeket, akkor szeretni fogod az ÉdesM-et.",
    btn: "Bejglit rendelek",
    btn2: "Mi van a pultban?",
    stat: "775 Google-értékelés · 2 700 követő",
    steps: [
      { src: "assets/kepek/fonas-1.jpg", t: "Egy szál" },
      { src: "assets/kepek/fonas-3.jpg", t: "Négy ág" },
      { src: "assets/kepek/fonas-4.jpg", t: "Fonva" },
      { src: "assets/kepek/kalacs.jpg", t: "Kisütve" }
    ]
  },
  bejgli: {
    kicker: "Karácsonyi bejgli",
    title: "Hat töltelék, *egy* rúd = 500 g",
    text: "Előre rendelve biztosan jut. Írd meg, melyikből hányat kérsz, és mikor jössz érte.",
    list: [
      { n: "Diós", p: "3 650 Ft" },
      { n: "Mákos", p: "3 650 Ft" },
      { n: "Zserbós", p: "3 650 Ft" },
      { n: "Meggyes-mákos", p: "3 650 Ft" },
      { n: "Narancsos-marcipános", p: "3 650 Ft" },
      { n: "Pisztáciás", p: "4 990 Ft" }
    ],
    image: { src: "assets/kepek/bejgli-tanyer.jpg", alt: "Szeletelt bejgli tányéron" }
  },
  pult: {
    kicker: "A pultból",
    title: "Amit *ma* sütöttünk",
    items: [
      { src: "assets/kepek/pogacsak.jpg", t: "Túrós pogácsa" },
      { src: "assets/kepek/torta-szeletek.jpg", t: "Csokis tortaszelet" },
      { src: "assets/kepek/pohardesszert.jpg", t: "Pohárdesszert" },
      { src: "assets/kepek/szivek.jpg", t: "Szív-desszertek" },
      { src: "assets/kepek/habos-rudak.jpg", t: "Habos rudak" },
      { src: "assets/kepek/karamell.jpg", t: "Karamell, kézzel" },
      { src: "assets/kepek/bejgli-csomag.jpg", t: "Bejgli csomagolva" },
      { src: "assets/kepek/fagyi.jpg", t: "Nyáron fagyi" }
    ]
  },
  cafe: {
    kicker: "Kávézó",
    title: "Ülj be a *nagy ablakok* mögé",
    text: "A Kossuth téri kávézóban kávé, szelet, beszélgetés. Az év vége nálunk is rendesen besűrűsödött – köszönjük, hogy ennyien jöttök. Decemberben a karácsonyi vásárban is ott vagyunk a kis faházunkkal.",
    images: [
      { src: "assets/kepek/kavezo-belso.jpg", alt: "Az ÉdesM kávézó belső tere íves ablakokkal" },
      { src: "assets/kepek/tulajdonosok.jpg", alt: "Az ÉdesM tulajdonosai" },
      { src: "assets/kepek/vasari-hazikó.jpg", alt: "Az ÉdesM faháza a karácsonyi vásárban" },
      { src: "assets/kepek/oklevel-erem.jpg", alt: "Elismerés és érem" }
    ]
  },
  card: {
    kicker: "Kedvezménykártya",
    title: "Gyűjtsd a *pecséteket*",
    text: "Törzsvendégeinknek kedvezménykártyánk van – kattints a körökre, és nézd meg, hogyan telik. A pontos részleteket a pultnál mondjuk el.",
    slots: 10,
    reward: "Tele a kártya – a jutalomért szólj a pultnál!"
  },
  contact: {
    kicker: "Rendelés",
    title: "Írj, *összekészítjük*",
    address: "5540 Szarvas, Kossuth Lajos tér 3/1.",
    phone: "06 66 652 238",
    email: "edesmszarvas@gmail.com",
    hours: [
      { d: "December 23-ig", h: "9:00–18:00" },
      { d: "December 24.", h: "9:00–11:00" },
      { d: "December 25–26.", h: "zárva" },
      { d: "December 27–30.", h: "9:00–18:00" },
      { d: "December 31.", h: "9:00–12:00" },
      { d: "Január 1–5.", h: "zárva" },
      { d: "Január 6-tól", h: "9:00–18:00" }
    ],
    facebook: "https://www.facebook.com/edesmcukraszda",
    mapq: "ÉdesM cukrászda, Szarvas, Kossuth tér 3"
  },
  footer: { text: "Pogácsa, kalács, klasszikus sütemények és bejgli Szarvas főterén." }
};
