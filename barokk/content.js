/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Igazi vagy süti?", href: "#jatek" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "A cukrászda", href: "#cukraszda" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Barokk Cukrászda – Kalocsa, a Főszékesegyház szomszédságában",
    description: "Különleges sütemények, gyümölcs formájú desszertek, dobostorta, kávé Kalocsán, a Szent István király úton, a barokk belváros szívében. Minden nap 10–18."
  },
  brand: { name: "Barokk", tag: "Cukrászda · Kalocsa" },
  hero: {
    kicker: "Kalocsa, Szent István király út 2–4.",
    title: "Desszertek a *barokk* belváros szívében",
    text: "A Főszékesegyház szomszédságában, okkersárga barokk házban: körtének, almának, banánnak látszó desszertek, különleges dobostorta, jó kávé. Régóta ide járnak a kalocsaiak – nosztalgiából és a sütik miatt.",
    btn: "Igazi vagy süti?",
    btn2: "Tortát rendelek",
    stat: "411 Google-vélemény · 1 600 követő",
    image: { src: "assets/kepek/korte-desszert.jpg", alt: "Körte formájú desszertek" }
  },
  game: {
    kicker: "Igazi vagy süti?",
    title: "Nem *gyümölcs* – desszert!",
    text: "Vitrinünkben a körte, az alma és a banán is süti. Koppints a képre, és megmutatjuk, mi rejtőzik a héj alatt.",
    cards: [
      { src: "assets/kepek/korte-desszert.jpg", q: "Körte?", a: "Süti! Selymes mousse, gyümölcsös belső, körte formájú bevonat – szárral, levéllel." },
      { src: "assets/kepek/piros-alma-desszert.jpg", q: "Piros alma?", a: "Süti! Tükörfényes vörös glazúr alatt könnyű krém és ropogós alap." },
      { src: "assets/kepek/banan-alma-desszert.jpg", q: "Banán és zöldalma?", a: "Süti mind! Egy egész tálcányi gyümölcsforma, a vitrinben ilyen színes." },
      { src: "assets/kepek/vitrin-tok.jpg", q: "Kis tök?", a: "Süti! Őszi különlegesség narancssárga bevonattal, a többi desszert között." },
      { src: "assets/kepek/suni-desszert.jpg", q: "Kis süni?", a: "Süti! A gyerekek kedvence: csokis-krémes sün pohárban." }
    ]
  },
  vitrin: {
    kicker: "A vitrin",
    title: "Különleges sütik, *különleges* dobos",
    text: "„A dobostorta egészen különlegesen finom” – írta egy vendégünk. Mellette torták virággal, bonbonok, szeletek és sós falatok.",
    items: [
      { src: "assets/kepek/csokitorta-virag.jpg", t: "Csokitorta virágokkal" },
      { src: "assets/kepek/vitrin-bonbon.jpg", t: "Bonbonok és mini desszertek" },
      { src: "assets/kepek/epres-szelet.jpg", t: "Epres szelet" },
      { src: "assets/kepek/vitrin-kortek.jpg", t: "Körték a vitrinben" },
      { src: "assets/kepek/sos-pite.jpg", t: "Sós falat kávé mellé" }
    ]
  },
  place: {
    kicker: "A cukrászda",
    title: "Okker falak, *csillár*, a Főszékesegyház mellett",
    text: "Kalocsa barokk belvárosában, a Szentháromság tér és a Főszékesegyház közelében. Bent csillár, vörös székek, márványpadló; kint árkád alatti asztalok.",
    images: [
      { src: "assets/kepek/ter-szobor.jpg", alt: "A cukrászda a téren, szoborral" },
      { src: "assets/kepek/szalon.jpg", alt: "A cukrászda terme csillárral" },
      { src: "assets/kepek/bejarat.jpg", alt: "A bejárat cégtáblával" },
      { src: "assets/kepek/arkad.jpg", alt: "Asztalok az árkád alatt" },
      { src: "assets/kepek/terem.jpg", alt: "A belső terem" },
      { src: "assets/kepek/foszekesegyhaz.jpg", alt: "A kalocsai Főszékesegyház" }
    ],
    reviews: [
      { q: "Régóta járunk ide, mindig jól érezzük magunkat, nosztalgikus érzés itt lenni. A sütik különlegesek.", a: "Google-vélemény" },
      { q: "Kellemes környezet, kitűnő kávé és remek sütemények. A dobostorta egészen különlegesen finom.", a: "Google-vélemény" },
      { q: "Szép helyen van a cukrászda, készséges személyzettel. A sütemények finomak voltak.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Torta, desszerttál, *rendelésre*",
    address: "6300 Kalocsa, Szent István király út 2–4.",
    phone: "06 30 896 2558",
    email: "kapitanyszandra@gmail.com",
    hours: "Minden nap 10:00–18:00",
    facebook: "https://www.facebook.com/profile.php?id=61555457734133",
    mapq: "Barokk Cukrászda, Kalocsa, Szent István király út 2"
  },
  footer: { text: "Cukrászda Kalocsa barokk belvárosában." }
};
