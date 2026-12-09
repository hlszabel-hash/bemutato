/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kínálat", href: "#kinalat" },
    { label: "Tortatervező", href: "#tervezo" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Képek", href: "#kepek" },
    { label: "Cukrászda", href: "#cukraszda" }
  ],
  valentine: {
    title: "Valentin-nap: *február 14.*",
    text: "Szívtorta, desszertdoboz kettőnek – rendelje meg időben, mert az ünnep előtti napokban gyorsan betelünk."
  },
  meta: {
    title: "Trió Cukrászda – torták, sütemények, sós torták Cegléden",
    description: "Cegléd belvárosi cukrászdája az Alkotmány utcában: egyedi és formatorták, esküvői torta, sós torta, aprósütemény-tálak, cupcake. Rendelés telefonon, Messengeren vagy az oldalon."
  },
  brand: { name: "Trió Cukrászda", tag: "Cukrászda és fagyizó · Cegléd" },
  hero: {
    kicker: "Cukrászda és fagyizó · Cegléd, Alkotmány utca",
    title: "Torta minden *ünnepre*",
    text: "Esküvői és születésnapi torták, formatorták, sós torták, aprósütemény-tálak és cupcake – rendelésre, a ceglédi Trió Cukrászdából.",
    btn: "Tortát rendelek",
    btn2: "Nézze meg a tortákat",
    img: "assets/hero-eskuvoi-torta.jpg",
    alt: "Háromszintes fehér esküvői torta rózsaszín szegfűkkel",
    img2: "assets/hero-70-es-torta.jpg",
    alt2: "70-es számtorta macaronokkal és friss gyümölccsel",
    rating: "4,9",
    ratingText: "Google-értékelés · 163 vélemény"
  },
  offer: {
    kicker: "Kínálat",
    title: "Tortától a *sós tortáig*",
    intro: "Az ünnepi rendelést most már az oldalon is leadhatja – nem kell érte személyesen bejönni.",
    items: [
      { title: "Esküvői és ünnepi torták", text: "Emeletes torták esküvőre, keresztelőre, kerek évfordulóra.", img: "assets/hero-eskuvoi-torta.jpg", alt: "Háromszintes esküvői torta virágokkal" },
      { title: "Szám- és formatorták", text: "Számtorta macaronnal, gyümölccsel – vagy bármilyen forma, akár egy bogrács.", img: "assets/tortak/bogracs-formatorta.jpg", alt: "Piros bográcsot formázó torta" },
      { title: "Sós torta", text: "Kaszinótojásos, zöldséges sós torta – születésnapra, céges eseményre.", img: "assets/tortak/sos-torta.jpg", alt: "Sós torta töltött tojással, sonkával és salátával" },
      { title: "Aprósütemény-tálak", text: "Vegyes aprósütemény és cupcake-torony családi és céges ünnepekre.", img: "assets/tortak/sutemenytal.jpg", alt: "Vegyes aprósüteményes tál" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "Cegléd *kedvenc* cukrászdája",
    text: "A Trió Cukrászda Cegléden, az Alkotmány utca 1. alatt várja a vendégeket friss süteményekkel, tortákkal és nyáron fagylalttal. A Google-ben 163 vendég átlagosan 4,9 csillagra értékelt minket.",
    text2: "A torták, sós torták és süteménytálak rendelésre készülnek. Ünnepek előtt érdemes időben szólni – az oldalon ezt bármikor, akár éjjel is megteheti.",
    img: "assets/cukraszda-vitrin.jpg",
    alt: "A Trió Cukrászda süteményes vitrinje",
    facts: [
      { n: "4,9 ★", t: "Google-értékelés" },
      { n: "3 400", t: "követő a Facebookon" },
      { n: "Helyben", t: "készül minden" }
    ]
  },
  gallery: {
    kicker: "Torták",
    title: "Néhány a *tortáink* közül",
    intro: "Torták, sütemények és fagylalt a cukrászdából. Kattintson egy képre a nagyításhoz.",
    more: "Még több torta a Facebook-oldalunkon →",
    images: [
      { src: "assets/hero-70-es-torta.jpg", alt: "70-es számtorta macaronokkal és gyümölccsel" },
      { src: "assets/hero-eskuvoi-torta.jpg", alt: "Háromszintes esküvői torta" },
      { src: "assets/tortak/bogracs-formatorta.jpg", alt: "Bográcsot formázó torta" },
      { src: "assets/tortak/cupcake-torony.jpg", alt: "Cupcake-torony rózsaszín krémmel" },
      { src: "assets/tortak/sos-torta.jpg", alt: "Sós torta töltött tojással" },
      { src: "assets/tortak/sutemenytal.jpg", alt: "Vegyes aprósütemény-tál" },
      { src: "assets/tortak/aprosutemeny.jpg", alt: "Leveles tésztás aprósütemények" },
      { src: "assets/tortak/fagylalt.jpg", alt: "Csokoládés fagylalt a pultban" },
      { src: "assets/cukraszda-vitrin.jpg", alt: "Süteményes vitrin" },
      { src: "assets/tortak/cukraszda-kivulrol.jpg", alt: "A Trió Cukrászda épülete az Alkotmány utcában" }
    ]
  },
  order: {
    kicker: "Rendelés menete",
    title: "Így rendelhet *tőlünk*",
    intro: "Telefonon, Messengeren, az alábbi űrlapon vagy személyesen a cukrászdában adhatja le a rendelést.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg, mikorra, hány főre és mit szeretne: tortát, sós tortát vagy süteménytálat." },
      { title: "Egyeztetünk", text: "Visszajelzünk, és megbeszéljük az ízeket, a méretet és a díszítést." },
      { title: "Elkészítjük", text: "Mindent helyben, frissen készítünk." },
      { title: "Átveszi", text: "A rendelést a cukrászdában veheti át a megbeszélt napon." }
    ],
    tip: "Tipp: karácsony, szilveszter és Valentin-nap előtt érdemes 1–2 héttel korábban rendelni."
  },
  visit: {
    kicker: "Cukrászda",
    title: "Cegléden, az Alkotmány utcában *várjuk*",
    text: "Süteménnyel, tortával, kávéval – nyáron fagylalttal.",
    address: "2700 Cegléd, Alkotmány u. 1.",
    hours: ["Nyitvatartás: a Facebook-oldalunkon", "Torta- és süteményrendelés: telefonon, Messengeren vagy az oldalon"],
    mapq: "Trió Cukrászda, Cegléd, Alkotmány utca 1."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *tőlünk*",
    text: "Írja meg röviden, mit szeretne rendelni, és hamarosan visszajelzünk.",
    phone: "+36 20 533 6614",
    email: "",
    messenger: "https://m.me/triocuki",
    facebook: "https://www.facebook.com/triocuki/"
  },
  footer: { text: "Friss sütemények és torták Cegléden." }
};
