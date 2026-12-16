/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Design torták", href: "#tortak" },
    { label: "Tortatervező", href: "#tervezo" },
    { label: "Ünnepi kínálat", href: "#unnep" },
    { label: "A cukrászda", href: "#cukraszda" },
    { label: "Elérhetőség", href: "#elerhetoseg" }
  ],
  meta: {
    title: "Czibolya Cukrászda – design torták, sütemények, fagylalt, Baja",
    description: "Egyedi design torták, bejgli, pozsonyi kifli, krémesek és kézműves fagylalt Baján, a Kossuth Lajos utcában."
  },
  brand: { name: "Czibolya", tag: "Cukrászda · Baja" },
  board: {
    title: "Ma a vitrinben",
    lines: ["Krémes · Eszterházy", "Pozsonyi kifli · bejgli", "Somlói galuska", "Kávé · forró csoki"]
  },
  hero: {
    kicker: "Baja, Kossuth Lajos u. 15.",
    title: "Tortát *rólad* sütünk",
    text: "Horgásznak horgásztortát, cowboynak kalapot, chilirajongónak csípős díszt. Minden design torta egyedi terv alapján készül – a vitrinben pedig ott várnak a klasszikusok.",
    btn: "Tortát tervezek",
    btn2: "Nézze a tortákat",
    image: { src: "assets/kepek/hero-60-elegans.jpg", alt: "Elegáns, fehér-arany torta a 60. születésnapra" },
    stat: "4,5 ★ · 295 Google-vélemény"
  },
  cakes: {
    kicker: "Design torták",
    title: "Minden tortának *története* van",
    text: "Mondja el, kinek szól és mit szeret – mi tortát formálunk belőle.",
    items: [
      { src: "assets/kepek/horgasz-torta.jpg", t: "Horgásztorta a 60. születésnapra", tag: "Hobbi" },
      { src: "assets/kepek/cowboy-torta.jpg", t: "Cowboy-torta kalappal és kaktusszal", tag: "Hobbi" },
      { src: "assets/kepek/chili-torta.jpg", t: "Csípős torta egy chilirajongónak", tag: "Humor" },
      { src: "assets/kepek/makaron-torta.jpg", t: "Makaronos torta rézszínű mintával", tag: "Elegáns" },
      { src: "assets/kepek/drip-torta.jpg", t: "Csokoládé drip torta áfonyával", tag: "Csokis" },
      { src: "assets/kepek/teli-feher-torta.jpg", t: "Hófehér, téli torta", tag: "Elegáns" },
      { src: "assets/kepek/csokis-torta.jpg", t: "Csokoládés születésnapi torta", tag: "Csokis" },
      { src: "assets/kepek/kek-elso-szulinap.jpg", t: "Babakék torta az első szülinapra", tag: "Gyerek" }
    ]
  },
  planner: {
    kicker: "Tortatervező",
    title: "Hívás előtt *állítsa össze*",
    text: "Design tortát személyesen vagy telefonon veszünk fel, mert minden részletet meg szeretnénk beszélni. Ezzel a lappal két perc alatt összeszedheti, amit kérdezni fogunk – és el is küldheti nekünk.",
    themes: ["Hobbi (horgászat, vadászat, sport…)", "Gyerektorta", "Elegáns, krémszínű", "Csokis, drip", "Humoros, tréfás", "Még nem tudom – segítsenek"],
    sizes: [
      { n: "10 szelet", d: "kis család" },
      { n: "16 szelet", d: "szülinapi kör" },
      { n: "24 szelet", d: "nagy család" },
      { n: "30+ szelet", d: "emeletes, ünnepség" }
    ],
    note: "Az árat a méret és a díszítés alapján, a hívásnál mondjuk meg."
  },
  xmas: {
    kicker: "Ünnepi kínálatunk",
    title: "Karácsonyra a *vitrinből*",
    text: "Előrendelést személyesen és telefonon is felveszünk.",
    list: ["Diós vagy mákos bejgli", "Diós vagy mákos pozsonyi kifli", "Ischler, Alvé, Mignon", "Krémesek", "Gyümölcsös szeletek", "Diós, mákos Eszterházy", "Tiramisu", "Bounty", "Kedvenc szelet", "Grízes szelet", "Tortaszeletek", "Aprósütik", "Somlói galuska"],
    images: [
      { src: "assets/kepek/bejgli.jpg", alt: "Frissen sült bejglik" },
      { src: "assets/kepek/pozsonyi-kemence.jpg", alt: "Pozsonyi kiflik a kemencében" },
      { src: "assets/kepek/szeletek.jpg", alt: "Ünnepi szeletes sütemények" },
      { src: "assets/kepek/kremes.jpg", alt: "Krémes a vitrinben" }
    ]
  },
  shop: {
    kicker: "A cukrászda",
    title: "Kávé, szelet, *fagyi*",
    text: "A Kossuth Lajos utcai cukrászdában leülhet egy kávéra és egy szeletre, nyáron pedig a kézműves fagylaltjainkért állnak sorba. A dió karamellizált fügével vendégeink kedvence.",
    images: [
      { src: "assets/kepek/vitrin.jpg", alt: "Süteményes vitrin" },
      { src: "assets/kepek/fagyi-pult.jpg", alt: "Fagylaltos pult" },
      { src: "assets/kepek/belso-ter.jpg", alt: "A cukrászda belső tere" },
      { src: "assets/kepek/pohardesszert.jpg", alt: "Pohárdesszertek" },
      { src: "assets/kepek/homlokzat.jpg", alt: "A cukrászda a Kossuth Lajos utcában" }
    ]
  },
  reviews: {
    items: [
      { q: "A cukrászda gyönyörű, a kiszolgálás kedves, az elfogyasztott fagylaltok pedig mennyiséget és minőséget tekintve is hibátlanok voltak. A dió karamellizált fügével valami mennyei csoda!", who: "Google-vélemény" },
      { q: "Ha van még időm a buszom indulásáig, biztosan bejövök egy kávéra-sütire. A kosárka sütijük nagy kedvencem, a kiszolgálás kimondottan kedves és közvetlen.", who: "Google-vélemény" },
      { q: "Ide sokszor betérek. Süti és kávé miatt. A kiszolgálás szuper.", who: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Elérhetőség",
    title: "Itt vagyunk a *belvárosban*",
    address: "6500 Baja, Kossuth Lajos u. 15.",
    phone: "06 30 320 4555",
    email: "",
    hours: "Nyitva minden nap, zárás 18:00-kor",
    facebook: "https://www.facebook.com/cukraszdabaja",
    mapq: "Czibolya Cukrászda, Baja, Kossuth Lajos u. 15"
  },
  footer: { text: "Design torták, sütemények és fagylalt Baján." }
};
