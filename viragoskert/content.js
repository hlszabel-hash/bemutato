/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Csokrok", href: "#csokrok" },
    { label: "Kártya", href: "#kartya" },
    { label: "Kegyelet", href: "#kegyelet" },
    { label: "Kertészet", href: "#kerteszet" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Virágoskert Virágbolt – egyedi virágkötészet, Mosonmagyaróvár",
    description: "Csokrok, rózsakosarak, koszorúk és kertészet Mosonmagyaróváron, a Városkapu téren. Virágküldés kiszállítással, Valentin-napi előrendelés."
  },
  brand: { name: "Virágoskert", tag: "Virágbolt · Mosonmagyaróvár" },
  hero: {
    kicker: "Egyedi virágkötészet – Városkapu tér 7.",
    title: "Mondja el *virággal*",
    text: "Csokor, rózsakosár, koszorú – kézzel kötve, az alkalomra szabva. Ha messze lakik, csak írjon: mi kiszállítjuk, és a kártyára is ráírjuk, amit üzen.",
    btn: "Csokrot rendelek",
    btn2: "Kártyát írok",
    img: { src: "assets/kepek/szaz-voros-rozsa.jpg", alt: "Hatalmas csokor vörös rózsából" },
    img2: { src: "assets/kepek/feher-rozsacsokor.jpg", alt: "Fehér rózsa- és liziantusz-csokor" },
    stat: "4,9 ★ · 142 Google-vélemény"
  },
  valentine: {
    text: "Február 14-re már most lehet előrendelni – akkor a legnagyobb a forgalom.",
    btn: "Valentin-napi előrendelés"
  },
  bouquets: {
    kicker: "Csokrok és kosarak",
    title: "Minden alkalomra *más* virág",
    items: [
      { src: "assets/kepek/szaz-voros-rozsa.jpg", t: "Száz szál vörös rózsa", o: "Szerelem, lánykérés" },
      { src: "assets/kepek/rozsakosar.jpg", t: "Rózsakosár évfordulóra", o: "Születésnap, évforduló" },
      { src: "assets/kepek/napraforgos-csokor.jpg", t: "Napraforgós nyári csokor", o: "Köszönet, ballagás" },
      { src: "assets/kepek/feher-rozsacsokor.jpg", t: "Fehér rózsa, liziantusz", o: "Esküvő, keresztelő" },
      { src: "assets/kepek/szivecske-tal.jpg", t: "Virágtál szívvel", o: "Anyák napja, szülinap" },
      { src: "assets/kepek/uveg-dekor.jpg", t: "Üvegbe komponált dekor", o: "Ajándék, otthon" }
    ]
  },
  card: {
    kicker: "Kártya a csokorhoz",
    title: "Írja meg, mit üzen – *mi kézzel* tesszük mellé",
    text: "Válasszon csokrot, írja be az üzenetet, és nézze meg, hogyan fog kinézni a kártyán. A „Ezt küldöm” gomb mindent átvisz a rendelésbe.",
    placeholder: "Boldog Valentin-napot, Kincsem! ❤",
    sign: "– szeretettel"
  },
  advent: {
    kicker: "Advent és karácsony",
    title: "Koszorú, ajtódísz, *ünnepi* asztal",
    images: [
      { src: "assets/kepek/adventi-bejarati-dekor.jpg", alt: "Ünnepi bejárati dekoráció fenyővel és piros masnival" },
      { src: "assets/kepek/vesszo-koszoru.jpg", alt: "Vesszőkoszorú kockás masnival és ezüst díszekkel" }
    ]
  },
  memorial: {
    kicker: "Kegyelet",
    title: "Koszorú és sírcsokor, *méltó* búcsúhoz",
    text: "Elkészítjük a koszorút szalaggal és felirattal, és ha kéri, a temetésre is kiszállítjuk. Telefonon vagy e-mailben is rendelhet.",
    images: [
      { src: "assets/kepek/feher-liliomos.jpg", alt: "Fehér liliomos koszorú" },
      { src: "assets/kepek/voros-feher-koszoru.jpg", alt: "Vörös és fehér rózsás koszorú szalaggal" },
      { src: "assets/kepek/feher-rozsas-koszoru.jpg", alt: "Fehér rózsás-krizantémos koszorú szalaggal" },
      { src: "assets/kepek/tavaszi-koszoru.jpg", alt: "Színes, tavaszi virágos koszorú" }
    ]
  },
  garden: {
    kicker: "Kertészet",
    title: "Palánták, cserepes virág, *udvar*",
    text: "A bolt mögötti udvaron szezonális palántákat, balkon- és cserepes virágokat is talál. Tavasszal érdemes korán jönni.",
    images: [
      { src: "assets/kepek/virag-valaszek.jpg", alt: "Színes vágott virágok vödrökben" },
      { src: "assets/kepek/kerteszet-palantak.jpg", alt: "Palánták állványokon az udvarban" },
      { src: "assets/kepek/bejarat.jpg", alt: "A Virágoskert bejárata a Városkapu téren" }
    ]
  },
  reviews: {
    items: [
      { q: "Távol dolgozó kedvesemet szerettem volna Valentin-napon virággal meglepni a munkahelyén. Sikerült! Egy telefonhívás, néhány e-mail a részletekkel, egy átutalás – és a kért időben ott volt.", who: "Mihály, Google" },
      { q: "Nagyon kedvesek, segítőkészek és pontosak. Már a második alkalommal készítettek nekem koszorút, csokrot, és szerintem a legtökéletesebb lett.", who: "Zoltán, Google" },
      { q: "E-mailben kerestem meg őket, hogy a városban csokrot küldjek valakinek. Gyors választ kaptam, és hamarosan ki is szállították.", who: "Gabi, Google" }
    ]
  },
  order: {
    kicker: "Rendelés és kiszállítás",
    title: "Hova, mikorra, *kinek*?",
    text: "Írja meg az alkalmat, a keretösszeget és a címet – visszajelzünk, és egyeztetjük a fizetést (átutalással is lehet).",
    tip: "Valentin-napra és anyák napjára érdemes egy héttel előbb rendelni."
  },
  contact: {
    address: "9200 Mosonmagyaróvár, Városkapu tér 7.",
    phone: "06 96 217 537",
    email: "viragoskert.viragbolt@gmail.com",
    hours: "Nyitás reggel 8-kor",
    facebook: "https://www.facebook.com/Viragoskert.Movar/",
    mapq: "Virágoskert Virágbolt, Mosonmagyaróvár, Városkapu tér 7"
  },
  footer: { text: "Egyedi virágkötészet és kertészet Mosonmagyaróváron." }
};
