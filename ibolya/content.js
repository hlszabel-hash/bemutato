/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Merről jössz?", href: "#fagyi" },
    { label: "Desszertek", href: "#desszertek" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Ibolya Cukrászda – kézműves fagylalt, torta, sütemény · Törökszentmiklós",
    description: "Ibolya Cukrászda Törökszentmiklóson, a Kossuth úton: helyben, saját üzemben készült kézműves fagylalt, realisztikus desszertek, sütemények, torták, teasütemények. Nagy parkoló."
  },
  brand: { name: "Ibolya Cukrászda", tag: "Törökszentmiklós" },
  hero: {
    kicker: "Helyben, saját üzemünkben készül",
    title: "Szeretet *első harapásra*",
    text: "Kézműves fagylalt, realisztikus desszertek, torták, édes és sós teasütemények – a főút mellett, nagy parkolóval. Ha arra jársz, térj be!",
    btn: "Tortát rendelek",
    btn2: "Merről jössz?",
    stat: "960 Google-értékelés · 3 400 követő",
    scoops: [
      { src: "assets/kepek/fagyi-1.jpg", alt: "Kézműves fagylalt a pultban" },
      { src: "assets/kepek/eper-desszert.jpg", alt: "Eper formájú realisztikus desszert" },
      { src: "assets/kepek/eperkosarkak.jpg", alt: "Epres kosárkák" }
    ]
  },
  gelato: {
    kicker: "Útközben",
    title: "Merről *jössz?*",
    text: "Sokan útközben ugranak be hozzánk. Válaszd ki, honnan indulsz – megmutatjuk, nagyjából mennyi az út egy gombócig. A napi fagyiízeket a pultnál találod.",
    towns: [
      { n: "Fegyvernek", km: 11, min: 10 },
      { n: "Szolnok", km: 22, min: 20 },
      { n: "Martfű", km: 27, min: 25 },
      { n: "Kunhegyes", km: 27, min: 25 },
      { n: "Kisújszállás", km: 31, min: 25 },
      { n: "Karcag", km: 47, min: 35 }
    ],
    note: "a Kossuth úton, nagy parkolóval. Szállj ki, nyújtózz egyet, és kérj egy gombócot!",
    images: [
      { src: "assets/kepek/fagyi-2.jpg", alt: "Fagylaltok a pultban" },
      { src: "assets/kepek/fagyi-3.jpg", alt: "Csokis és gyümölcsös fagylaltok" }
    ]
  },
  sweets: {
    kicker: "Desszertek",
    title: "Úgy néz ki, mint a *gyümölcs*",
    text: "Realisztikus desszertjeink, szeletek és pohárkrémek – a szemnek is, a szájnak is.",
    items: [
      { src: "assets/kepek/fagyi-3.jpg", t: "Gyümölcsfagyik" },
      { src: "assets/kepek/eperkosarkak.jpg", t: "Epres kosárkák" },
      { src: "assets/kepek/eper-desszert.jpg", t: "Eperdesszert" },
      { src: "assets/kepek/pisztacia-kosarkak.jpg", t: "Pisztáciás kosárkák" },
      { src: "assets/kepek/desszertek.jpg", t: "Habos pohárdesszertek" },
      { src: "assets/kepek/szeletek.jpg", t: "Áfonyás szeletek" },
      { src: "assets/kepek/szeletek-2.jpg", t: "Gyümölcsös szeletek" },
      { src: "assets/kepek/shake.jpg", t: "Turmix tejszínhabbal" }
    ]
  },
  hours: {
    kicker: "Ünnepi nyitvatartás",
    title: "Mikor *találsz* minket?",
    list: [
      { d: "Dec. 24.", h: "9:00–12:00" },
      { d: "Dec. 25–27.", h: "Zárva" },
      { d: "Dec. 28–30.", h: "9:00–20:00" },
      { d: "Dec. 31.", h: "9:00–12:00" },
      { d: "Jan. 1–3.", h: "Zárva" },
      { d: "Jan. 4-től", h: "Nyitás 9:00" }
    ],
    note: "Kellemes ünnepeket és boldog új évet kívánunk!"
  },
  about: {
    kicker: "Ha arra jársz",
    title: "A főút mellett, *nagy parkolóval*",
    text: "A Kossuth úton: könnyű megállni, van hely leülni, és a gyerekeknek is jut egy gombóc. Sokan útközben ugranak be hozzánk – és visszajárnak.",
    image: { src: "assets/kepek/uzletbelso.jpg", alt: "Az Ibolya Cukrászda belső tere a logóval" }
  },
  contact: {
    kicker: "Rendelés",
    title: "Tortát, süteményt *rendelnél?*",
    address: "5200 Törökszentmiklós, Kossuth Lajos u. 187.",
    phone: "06 56 784 953",
    email: "ibolyacukraszda@gmail.com",
    hours: "Hétköznapi nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/ibolyacukraszdatorokszentmiklos",
    mapq: "Ibolya Cukrászda, Törökszentmiklós, Kossuth Lajos u. 187"
  },
  footer: { text: "Kézműves fagylalt, desszertek és torták Törökszentmiklóson." }
};
