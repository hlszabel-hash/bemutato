/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Torták", href: "#tortak" },
    { label: "Tálca-tervező", href: "#talca" },
    { label: "Cukrászda", href: "#cukraszda" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Lila Akác Cukrászda – torták, sütemények, Mosonmagyaróvár",
    description: "Alkalmi és formatorták, szeletes sütemények és pohárdesszertek a Kápolna téren, Mosonmagyaróváron. Tortarendelés és süteménytálca online."
  },
  brand: { name: "Lila Akác", tag: "Cukrászda · Mosonmagyaróvár" },
  hero: {
    stamp: "Kápolna tér 13.",
    title: "Üdvözlet a *Kápolna térről*",
    text: "Kis cukrászda nagy szívvel: friss szeletek, pohárdesszertek, születésnapi és alkalmi torták – a matyó mintástól a gyümölcsösig. Üljön be egy kávéra, vagy rendeljen haza.",
    btn: "Tortát rendelek",
    btn2: "Tálcát tervezek",
    image: { src: "assets/kepek/homlokzat.jpg", alt: "A Lila Akác Cukrászda homlokzata a Kápolna téren" },
    stat: "4,6 ★ · 184 Google-vélemény"
  },
  cakes: {
    kicker: "Torták",
    title: "Ami az *ünnepre* kerül",
    text: "Születésnapra, évfordulóra, keresztelőre – mondja el, mit szeretne, és megtervezzük.",
    items: [
      { src: "assets/kepek/matyo-torta.jpg", t: "Matyó mintás ünnepi torta", d: "Kézzel díszített, népi motívumokkal" },
      { src: "assets/kepek/szamtorta.jpg", t: "Számtorta", d: "Makronnal, virággal, bogyós gyümölccsel" },
      { src: "assets/kepek/eper-szives-torta.jpg", t: "Epres, szíves torta", d: "Évfordulóra, Valentin-napra" },
      { src: "assets/kepek/pohardesszert.jpg", t: "Gyümölcsös pohárdesszert", d: "Friss eperrel, a vitrinből" }
    ]
  },
  tray: {
    kicker: "Tálca-tervező",
    title: "Hány *süti* kell?",
    text: "Születésnap, munkahelyi köszöntő, családi ebéd? Adja meg, hányan lesznek, és mi kiszámoljuk, mekkora tálca kell.",
    kinds: ["Vegyes szeletes", "Krémes és zserbó", "Gyümölcsös", "Csokis válogatás"],
    per: [
      { n: "Csak egy falat", v: 1 },
      { n: "Desszertnek", v: 2 },
      { n: "Uzsonnára", v: 3 }
    ]
  },
  shop: {
    kicker: "A cukrászda",
    title: "Lila falak, *kedves* kiszolgálás",
    text: "A Kápolna téri házban, a régi ablakok mögött lila falú, tiszta kis terem vár – vendégeink szerint nagyon kedves kiszolgálással.",
    images: [
      { src: "assets/kepek/belso-ter.jpg", alt: "A cukrászda lila falú terme" },
      { src: "assets/kepek/vitrin.jpg", alt: "Süteményes vitrin" },
      { src: "assets/kepek/kave-szelet.jpg", alt: "Kávé és szelet az asztalon" },
      { src: "assets/kepek/bejarat.jpg", alt: "A bejárat a Kápolna téren" }
    ]
  },
  reviews: {
    items: [
      { q: "Isteni finomak a sütemények. Ízléses és rendkívül tiszta a környezet, és NAGYON kedves a kiszolgáló lány.", who: "Google-vélemény" },
      { q: "Nagyon finom sütiket ettünk, kedves kiszolgálás, kellemes, szép hely.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írjon nekünk *bátran*",
    text: "Torta, süteménytálca vagy pohárdesszert – írja meg, mire és mikorra kell, és visszajelzünk.",
    tip: "Tortát legalább 3 nappal előre kérjük rendelni."
  },
  contact: {
    address: "9200 Mosonmagyaróvár, Kápolna tér 13.",
    phone: "06 96 259 274",
    email: "lilaakaccukraszda@gmail.com",
    hours: "Zárás 17:00-kor (pontos nyitvatartás a Google-adatlapon)",
    facebook: "",
    mapq: "Lila Akác Cukrászda, Mosonmagyaróvár, Kápolna tér 13"
  },
  footer: { text: "Cukrászda a Kápolna téren, Mosonmagyaróváron." }
};
