/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Üzenet a szalagon", href: "#szalag" },
    { label: "Csokrok", href: "#csokrok" },
    { label: "Orchideák", href: "#orchideak" },
    { label: "Cserepes", href: "#cserepes" },
    { label: "Ünnep & kegyelet", href: "#unnep" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Virágvarázs Virágüzlet – Gyomaendrőd, Fő út 194.",
    description: "Virágvarázs Virágüzlet Gyomaendrődön: rózsacsokrok, orchideák, cserepes virágok, adventi asztaldíszek, koszorúk. Rendelés telefonon és üzenetben."
  },
  hero: {
    kicker: "Gyomaendrőd · Fő út 194.",
    title: "Virág*varázs*",
    text: "Rózsa, orchidea, mikulásvirág – és mindig egy kis varázslat a csomagolásban. Gyere be, vagy rendeld meg előre, mi elkészítjük.",
    btn: "Csokrot rendelek",
    btn2: "Írj üzenetet a szalagra",
    tiles: [
      { src: "assets/kepek/rozsak.jpg", t: "Rózsák" },
      { src: "assets/kepek/orch-pottyos.jpg", t: "Orchidea" },
      { src: "assets/kepek/ciklamen.jpg", t: "Ciklámen" },
      { src: "assets/kepek/anturium.jpg", t: "Anthurium" },
      { src: "assets/kepek/orch-sarga.jpg", t: "Sárga orchidea" },
      { src: "assets/kepek/piros-csokor.jpg", t: "Piros csokor" },
      { src: "assets/kepek/begonia.jpg", t: "Begónia" },
      { src: "assets/kepek/mikulasvirag.jpg", t: "Mikulásvirág" }
    ],
    stat: "2,9 E követő · 94% ajánlja a Facebookon"
  },
  ribbon: {
    kicker: "Üzenet a szalagon",
    title: "Mit *írjunk* rá?",
    text: "Írd be az üzenetet, válassz szalagszínt és csokrot – megmutatjuk, hogyan fog kinézni. Kártyára vagy szalagra is tesszük.",
    colors: [
      { n: "Piros", c: "#c8102e", t: "#fff" },
      { n: "Rózsaszín", c: "#f2a7bb", t: "#5a1730" },
      { n: "Fehér", c: "#ffffff", t: "#7a5b2e" },
      { n: "Arany", c: "#d4af37", t: "#3b2a07" },
      { n: "Lila", c: "#7a4b9a", t: "#fff" }
    ],
    bouquets: [
      { n: "Piros rózsák", src: "assets/kepek/piros-csokor2.jpg" },
      { n: "Rózsaszín gerbera", src: "assets/kepek/rozsaszin.jpg" },
      { n: "Liliomos ünnepi", src: "assets/kepek/liliomos.jpg" },
      { n: "Fehér-lila koszorú", src: "assets/kepek/koszoru-lila.jpg" }
    ],
    sample: "Boldog születésnapot, Anya!"
  },
  bouquets: {
    kicker: "Csokrok",
    title: "Rózsától a *liliomig*",
    items: [
      { src: "assets/kepek/piros-csokor.jpg", t: "Piros rózsacsokor" },
      { src: "assets/kepek/feher-piros.jpg", t: "Fehér-piros csokor" },
      { src: "assets/kepek/rozsaszin.jpg", t: "Rózsaszín csokor" },
      { src: "assets/kepek/liliomos.jpg", t: "Liliomos ünnepi csokor" },
      { src: "assets/kepek/rozsak.jpg", t: "Rózsakosár" }
    ]
  },
  orchids: {
    kicker: "Orchideák",
    title: "Válassz *színt*",
    text: "Fehér, sárga, pöttyös, bordó vagy lila – egyszálas és többszálas orchideák, díszcserépben is.",
    items: [
      { src: "assets/kepek/orch-feher.jpg", t: "Fehér" },
      { src: "assets/kepek/orch-sarga.jpg", t: "Sárga" },
      { src: "assets/kepek/orch-pottyos.jpg", t: "Pöttyös" },
      { src: "assets/kepek/orch-bordo.jpg", t: "Bordó" },
      { src: "assets/kepek/orch-pink.jpg", t: "Pink" },
      { src: "assets/kepek/orch-lila.jpg", t: "Lila" }
    ]
  },
  pots: {
    kicker: "Cserepes",
    title: "Ami *sokáig* virágzik",
    items: [
      { src: "assets/kepek/ciklamen2.jpg", t: "Ciklámen" },
      { src: "assets/kepek/guzmania.jpg", t: "Guzmánia" },
      { src: "assets/kepek/boglarka.jpg", t: "Boglárka" },
      { src: "assets/kepek/kalancsoe.jpg", t: "Kalanchoe" },
      { src: "assets/kepek/kaktusz.jpg", t: "Karácsonyi kaktusz" },
      { src: "assets/kepek/orchidea-tal.jpg", t: "Orchideás tál" }
    ]
  },
  holiday: {
    kicker: "Ünnep & kegyelet",
    title: "Asztaldísz, koszorú, *gyertyafény*",
    items: [
      { src: "assets/kepek/asztaldisz.jpg", t: "Adventi asztaldísz" },
      { src: "assets/kepek/gyertyas.jpg", t: "Gyertyás dísz" },
      { src: "assets/kepek/karacsonyi.jpg", t: "Karácsonyi csokor" },
      { src: "assets/kepek/asztaldisz2.jpg", t: "Liliomos asztaldísz" },
      { src: "assets/kepek/koszoru-feher.jpg", t: "Fehér koszorú" },
      { src: "assets/kepek/koszoru-piros.jpg", t: "Fehér-piros koszorú" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Írd meg, *mit* készítsünk",
    address: "5500 Gyomaendrőd, Fő út 194.",
    phone: "(70) 295 9927",
    hours: "Az aktuális nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/viragva/",
    mapq: "Virágvarázs Virágüzlet, Gyomaendrőd, Fő út 194",
    img: "assets/kepek/bolt.jpg"
  },
  footer: { text: "Csokrok, orchideák és cserepes virágok Gyomaendrődön." }
};
