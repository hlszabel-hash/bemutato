/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Zsúrdoboz", href: "#zsur" },
    { label: "Torták", href: "#tortak" },
    { label: "A pult", href: "#pult" },
    { label: "Nyitvatartás", href: "#kapcsolat" }
  ],
  meta: {
    title: "Rokokó Cukrászda – Lenti, Sugár út 2/a",
    description: "Rokokó Cukrászda Lentiben: zsúrsütemények 4 darabonként, kerek és téglalap torták, mentes sütik, pultos kínálat. Rendelés telefonon és Messengeren."
  },
  hero: {
    kicker: "Lenti · Sugár út 2/a",
    title: "Varázsoljunk együtt *friss finomságokat* az ünnepi asztalra",
    text: "Teasütemény, krémes, mentes különlegesség és torta – a pultból válogatva vagy előre rendelve.",
    btn: "Összeállítom a zsúrdobozt",
    btn2: "Torták",
    img: "assets/kepek/vitrin.jpg",
    img2: "assets/kepek/torta-bogyo.jpg",
    img3: "assets/kepek/torta-spiral.jpg"
  },
  zsur: {
    kicker: "Zsúrdoboz-összeállító",
    title: "Négyesével, *ahogy* szereted",
    text: "A zsúr sütemények kizárólag 4 darabonként rendelhetők. Kattints a sütikre, és mi összeadjuk a dobozt.",
    groups: [
      { n: "Zsúr teasütemények", p: 1200, items: ["Tekercs (lekvár, piskóta)", "Geszti (gesztenyés piskóta)", "Kókusztekercs (kókusz, rum)", "Csokigolyó (rum, csokoládé)", "Kókuszgolyó (rum, kókusz)", "Isler (erdei lekvár, csokoládé)", "Linzer (baracklekvár, linzer)", "Hókifli (dió, porcukor)", "Kosárka (karamelles)"] },
      { n: "Zsúr krémes sütemények", p: 1800, items: ["Mézes (méz, fahéj, lekvár)", "Hatlapos (hat lap, kakaós krém)", "Kókuszkocka (csokoládé, kókusz)", "Zalakocka (főzött krém)", "Krokant (dió, vanília)", "Zserbó (dió, baracklekvár, csoki)", "Júlia (túró, barack)", "Mámor (vanília, mogyorókrém)", "Eufória (áfonya, csokoládé)", "Lenti (ribizli, dió, vanília)", "René (belga csokoládé)", "Poppy (mák, ribizli)", "Éva (alma, fahéj, karamell)", "Kráken (meggy, gesztenye, dió)"] },
      { n: "Zsúr különleges sütemények", p: 2400, items: ["Cukor-gluténmentes Raffaello", "Cukormentes csokis szelet", "Mentes Panna (liszt-, laktóz-, cukormentes)", "Wonka (triplacsokis sajttorta)", "Dubai (pisztácia, kadayif)"] }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Kerek vagy *téglalap*?",
    round: { n: "Kerek torták", s: "12, 16, 20, 24, 28 szeletes (30 téglalap)", f: "Csokoládé · Oroszkrém · Gesztenye · Fekete-erdő · Erdei-áfonya · Túró-barack" },
    rect: { n: "Téglalap torták", s: "4, 8, 12, 15, 20, 25, 30 szeletes", f: "Zalakocka · Krokant · Mámor · Eufória" },
    note: "A tortákról érdeklődjön üzletünkben vagy telefonon!",
    items: [
      { src: "assets/kepek/torta-bogyo.jpg", t: "Csorgatott torta erdei gyümölccsel" },
      { src: "assets/kepek/torta-feher.jpg", t: "Fehér torta csokigolyókkal" },
      { src: "assets/kepek/torta-csoki.jpg", t: "Csokoládétorta" },
      { src: "assets/kepek/torta-spiral.jpg", t: "Csokispirál torta" },
      { src: "assets/kepek/torta-gyumolcs.jpg", t: "Gyümölcsös habtorta" },
      { src: "assets/kepek/torta-szolo.jpg", t: "Szőlős-epres torta" }
    ]
  },
  counter: {
    kicker: "A pult",
    title: "Bőséges *választék*, minden nap",
    text: "Sok-sok friss sütemény és néhány torta – helyben is tudtok válogatni.",
    items: [
      { src: "assets/kepek/pult2.jpg", t: "Tekercsek és krémesek" },
      { src: "assets/kepek/piros-kupola.jpg", t: "Piros tükörmázas kupola" },
      { src: "assets/kepek/wonka.jpg", t: "Wonka és pohárdesszertek" },
      { src: "assets/kepek/pult3.jpg", t: "Színes szeletek" },
      { src: "assets/kepek/lila-kupola.jpg", t: "Lila kupola áfonyával" },
      { src: "assets/kepek/szeletek.jpg", t: "Gyümölcsös szeletek" },
      { src: "assets/kepek/aprosuti.jpg", t: "Aprósüti dobozban" },
      { src: "assets/kepek/pult4.jpg", t: "A teljes pult" }
    ]
  },
  contact: {
    kicker: "Nyitvatartás & rendelés",
    title: "Várunk *benneteket!*",
    address: "8960 Lenti, Sugár út 2/a",
    phone: "+36 92 963 152",
    facebook: "https://www.facebook.com/rokokocukraszda/",
    mapq: "Rokokó Cukrászda, Lenti, Sugár út 2",
    hours: [
      { d: "December 21–23.", h: "9:00–18:00" },
      { d: "December 24.", h: "8:00–12:00" },
      { d: "December 25–27.", h: "zárva" },
      { d: "December 28–31.", h: "nyitva" }
    ]
  },
  footer: { text: "Sütemények, zsúrsütik és torták Lentiben." }
};
