/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kínálat", href: "#kinalat" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Torták", href: "#tortak" },
    { label: "Rendelés menete", href: "#menete" },
    { label: "Műhely", href: "#uzlet" }
  ],
  meta: {
    title: "Torta Kuckó – egyedi torták rendelésre Miskolcon",
    description: "Pici családi tortaműhely Miskolcon: egyedi születésnapi, esküvői és alkalmi torták, csak rendelésre. Rendelés telefonon, e-mailben vagy az oldalon."
  },
  brand: { name: "Torta Kuckó", tag: "Családi tortaműhely · Miskolc" },
  hero: {
    kicker: "Egyedi torták rendelésre · Miskolc",
    title: "Kis műhely, *nagy* gonddal készült torták",
    text: "Születésnapra, esküvőre, évfordulóra – minden tortát a megrendelővel egyeztetve, kézzel készítünk. Nálunk a minőség fontosabb, mint a mennyiség.",
    btn: "Tortát rendelek",
    btn2: "Nézze meg a tortákat",
    img: "assets/hero-eskuvoi-torta.jpg",
    alt: "Háromszintes naked cake esküvői torta friss rózsákkal, mögötte a Torta Kuckó felirat",
    img2: "assets/hero-granatalmas-torta.jpg",
    alt2: "Krémtorta gránátalmával, macaronokkal és bogyós gyümölcsökkel",
    rating: "4,6",
    ratingText: "Google-értékelés · 96% ajánlja a Facebookon"
  },
  offer: {
    kicker: "Kínálat",
    title: "Torta minden *ünnepre*",
    intro: "Csak rendelésre dolgozunk, így minden torta frissen, az Ön elképzelése szerint készül. Hozzon bátran képet vagy ötletet.",
    items: [
      { title: "Gyerektorták", text: "Szivárvány, unikornis, mesefigurák – névvel, életkorral, kedvenc színekkel.", img: "assets/tortak/szivarvanyos-unikornis-torta.jpg", alt: "Kétszintes szivárványos unikornisos gyerektorta 4-es számmal" },
      { title: "Esküvői torták", text: "Emeletes torták cukorrózsákkal, fodrokkal vagy friss virággal.", img: "assets/tortak/eskuvoi-fodros-rozsas.jpg", alt: "Emeletes fehér esküvői torta fodrokkal és rózsaszín cukorrózsákkal" },
      { title: "Születésnapi torták", text: "Kerek évfordulókra, felnőtteknek – elegáns díszítéssel, felirattal.", img: "assets/tortak/60-szuletesnapi-torta.jpg", alt: "Rózsaszín 60. születésnapi torta rózsákkal" },
      { title: "Évfordulós torták", text: "Házassági évfordulóra, ballagásra, keresztelőre – egyeztetett ízekkel.", img: "assets/tortak/evforduloi-torta-gyurukkel.jpg", alt: "Krémtorta rózsákkal és arany jegygyűrűkkel" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "A mi kis *kuckónk*",
    text: "A Torta Kuckó egy pici, családi tortaműhely Miskolcon. Egy házaspár készíti a tortákat – sokan évek óta, az egész család ünnepeire tőlünk rendelnek.",
    text2: "Csak rendelésre dolgozunk, mert a minőség fontosabb, mint a mennyiség. Emiatt a népszerű időszakokban hosszabb lehet az előrendelési idő – érdemes időben jelentkezni.",
    img: "assets/rozsakaszkad-torta-allo.jpg",
    alt: "Emeletes torta kézzel készült rózsakaszkáddal",
    facts: [
      { n: "4,6 ★", t: "Google-értékelés" },
      { n: "9 500", t: "követő a Facebookon" },
      { n: "Csak", t: "rendelésre, frissen" }
    ]
  },
  gallery: {
    kicker: "Torták",
    title: "Néhány a *tortáink* közül",
    intro: "Esküvői, születésnapi és gyerektorták a műhelyből. Kattintson egy képre a nagyításhoz.",
    more: "Még több torta a Facebook-oldalunkon →",
    images: [
      { src: "assets/tortak/nyuszis-gyerektorta.jpg", alt: "Rózsaszín nyuszis gyerektorta szívecskékkel" },
      { src: "assets/tortak/barackrozsas-eskuvoi-torta.jpg", alt: "Emeletes esküvői torta barackszínű rózsákkal" },
      { src: "assets/tortak/lila-fodros-torta.jpg", alt: "Lila-fehér fodros torta felülről, nagy cukorvirággal" },
      { src: "assets/tortak/mr-mrs-eskuvoi-torta.jpg", alt: "Fehér esküvői torta rózsákkal és Mr & Mrs tortadísszel" },
      { src: "assets/tortak/lila-rozsas-torta.jpg", alt: "Fehér torta lila cukorrózsákkal és csipkemintával" },
      { src: "assets/tortak/arany-szalagos-torta.jpg", alt: "Steppelt fehér torta arany szalaggal és krémszínű rózsával" },
      { src: "assets/tortak/pink-rozsas-torta.jpg", alt: "Fehér torta pink cukorrózsákkal és apró virágokkal" }
    ]
  },
  order: {
    kicker: "Rendelés menete",
    title: "Így lesz meg a *tortája*",
    intro: "Telefonon, e-mailben, Messengeren vagy az alábbi űrlapon is leadhatja a rendelést.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg, mikorra, hány főre és milyen alkalomra kér tortát." },
      { title: "Egyeztetünk", text: "Megbeszéljük az ízeket, a méretet és a díszítést." },
      { title: "Elkészítjük", text: "A tortát frissen, kézzel készítjük el a műhelyben." },
      { title: "Átveszi", text: "A kész tortát a műhelyben veheti át a megbeszélt napon." }
    ],
    tip: "Fontos: a rendeléseket kérjük, legalább 4–6 héttel korábban adják le, hogy biztosan vállalni tudjuk."
  },
  visit: {
    kicker: "Műhely",
    title: "Miskolcon, az Árpád úton *várjuk*",
    text: "A tortákat személyesen is megbeszélhetjük – telefonon érdemes előre jelezni.",
    address: "3534 Miskolc, Árpád út 67.",
    hours: ["Kedd–péntek: 10:00–17:00", "Szombat: 9:00–16:00", "Vasárnap: 9:00–12:00", "Hétfő: zárva"],
    mapq: "Torta Kuckó, Miskolc, Árpád út 67."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *tortát*",
    text: "Írja meg röviden, milyen tortát szeretne, és hamarosan visszajelzünk.",
    phone: "+36 20 413 9759",
    email: "mildiko0730@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=100057526207542"
  },
  footer: { text: "Családi tortaműhely Miskolcon." }
};
