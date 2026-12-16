/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Témás torták", href: "#tortak" },
    { label: "Kenyér", href: "#kenyer" },
    { label: "Üzleteink", href: "#uzletek" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Mizsi-Mazsi Cukrászda – témás torták, kovászos kenyér, Jászberény",
    description: "Témás és alkalmi torták, sütemények, fagyi és kovászos kenyér Jászberényben, a Thököly úti kávézóban és a Harcos utcai üzletben."
  },
  brand: { name: "Mizsi-Mazsi", tag: "Cukrászda · Jászberény" },
  hero: {
    kicker: "Cukrászda, kávézó és kenyér – Jászberény",
    title: "Torta, amire *emlékeznek*",
    text: "Szarvasos vadásztorta, gulyásos fazék, tündérház vagy szuperhős – megsütjük, amit elképzel. Mellé kovászos kenyér, ahogy régen készült, és egy erős kávé a Thököly úton.",
    btn: "Tortát tervezek",
    btn2: "Friss kenyér",
    img: { src: "assets/kepek/kavezo-belso.jpg", alt: "A Thököly úti kávézó téglafalas belső tere vitrinnel" },
    stamp: "Mizsi-Mazsi · Jászberény · cukrászda · kávézó · ",
    stat: "4,7 ★ · 115 Google-vélemény · 5600 követő"
  },
  cakes: {
    kicker: "Témás torták",
    title: "Válasszon *témát*",
    text: "Kattintson egy témára – ezeket már megsütöttük. Ha valami egészen mást szeretne, írja meg, megtervezzük.",
    items: [
      { src: "assets/kepek/szarvas-torta.jpg", theme: "Vadász", t: "Szarvasos torta galócával", d: "Kézzel festett erdei jelenet, vajkrém, marcipán gombák." },
      { src: "assets/kepek/vadasz-torta.jpg", theme: "Vadász", t: "Vadász sziluettel", d: "Naplementés oldal, zöld fűdíszítés – kerek évfordulóra." },
      { src: "assets/kepek/fazek-torta.jpg", theme: "Vicces", t: "Gulyásos fazék", d: "Piros zománcos fazék fakanállal – a szakács születésnapjára." },
      { src: "assets/kepek/tunderes-torta.jpg", theme: "Mesés", t: "Tündérház", d: "Türkiz emelet, tündér, gombák és virágok." },
      { src: "assets/kepek/szuperhos-torta.jpg", theme: "Szuperhős", t: "Pókos kétarcú torta", d: "Fekete-piros cukormassza, pók a tetején." },
      { src: "assets/kepek/harminc-torta.jpg", theme: "Évforduló", t: "Szám-torta 30-ra", d: "Kék-fehér, kerek születésnapra." }
    ]
  },
  bread: {
    kicker: "Kenyér",
    title: "Kenyér, ahogy *régen* készült",
    text: "Kovászból, lassan kelesztve, ropogós héjjal. A cukrászda pultjában is kapható – ha biztosra menne, foglaljon le egyet előre.",
    points: ["Saját kovász", "Hosszú kelesztés", "Reggel frissen"],
    images: [
      { src: "assets/kepek/kovaszos-cipo.jpg", alt: "Ropogós kovászos cipó közelről" },
      { src: "assets/kepek/kenyerek-kosarban.jpg", alt: "Frissen sült kenyerek kosárban" },
      { src: "assets/kepek/kenyerek-racson.jpg", alt: "Kenyerek hűlnek a rácson" }
    ]
  },
  sweets: {
    kicker: "A vitrinből",
    title: "Szelet, fagyi, *kávé*",
    images: [
      { src: "assets/kepek/vitrin.jpg", alt: "Süteményes vitrin sokféle szelettel" },
      { src: "assets/kepek/malnas-szelet.jpg", alt: "Málnás krémes szelet tányéron" },
      { src: "assets/kepek/oszi-szeletek.jpg", alt: "Két krémes szelet őszi dekoráció mellett" },
      { src: "assets/kepek/fagyipult.jpg", alt: "Fagylaltos pult sokféle ízzel" },
      { src: "assets/kepek/kakaos-kave.jpg", alt: "Tejszínhabos kávé és túrós sütemény" },
      { src: "assets/kepek/bejgli.jpg", alt: "Diós és mákos bejgli karácsonyfa előtt" }
    ],
    note: "Vasárnap délelőtt is friss süti és erős kávé – a gyerekeknek játszósarok."
  },
  shops: {
    kicker: "Üzleteink",
    title: "Két helyen *Jászberényben*",
    items: [
      { name: "Thököly úti kávézó", addr: "Thököly u. 14.", note: "Cukrászda és kávézó, játszósarok, fagyi", src: "assets/kepek/thokoly-uti-haz.jpg" },
      { name: "Harcos utcai üzlet", addr: "Harcos utca", note: "Sütemények, torták átvétele", src: "assets/kepek/sutik-marvanyasztalon.jpg" }
    ],
    holiday: "Karácsonyi rendelések átvétele december 23-án: Thököly úti kávézó 9–18, Harcos utcai üzlet 10–13 óra között. Üzleteink december 24-től január 11-ig zárva tartanak."
  },
  reviews: {
    items: [
      { q: "Vasárnap délelőtt is vannak nagyon jó sütik és jó erős kávé! Nagyon finom volt a rákóczi-túrós és a kinder-szelet, a kiszolgálás is nagyon kedves.", who: "Gyöngyi, Google" },
      { q: "Nagyon tetszett, hogy a kislányunkat le tudtuk tenni a kis játszósarokba. Ide biztos visszatérünk!", who: "Csilla, Google" },
      { q: "Kellemes hely, tetszik a dizájn. A kenyér nagyon finom!", who: "Imre, Google" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Torta, kenyér, *ünnepi* tálca",
    text: "Írja meg, mit és mikorra kér, és melyik üzletben venné át. Visszajelzünk, és megbeszéljük a részleteket.",
    tip: "Témás tortát legalább egy héttel előbb kérjük."
  },
  contact: {
    address: "5100 Jászberény, Thököly u. 14.",
    phone: "06 31 781 6243",
    email: "mizsimazsikft@gmail.com",
    hours: "Nyitás reggel 9-kor",
    facebook: "https://www.facebook.com/mizsimazsicukraszda/",
    mapq: "Mizsi mazsi cukrászda, Jászberény, Thököly u. 14"
  },
  footer: { text: "Cukrászda, kávézó és kenyér Jászberényben." }
};
