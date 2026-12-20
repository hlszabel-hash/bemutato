/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Figurás torták", href: "#figurak" },
    { label: "Szerencsekerék", href: "#kerek" },
    { label: "Ünnepi árlap", href: "#arlap" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Dalvador Cukrászda – figurás torták, bejgli · Dunakeszi, Alagliget",
    description: "Dalvador Cukrászda Dunakeszin, a Fóti úton (Alagliget): figurás és egyedi torták, szeletes sütemények, bejgli, flódni, pozsonyi kifli."
  },
  brand: { name: "Dalvador", tag: "Cukrászda · Dunakeszi-Alagliget" },
  hero: {
    kicker: "Fóti út 107. · Alagi üzletsor",
    title: "Egy hely, ami *hiányzott* Alagligetnek",
    text: "Unikornis, cica, Lego, Minecraft, sellő vagy sárkány – a tortáink olyanok, amilyennek a gyerek elképzeli. És ha az óra is folyik rajta, az sem baj.",
    btn: "Tortát rendelek",
    btn2: "Pörgess egyet!",
    stat: "429 Google-értékelés · 98% ajánlja",
    float: [
      { src: "assets/kepek/dali-torta.jpg", alt: "Torta folyó órával – a Dalvador névadó tortája" },
      { src: "assets/kepek/unikornis-torta.jpg", alt: "Unikornisos torta" },
      { src: "assets/kepek/sarkany-torta.jpg", alt: "Sárkányos torta" },
      { src: "assets/kepek/makaron-torta.jpg", alt: "Makaronos torta" },
      { src: "assets/kepek/cica-torta.jpg", alt: "Cicás torta" }
    ]
  },
  figs: {
    kicker: "Figurás torták",
    title: "Mondd meg, *ki* a kedvence",
    text: "Születésnapra a kedvenc mesehős, játék vagy állat – fondanttal, cukorképpel vagy krémmel. Fotót is küldhetsz ötletnek.",
    items: [
      { src: "assets/kepek/lego-torta.jpg", t: "Lego-torta Bálintnak" },
      { src: "assets/kepek/minecraft-torta.jpg", t: "Minecraft" },
      { src: "assets/kepek/sello-torta.jpg", t: "A kis hableány" },
      { src: "assets/kepek/mancs-torta.jpg", t: "Mancsos makaron" },
      { src: "assets/kepek/marie-torta.jpg", t: "Marie cica" },
      { src: "assets/kepek/unikornis-torta.jpg", t: "Unikornis" },
      { src: "assets/kepek/kinder-torta.jpg", t: "Kinder Bueno" },
      { src: "assets/kepek/sarkany-torta.jpg", t: "Fogatlan, a sárkány" }
    ]
  },
  wheel: {
    kicker: "Szerencsekerék",
    title: "Nem tudsz *dönteni?*",
    text: "A pultnál is van kerekünk – itt is kipróbálhatod. Pörgesd meg, és megmutatjuk, melyik tortánkat kóstold legközelebb.",
    list: [
      { n: "Chuppa eper", src: "assets/kepek/chuppa-eper.jpg" },
      { n: "Eszterházy", src: "assets/kepek/eszterhazy.jpg" },
      { n: "Gyümölcsös túrótorta", src: "assets/kepek/turotorta.jpg" },
      { n: "Málnás krémes", src: "assets/kepek/malnas-kremes.jpg" },
      { n: "Kinder Bueno", src: "assets/kepek/kinder-torta.jpg" },
      { n: "Makarontorta", src: "assets/kepek/makaron-torta.jpg" }
    ]
  },
  prices: {
    kicker: "Ünnepi árlap",
    title: "Bejgli, kifli, *flódni*",
    text: "Karácsonyi rendelést december 20-ig vettünk fel – ami a pultban van, azt ünnepek előtt is megtalálod.",
    bejgli: [
      { n: "Diós, mákos", p: "500 g 3 800 Ft · 250 g 1 900 Ft" },
      { n: "Meggyes mák, áfonyás dió, szilvás-mandulás, gesztenyés", p: "500 g 4 000 Ft · 250 g 2 000 Ft" }
    ],
    other: [
      { n: "Pozsonyi kifli (diós, mákos)", p: "650 Ft/db" },
      { n: "Pozsonyi kifli (gesztenyés)", p: "850 Ft/db" },
      { n: "Hókifli", p: "6 500 Ft/kg" },
      { n: "Mézes krémes", p: "950 Ft/db" },
      { n: "Méteres kalács", p: "990 Ft/db" },
      { n: "Flódni", p: "990 Ft/db" },
      { n: "Zserbó", p: "800 Ft/db" },
      { n: "Mézeskalács", p: "7 500 Ft/kg · díszített 8 500 Ft/kg" }
    ],
    images: [
      { src: "assets/kepek/makos-bejgli.jpg", alt: "Mákos bejgli" },
      { src: "assets/kepek/flodni.jpg", alt: "Flódni szelet" },
      { src: "assets/kepek/kalacsok.jpg", alt: "Kalácskoszorúk" }
    ]
  },
  shop: {
    kicker: "Az üzlet",
    title: "A színes falú ház a *Fóti úton*",
    text: "Az alagi temető melletti üzletsoron, a festett falú házban. Szeletes sütemények, pohárdesszertek, fagyi, kávé – és a pult mellett a szerencsekerék.",
    image: { src: "assets/kepek/uzlet.jpg", alt: "A Dalvador Cukrászda festett homlokzata" }
  },
  contact: {
    kicker: "Rendelés",
    title: "Írd meg, *megsütjük*",
    address: "2120 Dunakeszi, Fóti út 107. (Alagi temető üzletsor)",
    phone: "06 20 257 1633",
    email: "dalvadorcukraszda@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/dalvadorcukraszda/",
    mapq: "Dalvador Cukrászda, Dunakeszi, Fóti út 107"
  },
  footer: { text: "Figurás torták, sütemények és bejgli Dunakeszi-Alagligeten." }
};
