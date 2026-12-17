/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Mai ajánlat", href: "#harang" },
    { label: "Kínálat", href: "#kinalat" },
    { label: "Torták", href: "#tortak" },
    { label: "A cukrászda", href: "#cukraszda" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Bim-Bam Cukrászda – sütemények, torták, fagylalt · Kiskőrös, Luther tér",
    description: "2009 óta a kiskőrösi Luther Márton téren: kilós és nagyszeletes sütemények, egyedi torták, kézműves fagylalt, kávé. Előrendelés telefonon és online."
  },
  brand: { name: "Bim-Bam", tag: "Cukrászda", year: "2009" },
  hero: {
    kicker: "Kiskőrös · Luther Márton tér 5.",
    title: "Ahol a harangszó mellé *süti* jár",
    text: "2009 óta sütünk a Luther téren, a templom szomszédságában. Házias kilós sütemények, nagyszeletes klasszikusok, egyedi torták és kézműves fagylalt – minden nap reggel héttől.",
    btn: "Mit egyek ma?",
    btn2: "Előrendelés",
    stat: "638 Google-vélemény · 4 000 követő",
    shelf: [
      { src: "assets/kepek/karacsonyi-szelet.jpg", alt: "Ünnepi szelet csokoládés alappal" },
      { src: "assets/kepek/gyumolcs-desszertek.jpg", alt: "Gyümölcs formájú realisztikus desszertek" },
      { src: "assets/kepek/vitrin.jpg", alt: "A fekete-arany Bim-Bam vitrin" },
      { src: "assets/kepek/kremes-fagyi.jpg", alt: "Krémes és fagylaltkehely" }
    ]
  },
  bell: {
    kicker: "Mai ajánlat",
    title: "Kongasd meg a *harangot*",
    text: "Nem tudod, mit válassz? Húzd meg a harangot, és megmondjuk, mit kóstolj ma a vitrinből.",
    picks: [
      { n: "Citromos mascarpone", d: "Könnyű, friss, a vendégeink egyik kedvence – mangós limonádéval tökéletes." },
      { n: "Somlói újragondolva", d: "A klasszikus, ahogy mi szeretjük: csokiöntet, dió, és egy kis csavar." },
      { n: "Mascarponés csoki álom", d: "Csokirajongóknak: selymes mascarpone, sötét csokoládé." },
      { n: "Fehércsokis pisztáciás", d: "Elegáns, nem túl édes, ropogós pisztáciával." },
      { n: "Lúdláb", d: "A régi kedvenc, csokimázzal és meggyel." },
      { n: "Francia krémes", d: "Magas, remegős vaníliakrém, tejszínhab, vékony leveles tészta." },
      { n: "Fekete erdő", d: "Meggy, csokipiskóta, tejszín – nem lehet vele hibázni." },
      { n: "Gyümölcsös túrós", d: "Könnyű túrókrém, szezonális gyümölccsel." }
    ]
  },
  menuList: {
    kicker: "Teljes kínálat",
    title: "Kilóra vagy *szeletre*",
    note: "Kilós süteményből fajtánként 0,5–1 kg a minimum. Vegyes házi süteménynél kívánság íz nincs. Torta, kilós és nagyszeletes rendelést előre veszünk fel.",
    groups: [
      { t: "Kilós sütemények", items: ["Babapiskóta", "Borotai mézes", "Mézes krémes", "Lajcsi szelet", "Karamellás szelet", "Fantasztikus", "Eszterházy szelet", "Raffaello szelet", "Kókuszkocka", "Reszelt túrós", "Kosárka", "Gyümölcsös túró", "Málnás szelet", "Apróka", "Kardinális"] },
      { t: "Nagyszeletes sütemények", items: ["Sima krémes", "Francia krémes", "Citromos mascarpone", "Mascarponés csoki álom", "Csokis karamellás", "Fehércsokis karamellás", "Fekete erdő", "Somlói újragondolva", "Almás mákos", "Lúdláb", "Málnás szelet", "Gyümölcsös túrós", "Fehércsokis pisztáciás", "Piskóta tekercs", "Citromos rolád", "Mignon", "Csoki csúcs", "Kardinális szelet", "Isler, linzer karika"] }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Születésnapra, jubileumra, *csak úgy*",
    text: "Emeletes ünnepi torta, virágos krémtorta vagy realisztikus gyümölcs-desszertek dobozban – mondd el az alkalmat, mi megtervezzük.",
    items: [
      { src: "assets/kepek/50-es-torta.jpg", t: "Emeletes torta 50. születésnapra" },
      { src: "assets/kepek/viragos-torta.jpg", t: "Virágos krémtorta csokoládéval" },
      { src: "assets/kepek/desszertdoboz.jpg", t: "Desszertdoboz ajándékba" },
      { src: "assets/kepek/gyumolcs-desszertek.jpg", t: "Realisztikus gyümölcs-desszertek" }
    ]
  },
  place: {
    kicker: "A cukrászda",
    title: "Kávé a *Luther téren*",
    text: "Tágas, világos terem, sok ülőhely, nyáron terasz a tér fái alatt. Buszra várva, munka után vagy vasárnapi sétán – mindig van egy csendes asztal és egy jó kávé.",
    images: [
      { src: "assets/kepek/bejarat.jpg", alt: "A Bim-Bam bejárata" },
      { src: "assets/kepek/terem.jpg", alt: "A cukrászda terme" },
      { src: "assets/kepek/belter.jpg", alt: "A beltér ünnepi díszben" },
      { src: "assets/kepek/kave-terasz.jpg", alt: "Kávé és szelet a teraszon" },
      { src: "assets/kepek/fagyipult.jpg", alt: "Kézműves fagylalt a pultban" },
      { src: "assets/kepek/luther-templom.jpg", alt: "A szomszédos evangélikus templom" }
    ],
    reviews: [
      { q: "A kiszolgálás nagyon kedves volt és a sütik nagyon finomak. Nagyon igényesen van kialakítva a helyiség.", a: "Google-vélemény" },
      { q: "A citromos mascarponés sütemény és a mangós limonádé nagyon finom. Az árak pedig nagyon barátságosak.", a: "Google-vélemény" },
      { q: "Gyors és kedves kiszolgálás. A sütik finomak és házias jellegűek. Tágas a beltér.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Kérd *előre*, mi félreteszük",
    address: "6200 Kiskőrös, Luther Márton tér 5.",
    phone: "06 78 311 785",
    email: "bimbamcukraszda@gmail.com",
    hours: "H–P 7:00–19:00 · Szo–V 8:00–19:00",
    facebook: "https://www.facebook.com/bimbamcukraszdakiskoros/",
    mapq: "Bim-Bam Cukrászda, Kiskőrös, Luther Márton tér 5"
  },
  footer: { text: "Házias sütemények, torták és fagylalt Kiskőrösön, 2009 óta." }
};
