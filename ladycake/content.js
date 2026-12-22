/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Lady Boxok", href: "#boxok" },
    { label: "Sütemények", href: "#sutik" },
    { label: "Tortarendelés", href: "#torta" },
    { label: "Workshop", href: "#workshop" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Lady Cake Kézműves cukrászda és tortaműhely – Vásárosnamény",
    description: "Lady Cake Vásárosnaményben: kézműves sütemények, ünnepi Lady Boxok, egyedi torták, gyerek tortadíszítő workshop. Dózsa György utca 18/a."
  },
  hero: {
    kicker: "Kézműves cukrászda és tortaműhely · Vásárosnamény",
    title: "Minden szelet *saját kézzel* készül",
    text: "Sajttorta áfonyával, mézes krémes, zserbó, Ferrero – és egyedi torták, amiket pontosan arra az alkalomra díszítünk, amire kéritek.",
    btn: "Lady Boxot kérek",
    btn2: "Tortát rendelnék",
    tiers: [
      { src: "assets/kepek/maci-torta2.jpg", t: "Mackós karácsonyi torta" },
      { src: "assets/kepek/bogyos-torta.jpg", t: "Csorgatott születésnapi torta gyümölccsel" },
      { src: "assets/kepek/maci-torta4.jpg", t: "Mackó a tortán" },
      { src: "assets/kepek/feher-torta.jpg", t: "Fehér alaptorta díszítés előtt" },
      { src: "assets/kepek/maci-torta1.jpg", t: "Ünnepi mackós torta" },
      { src: "assets/kepek/maci-torta3.jpg", t: "Mackós torta cukorpálcával" }
    ]
  },
  boxes: {
    kicker: "Lady Boxok",
    title: "Kicsi, Közepes vagy *Nagy*?",
    text: "Előre összeállított süteménydobozok az ünnepi asztalra – csak ki kell bontani.",
    items: [
      { n: "Kicsi Lady Box", pcs: 12, p: 6500, list: "2 db kijevi · 2 db mézes krémes · 2 db ünnepi diós · 2 db kókuszgolyó · 2 db zserbó · 2 db málnás-csokis szelet" },
      { n: "Közepes Lady Box", pcs: 16, p: 9400, list: "2 db lúdláb · 2 db kijevi · 2 db zserbó · 2 db mézes krémes · 2 db sajttorta · 2 db kókuszkocka · 2 db madártej · 2 db ünnepi diós" },
      { n: "Nagy Lady Box", pcs: 28, p: 17000, list: "4 db kijevi · 4 db mézes krémes · 4 db málnás-csokis szelet · 4 db zserbó · 2 db sajttorta · 2 db lúdláb · 2 db Ferrero · 2 db gesztenyealagút · 2 db madártej · 2 db ünnepi diós" }
    ],
    note: "Rendelés leadási határidő: december 17., vagy amíg kapacitásunk engedi."
  },
  sweets: {
    kicker: "Süteménykínálat",
    title: "Darabra, *kettőtől*",
    text: "Egy féle süteményből minimum 2 darab rendelhető.",
    items: [
      { n: "Sajttorta (áfonya, mangó, eper, málna, karamell)", p: "850 Ft/db" },
      { n: "Csokis kosár", p: "250 Ft/db" },
      { n: "Ünnepi diós", p: "550 Ft/db" },
      { n: "Gesztenye alagút", p: "690 Ft/db" },
      { n: "Zserbó", p: "690 Ft/db" },
      { n: "Mézes krémes", p: "550 Ft/db" },
      { n: "Kijevi", p: "590 Ft/db" },
      { n: "Kókuszgolyó", p: "390 Ft/db" },
      { n: "Lúdláb", p: "590 Ft/db" },
      { n: "Narancsos csoki szelet", p: "690 Ft/db" },
      { n: "Málnás mákos", p: "590 Ft/db" },
      { n: "Madártej", p: "490 Ft/db" },
      { n: "Fanta szelet", p: "590 Ft/db" },
      { n: "Raffaello", p: "790 Ft/db" },
      { n: "Oroszkrém", p: "690 Ft/db" },
      { n: "Fekete erdő", p: "690 Ft/db" },
      { n: "Ferrero", p: "790 Ft/db" }
    ]
  },
  cake: {
    kicker: "Tortarendelés",
    title: "Így lesz *a ti* tortátok",
    steps: [
      { t: "Legalább 1 héttel előtte", d: "A tortarendelést legalább egy héttel az átvétel előtt kérjük leadni – az egyedi díszítésűeknél még korábban keressetek." },
      { t: "Előleg", d: "A rendelés az előleg befizetésével válik véglegessé." },
      { t: "Rövid határidő?", d: "Csak szabad kapacitás esetén tudjuk vállalni, de kérdezni mindig lehet." },
      { t: "Hétvégére csütörtökig", d: "Az adott hétvégére csütörtöktől már nem tudunk új tortarendelést felvenni." }
    ],
    items: [
      { src: "assets/kepek/bogyos-torta.jpg", t: "Boldog születésnapot – csorgatott, gyümölcsös" },
      { src: "assets/kepek/maci-kozel.jpg", t: "Mackós ünnepi torta közelről" },
      { src: "assets/kepek/terem.jpg", t: "Kész torta az üzletben" }
    ]
  },
  workshop: {
    kicker: "Gyerekeknek",
    title: "Tortadíszítő *workshop*",
    text: "Decemberben a gyerekek saját kezükkel díszítették fel a mackós karácsonyi tortájukat – marcipán, cukorpálca, sok-sok nevetés. Figyeljétek a Facebookot, jön a következő!",
    items: [
      { src: "assets/kepek/maci-torta1.jpg", t: "Workshopon készült mackós torta" },
      { src: "assets/kepek/maci-torta3.jpg", t: "Cukorpálca és ajándékdoboz – gyerekkézzel" },
      { src: "assets/kepek/maci-torta4.jpg", t: "Kész a mű!" }
    ]
  },
  contact: {
    kicker: "Rendelés & nyitvatartás",
    title: "Gyertek *be* hozzánk!",
    address: "4800 Vásárosnamény, Dózsa György utca 18/a",
    phone: "+36 20 808 0947",
    facebook: "https://www.facebook.com/p/Lady-Cake-K%C3%A9zm%C5%B1ves-cukr%C3%A1szda-%C3%A9s-tortam%C5%B1hely-100066268462810/",
    mapq: "Lady Cake, Vásárosnamény, Dózsa György utca 18/a",
    hours: [
      { d: "December 24.", h: "8:30–11:00" },
      { d: "December 25–29.", h: "zárva" },
      { d: "December 30.", h: "10:00–18:00" },
      { d: "December 31.", h: "8:30–11:00" }
    ]
  },
  footer: { text: "Kézműves sütemények és egyedi torták Vásárosnaményben." }
};
