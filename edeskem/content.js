/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Párosító", href: "#parosito" },
    { label: "Desszertek", href: "#desszertek" },
    { label: "Torták", href: "#tortak" },
    { label: "Karácsony", href: "#karacsony" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Édeském Desszert és Kávéműhely – francia desszertek, kávé, Gyula",
    description: "Helyben készült francia újhullámos desszertek, frissen pörkölt kávé és rendelhető torták Gyulán, az Eszperantó téren."
  },
  brand: { name: "Édeském", tag: "Desszert és Kávéműhely · Gyula" },
  hero: {
    pre: "Édes",
    post: "kém",
    line: "desszert és kávéműhely · Gyula",
    text: "Klasszikus hangulatú cukrászda és kávéház az Eszperantó téren: helyben készült francia újhullámos desszertek, frissen pörkölt különleges kávék, teák – és torta minden alkalomra.",
    btn: "Mit kérjek a kávémhoz?",
    btn2: "Tortát rendelek",
    images: [
      { src: "assets/kepek/zsalya-tukor.jpg", alt: "Tükörglazúros desszerttorták" },
      { src: "assets/kepek/latte-art.jpg", alt: "Latte art egy csészében" }
    ],
    stat: "204 Google-vélemény · 3600 követő"
  },
  pair: {
    kicker: "Kávé–desszert párosító",
    title: "Mit kérsz a *kávédhoz*?",
    text: "Válaszd ki az italod, és megmutatjuk, melyik desszertünk illik hozzá a legjobban.",
    items: [
      { drink: "Espresso", why: "Az intenzív, kesernyés kávéhoz a sűrű csokoládé a legjobb pár.", dessert: "Csokoládé kocka", img: "assets/kepek/csoki-kocka.jpg" },
      { drink: "Flat white", why: "A selymes tejhab mellé a gyümölcsös savasság frissít.", dessert: "Málnás habcsókos tarte", img: "assets/kepek/malnas-tarte.jpg" },
      { drink: "Cappuccino", why: "A klasszikus olasz páros: kávé és mascarpone.", dessert: "Tiramisu pohárban", img: "assets/kepek/tiramisu.jpg" },
      { drink: "Forró csoki", why: "A sok csokihoz könnyű, gyümölcsös mousse illik.", dessert: "Zsálya tükörglazúros mousse", img: "assets/kepek/zsalya-tukor.jpg" },
      { drink: "Tea", why: "A teához a ropogós, mandulás makron dukál.", dessert: "Makronos torta", img: "assets/kepek/makron-torta.jpg" }
    ]
  },
  desserts: {
    kicker: "Desszertek",
    title: "Francia *újhullám*, helyben készítve",
    text: "Tükörglazúr, makron, tarte és mousse – minden nap frissen, a mi műhelyünkből.",
    items: [
      { src: "assets/kepek/karamell-tukor.jpg", t: "Karamellás tükörglazúr" },
      { src: "assets/kepek/csoki-kocka.jpg", t: "Csokoládé kockák" },
      { src: "assets/kepek/makron-torta.jpg", t: "Makronos torta" },
      { src: "assets/kepek/malnas-tarte.jpg", t: "Málnás habcsókos tarte" },
      { src: "assets/kepek/tiramisu.jpg", t: "Tiramisu" },
      { src: "assets/kepek/tarte-kert.jpg", t: "Gyümölcsös tarte" }
    ]
  },
  cakes: {
    kicker: "Torták rendelésre",
    title: "Születésnapra, *esküvőre*",
    text: "Alkalmi és emeletes torták egyedi kérés szerint – írd meg, mit szeretnél, és visszahívunk.",
    items: [
      { src: "assets/kepek/aranyos-emeletes.jpg", t: "Háromemeletes torta áfonyával" },
      { src: "assets/kepek/eskuvoi-harom.jpg", t: "Esküvői torta zöldekkel" },
      { src: "assets/kepek/szam-torta.jpg", t: "Csokis születésnapi torta" },
      { src: "assets/kepek/rozsas-torta.jpg", t: "Fehér torta rózsával" },
      { src: "assets/kepek/tukorglazur-tukor.jpg", t: "Étcsokis tükörglazúr" },
      { src: "assets/kepek/krem-tortak.jpg", t: "Krémtorták virággal" }
    ]
  },
  xmas: {
    kicker: "Karácsonyi kínálat",
    title: "Az ünnepi *asztalra*",
    groups: [
      { name: "Bejgli (500 g)", items: [{ n: "Mákos", p: "4 000 Ft" }, { n: "Diós", p: "4 000 Ft" }, { n: "Gesztenyés-narancsos", p: "4 000 Ft" }, { n: "Pisztáciás", p: "4 500 Ft" }] },
      { name: "Ünnepi torták", items: [{ n: "Mákos guba (12 szeletes)", p: "19 000 Ft" }, { n: "Flódni (12 szeletes)", p: "21 000 Ft" }] },
      { name: "Sütemény box", items: [{ n: "Isler, linzer, zserbó, madeleine, csokis pöfeteg, Rákóczi túrós tarte", p: "9 900 Ft" }] }
    ],
    images: [
      { src: "assets/kepek/sutibox.jpg", alt: "Karácsonyi sütemény box" },
      { src: "assets/kepek/makos-bejgli.jpg", alt: "Mákos bejgli" },
      { src: "assets/kepek/dios-bejgli.jpg", alt: "Diós bejgli" }
    ]
  },
  cafe: {
    kicker: "A kávéműhely",
    title: "Frissen pörkölt *kávé*, kerthelyiség",
    text: "Különleges, frissen pörkölt kávék, teák és forró csoki – bent a klasszikus hangulatú teremben vagy kint a teraszon.",
    images: [
      { src: "assets/kepek/kave-kert.jpg", alt: "Kávé és desszert a teraszon" },
      { src: "assets/kepek/forro-csoki.jpg", alt: "Forró csoki tejszínhabbal" },
      { src: "assets/kepek/latte-art.jpg", alt: "Latte art" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Gyere be, vagy *írj* nekünk",
    address: "5700 Gyula, Eszperantó tér 1.",
    phone: "06 66 631 748",
    email: "edeskem2022@gmail.com",
    hours: "Helyben fogyasztás, terasz · rendelés foodorán is",
    facebook: "https://www.facebook.com/people/%C3%89desk%C3%A9m-Desszert-%C3%A9s-K%C3%A1v%C3%A9m%C5%B1hely/100076510337947/",
    mapq: "Édeském Desszert és Kávéműhely, Gyula, Eszperantó tér 1"
  },
  footer: { text: "Francia desszertek és különleges kávék Gyulán." }
};
