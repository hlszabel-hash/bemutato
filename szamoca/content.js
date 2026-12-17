/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Tortakereső", href: "#tortak" },
    { label: "Vitrin & fagyi", href: "#vitrin" },
    { label: "A cukrászda", href: "#cukraszda" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Szamóca Cukrászda – torták, sütemények, házi fagyi · Mohács",
    description: "Családias cukrászda Mohácson, a Szentháromság utcában: 26 féle torta 12 és 16 szeletes méretben, sütemények, helyben készült fagylalt, kávé. Állatbarát hely."
  },
  brand: { name: "Szamóca", tag: "Cukrászda · Mohács" },
  hero: {
    kicker: "Mohács, Szentháromság u. 2–4.",
    title: "Kis családi cukrászda, *nagy* tortaválasztékkal",
    text: "Huszonhatféle torta két méretben, napi friss sütemények, helyben készült fagyi és jó kávé. Korrekt árak, kedves kiszolgálás – és a kutyusod is jöhet veled.",
    btn: "Tortát keresek",
    btn2: "Mi van ma a vitrinben?",
    stat: "64 Google-vélemény · 2 100 követő · 🐾 állatbarát",
    image: { src: "assets/kepek/mousse-torta.jpg", alt: "Rétegezett mousse-torta szelet" }
  },
  cakes: {
    kicker: "Tortakereső",
    title: "Melyik legyen? *26-ból* választhatsz",
    text: "Szűrj íz szerint, válts 12 és 16 szelet között, és kattints a kedvencedre – bekerül a rendelésbe. Az árak a mostani árlistánk szerint.",
    note: "Light változat felára: 12 szeletesnél 3 000 Ft, 16 szeletesnél 3 500 Ft. Rendelés telefonon (06 20 595 6144), személyesen vagy itt az oldalon.",
    list: [
      { n: "Puncs", c: "klasszikus", a: 11500, b: 14500 },
      { n: "Feketeerdő", c: "gyümölcsös", a: 11500, b: 14500 },
      { n: "Raffaello", c: "krémes", a: 13000, b: 15000 },
      { n: "Eszterházy", c: "klasszikus", a: 13000, b: 15500 },
      { n: "Tiramisu", c: "krémes", a: 13500, b: 15500 },
      { n: "Vanília", c: "krémes", a: 11500, b: 14500 },
      { n: "Nutella", c: "csokis", a: 12500, b: 15500 },
      { n: "Sport szelet", c: "csokis", a: 12500, b: 15000 },
      { n: "Bueno", c: "csokis", a: 12500, b: 15500 },
      { n: "Citromos álom", c: "gyümölcsös", a: 11500, b: 14500 },
      { n: "Répatorta", c: "gyümölcsös", a: 11500, b: 14500 },
      { n: "Lúdláb", c: "klasszikus", a: 11500, b: 14500 },
      { n: "Fehércsokis", c: "csokis", a: 12500, b: 15500 },
      { n: "Sacher", c: "csokis", a: 12500, b: 15500 },
      { n: "Csoki-narancs / -tejszín / -belga", c: "csokis", a: 11500, b: 14500 },
      { n: "Dobos (rakott, hajlított)", c: "klasszikus", a: 12500, b: 14500 },
      { n: "Oroszkrém", c: "krémes", a: 11500, b: 14500 },
      { n: "Csokis-karamellás", c: "csokis", a: 11500, b: 14500 },
      { n: "Szedres rigó", c: "gyümölcsös", a: 11500, b: 14500 },
      { n: "Kastély", c: "klasszikus", a: 13000, b: 15000 },
      { n: "Gesztenye", c: "klasszikus", a: 12500, b: 15500 },
      { n: "Kirsch", c: "gyümölcsös", a: 11500, b: 14500 },
      { n: "Trüffel", c: "csokis", a: 11500, b: 14500 },
      { n: "Cukormentes belga", c: "cukormentes", a: 13500, b: 15500 },
      { n: "Tejszínes / joghurtos / túrós gyümölcs", c: "gyümölcsös", a: 11500, b: 14500 }
    ]
  },
  vitrin: {
    kicker: "Vitrin & fagyi",
    title: "Napi friss sütik, *600 Ft-os* gombóc",
    text: "Krémes, francia krémes, csokis szeletek, mousse-ok – és nyáron a helyben készült fagylalt. Korrekt árak, megfelelő adagok.",
    images: [
      { src: "assets/kepek/vitrin.jpg", alt: "A süteményes hűtővitrin" },
      { src: "assets/kepek/kremes.jpg", alt: "Krémes" },
      { src: "assets/kepek/csokis-szelet.jpg", alt: "Csokis szelet" },
      { src: "assets/kepek/fagyipult.jpg", alt: "Házi fagylalt a pultban" },
      { src: "assets/kepek/francia-kremes.jpg", alt: "Francia krémes" },
      { src: "assets/kepek/krem-szelet.jpg", alt: "Krémes szelet" }
    ]
  },
  place: {
    kicker: "A cukrászda",
    title: "Sárga ház, *fa ablakok*, kávéillat",
    text: "Otthonos kis cukrászda a belvárosban. Ülj be egy latte macchiatóra, ünnepekkor adventi asztalra – a négylábú barátod is szívesen látott vendég.",
    images: [
      { src: "assets/kepek/utcafront.jpg", alt: "A Szamóca Cukrászda utcafrontja" },
      { src: "assets/kepek/latte-macchiato.jpg", alt: "Latte macchiato" },
      { src: "assets/kepek/kavek.jpg", alt: "Kávék tálcán" },
      { src: "assets/kepek/adventi-asztal.jpg", alt: "Adventi asztal" }
    ],
    reviews: [
      { q: "Teljesen jó árak, megfelelő adagolású desszertek. Finomak és jól néznek ki.", a: "Google-vélemény" },
      { q: "Kedves eladók, gyors kiszolgálás, otthonos közeg.", a: "Google-vélemény" },
      { q: "Kis családias cukrászda, teljesen korrekt árakkal.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Tortát *rendelnél?*",
    address: "7700 Mohács, Szentháromság u. 2–4.",
    phone: "06 20 595 6144",
    email: "",
    hours: "K–V 9:00–18:00 · Hétfő 9:00–12:00",
    facebook: "https://www.facebook.com/szamocacukraszda/",
    mapq: "Szamóca Cukrászda, Mohács, Szentháromság u. 2"
  },
  footer: { text: "Családias cukrászda és fagyizó Mohácson. Állatbarát hely." }
};
