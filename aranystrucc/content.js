/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "A szalon", href: "#szalon" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Torták", href: "#tortak" },
    { label: "Kapcsolat", href: "#rendeles" }
  ],
  meta: {
    title: "Arany Strucc Cukrászda és Kávéház – Kőszeg, Várkör 124.",
    description: "Kávéház és cukrászda Kőszeg történelmi Várkörén: zöld szalon csillárokkal, vitrinnyi sütemény, egyedi és esküvői torták rendelésre."
  },
  brand: { name: "Arany Strucc", tag: "Cukrászda és Kávéház · Kőszeg" },
  hero: {
    kicker: "Kőszeg · Várkör 124.",
    title: "Egy kávé a *Várkörön*, ahogy régen",
    text: "Boltíves szalon, zöld tapéta, csillárok és egy vitrinnyi sütemény Kőszeg szívében. Ülj be egy kávéra, vagy rendelj tortát a családi ünnepre.",
    btn: "Tortát rendelek",
    btn2: "Nézz be a szalonba",
    image: { src: "assets/kepek/szalon-nappal.jpg", alt: "Az Arany Strucc kávéház szalonja boltívekkel és csillárokkal" },
    plaque: "Cukrászda és Kávéház",
    stat: "281 Google-vélemény · 2 100 követő"
  },
  salon: {
    kicker: "A szalon",
    title: "Mikor jössz *hozzánk?*",
    text: "Ugyanaz a szalon, mindig másképp. Válassz napszakot.",
    times: [
      { n: "Délelőtt", s: "kávé és friss kifli", d: "Napfény a boltívek alatt, csend és egy jó kávé – a Várkör legnyugodalmasabb órája.", src: "assets/kepek/szalon-nappal.jpg" },
      { n: "Délután", s: "torta és beszélgetés", d: "A vitrin ilyenkor a legteljesebb: krémesek, mignonok, torták szeletre. Hozd a barátnőket, a nagymamát, a gyerekeket.", src: "assets/kepek/vitrin-szeletek.jpg" },
      { n: "Adventkor", s: "fenyő és gyertyafény", d: "Feldíszített fenyő, meleg fények, puha fotelek – áldott adventi várakozást kívánunk mindenkinek!", src: "assets/kepek/szalon-advent.jpg" },
      { n: "Nyáron", s: "terasz a Várkörön", d: "Kint a teraszon, a történelmi házsor előtt – egy fagyi vagy egy szelet torta a napernyő alatt.", src: "assets/kepek/epulet.jpg" }
    ]
  },
  case: {
    kicker: "Vitrin",
    title: "Válassz a *pultból*",
    text: "Minden nap teli vitrin: krémesek, gyümölcsös szeletek, mignonok, torták szeletre. Vidd el dobozban, vagy kérd a szalonba.",
    a: { src: "assets/kepek/vitrin.jpg", alt: "Süteményes vitrin a cukrászdában" },
    b: { src: "assets/kepek/vitrin-szeletek.jpg", alt: "Szeletes sütemények a vitrinben" }
  },
  cakes: {
    kicker: "Torták rendelésre",
    title: "Esküvőre, szülinapra, *kedvenc bandával*",
    text: "Emeletes esküvői torta, névre szóló szülinapi torta, a kamasz kedvencével díszítve – írd meg az elképzelést, mi megsütjük.",
    items: [
      { src: "assets/kepek/eskuvoi-torta-terasz.jpg", t: "Emeletes esküvői torta lila rózsákkal" },
      { src: "assets/kepek/blackpink-torta.jpg", t: "Drip torta makronnal" },
      { src: "assets/kepek/turkiz-torta.jpg", t: "Türkiz születésnapi torta" },
      { src: "assets/kepek/rozsaszin-torta.jpg", t: "Rózsaszín habtorta" },
      { src: "assets/kepek/eskuvoi-torta.jpg", t: "Kétszintes esküvői torta" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Asztal vár, *torta* készül",
    address: "9730 Kőszeg, Várkör 124.",
    phone: "06 94 563 345",
    phone2: "06 20 243 1898",
    email: "cukraszuzem2018@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/aranystrucc.cukraszda",
    mapq: "Arany Strucc Cukrászda, Kőszeg, Várkör 124"
  },
  footer: { text: "Cukrászda és kávéház Kőszeg történelmi Várkörén." }
};
