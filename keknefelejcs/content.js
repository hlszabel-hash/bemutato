/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Bejgli-rendelő", href: "#bejgli" },
    { label: "Torták", href: "#tortak" },
    { label: "Péksütik", href: "#pekaru" },
    { label: "Csapat", href: "#csapat" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Kéknefelejcs Cukrászda – torta, bejgli, sütemény · Orosháza",
    description: "Kéknefelejcs Cukrászda Orosházán, a Kossuth utcán: születésnapi és alkalmi torták, bejgli, apró édes és sós sütemények, kalács, fagylalt. Rendelést felveszünk."
  },
  brand: { name: "Kéknefelejcs Cukrászda", tag: "Orosháza · Kossuth u. 48." },
  hero: {
    kicker: "Orosháza · Kossuth Lajos utca 48.",
    title: "Ennyi finomság, ennyi íz – *melyikkel kezded?*",
    text: "Torták születésnapra és bálra, bejgli az ünnepi asztalra, apró édes és sós sütemények, reggelre friss kalács. Rendelést felveszünk.",
    btn: "Bejglit rendelek",
    btn2: "Tortát kérek",
    stat: "920 Google-értékelés · 7 200 követő",
    arches: [
      { src: "assets/kepek/vitrinek.jpg", alt: "Hűtővitrinek tele süteménnyel" },
      { src: "assets/kepek/bejgli-szelet.jpg", alt: "Mákos és diós bejgli felszeletelve" },
      { src: "assets/kepek/csokidiszes-torta.jpg", alt: "Csokidíszes torta" },
      { src: "assets/kepek/kiflik-tepsi.jpg", alt: "Frissen sült kiflik tepsiben" }
    ]
  },
  bejgli: {
    kicker: "Ünnepi bejgli-rendelő",
    title: "Rakd össze, *mi kisütjük*",
    text: "Válaszd ki a tölteléket és a darabszámot, majd az átvétel napját – a rendelés bekerül az üzenetbe, mi visszaigazoljuk.",
    fillings: ["Mákos", "Diós", "Vegyes (fél-fél)"],
    days: [
      { d: "Dec. 23. (szerda)", h: "8–18 óráig" },
      { d: "Dec. 24. (csütörtök)", h: "7–12 óráig" },
      { d: "Dec. 27. (vasárnap)", h: "8–18 óráig" }
    ],
    note: "December 25–26-án zárva vagyunk. Kellemes karácsonyt kívánunk!",
    image: { src: "assets/kepek/bejglik.jpg", alt: "Frissen sült kalácsok a pulton" }
  },
  cakes: {
    kicker: "Torták",
    title: "Boldog szülinapot – *nálunk készül*",
    text: "Krémtorták, csokis és gyümölcsös torták, feliratos tortalap bálra, évfordulóra. Írd meg, hány főre és mikorra!",
    items: [
      { src: "assets/kepek/szulinapi-torta.jpg", t: "Boldog szülinapot!" },
      { src: "assets/kepek/rozsaszin-torta.jpg", t: "Rózsaszín mintás torta" },
      { src: "assets/kepek/csokolade-torta.jpg", t: "Csokoládétorta rózsákkal" },
      { src: "assets/kepek/kremtorta.jpg", t: "Krémtorta csokidíszekkel" },
      { src: "assets/kepek/feher-torta.jpg", t: "Fehér torta szederrel" },
      { src: "assets/kepek/habos-torta.jpg", t: "Habos karamelltorta" },
      { src: "assets/kepek/pottyos-torta.jpg", t: "Pöttyös csokitorta" },
      { src: "assets/kepek/csokitorta.jpg", t: "Csokis díszítés" }
    ]
  },
  bake: {
    kicker: "Péksütik",
    title: "Reggelre *frissen*",
    items: [
      { src: "assets/kepek/kalacs-karacsonyfa.jpg", t: "Fonott kalács", n: "Karácsonyfa mellől egyenesen az asztalra" },
      { src: "assets/kepek/kiflik-tepsi.jpg", t: "Kifli", n: "Ropogós, tepsiből" },
      { src: "assets/kepek/bukta.jpg", t: "Bukta, briós", n: "Puha, fényes tetővel" },
      { src: "assets/kepek/zseles-kockak.jpg", t: "Zselés kockák", n: "Gyerekek kedvence" },
      { src: "assets/kepek/kokuszgolyo.jpg", t: "Kókuszgolyó", n: "Csokiba mártva" },
      { src: "assets/kepek/vorosbarsony.jpg", t: "Vörös bársony szelet", n: "Habpöttyökkel" }
    ]
  },
  team: {
    kicker: "A csapat",
    title: "Akik *hajnalban* kezdenek",
    text: "Cukrászok, eladók, sütők – és decemberben a Mikulás is beugrik. Mi sütjük az orosházi bálok tortáit is: a 47. Bál tortája is nálunk készült.",
    image: { src: "assets/kepek/csapat-mikulassal.jpg", alt: "A Kéknefelejcs csapata a Mikulással" },
    image2: { src: "assets/kepek/bal-torta.jpg", alt: "A 47. Bál feliratos tortája" }
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Rendelést *felveszünk*",
    address: "5900 Orosháza, Kossuth Lajos u. 48.",
    phone: "06 68 412 977",
    email: "keknefelejcs2026@gmail.com",
    hours: "Ünnepek alatt: dec. 23. 8–18, dec. 24. 7–12, dec. 27. 8–18",
    facebook: "https://www.facebook.com/keknefelejcs.cukraszda/",
    mapq: "Kéknefelejcs Cukrászda, Orosháza, Kossuth Lajos u. 48"
  },
  footer: { text: "Torták, bejgli, sütemények és fagylalt Orosháza belvárosában." }
};
