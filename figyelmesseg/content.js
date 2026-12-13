/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Advent", href: "#advent" },
    { label: "Távolról", href: "#tavolrol" },
    { label: "Szolgáltatások", href: "#szolgaltatasok" },
    { label: "Képek", href: "#kepek" }
  ],
  meta: {
    title: "Figyelmesség Virágüzlet – Nagykőrös, Kossuth Lajos út 1.",
    description: "Virágüzlet Nagykőrösön: csokrok, virágdobozok, adventi díszek, ajtókoszorúk és kegyeleti virágdíszek. Távolról is rendelhet."
  },
  brand: { name: "Figyelmesség", tag: "Virágüzlet · Nagykőrös" },
  hero: {
    kicker: "Virágüzlet a Kossuth Lajos úton",
    title: "Egy kis *figyelmesség* – virágból",
    text: "Csokrok, virágdobozok, adventi díszek és koszorúk Nagykőrösön, kézzel kötve, friss virágból. Ha nem tud bejönni, telefonon is intézzük.",
    btn: "Rendelés",
    btn2: "Adventi díszek",
    img: "assets/kepek/ajtokoszoru-angyalka.jpg",
    alt: "Fehér vesszőkoszorú angyalkával és ezüstös fenyőágakkal",
    ring: "Figyelmesség Virágüzlet · Nagykőrös · Kossuth Lajos út 1. · ",
    rating: "4,9 ★ · 49 Google-vélemény"
  },
  hours: [
    { d: "Hétfő", h: "7:00–18:00" },
    { d: "Kedd", h: "7:00–18:00" },
    { d: "Szerda", h: "7:00–16:00" },
    { d: "Csütörtök", h: "7:00–18:00" },
    { d: "Péntek", h: "7:00–18:00" },
    { d: "Szombat", h: "7:00–12:00" },
    { d: "Vasárnap", h: "zárva" }
  ],
  advent: {
    kicker: "Most a boltban",
    title: "Advent a *Kossuth* úton",
    intro: "Asztaldíszek gyertyával, ajtókoszorúk, ünnepi dekorációk – mind itt, a boltban készül. Görgessen oldalra!",
    items: [
      { title: "Bordó gyertyás asztaldísz", tag: "asztalra", img: "assets/kepek/adventi-asztaldisz-bordo-gyertya.jpg", alt: "Fenyő asztaldísz két magas bordó gyertyával és masnival" },
      { title: "Ezüstös ajtókoszorú", tag: "ajtóra", img: "assets/kepek/ajtokoszoru-feher.jpg", alt: "Fehér, bolyhos ajtókoszorú ezüst fenyővel és kis házikóval" },
      { title: "Piros gyertyás dísz", tag: "ajándéknak", img: "assets/kepek/adventi-dekoracio-piros.jpg", alt: "Adventi dísz piros gyertyákkal, bogyókkal és szalaggal" },
      { title: "Mókusos tobozdísz", tag: "ajándéknak", img: "assets/kepek/adventi-dekoracio-mokus.jpg", alt: "Ünnepi dísz csokoládémókussal, tobozokkal" },
      { title: "Fekete gyertyás asztaldísz", tag: "asztalra", img: "assets/kepek/adventi-asztaldisz-fekete-gyertya.jpg", alt: "Hosszú asztaldísz négy fekete gyertyával és zúzmarás fenyővel" },
      { title: "Arany toboz-dísz", tag: "sírra, ünnepre", img: "assets/kepek/adventi-dekoracio-arany.jpg", alt: "Fenyő dísz arany tobozokkal és szárított levelekkel" },
      { title: "Fehér rózsás tobozdísz", tag: "sírra, ünnepre", img: "assets/kepek/adventi-dekoracio-feher.jpg", alt: "Fenyő dísz fehér rózsákkal és tobozokkal" }
    ]
  },
  box: {
    kicker: "Ajándéknak",
    title: "Virágdoboz – *születésnapra*, Valentin-napra",
    text: "Friss rózsák dobozban, elegáns kötéssel, akár számmal vagy felirattal. Vázát sem kér, és napokig szép marad. Február 14-re érdemes pár nappal előbb szólni.",
    quote: "„Gyönyörű virágdoboz, elegáns kötés, friss virágból. Kedves, gyors kiszolgálás.”",
    who: "Google-vélemény",
    img: "assets/kepek/szuletesnapi-rozsadoboz.jpg",
    alt: "Barackszínű és fehér rózsák dobozban, arany 30-as számmal"
  },
  remote: {
    kicker: "Távolról rendelne?",
    title: "Nem tud *eljönni*? Intézzük.",
    intro: "Temetésre, születésnapra, évfordulóra – akkor is küldhet virágot, ha messze él.",
    steps: [
      { t: "Hívjon vagy írjon", x: "Mondja el, mire és mikorra kéri, mennyit szánna rá." },
      { t: "Elkészítjük", x: "Megkötjük a csokrot vagy koszorút, kérésre fotót küldünk róla." },
      { t: "Odaér időben", x: "Átadjuk a címzettnek, vagy kivisszük a szertartásra." }
    ],
    quote: "„Egy gyönyörű sírkoszorút készített az unokabátyám temetésére, amin sajnos nem tudtam jelen lenni… az ő segítségével mégis küldhettem koszorút.”",
    who: "Google-vélemény"
  },
  services: {
    kicker: "Mit vállalunk",
    title: "Virág *minden* alkalomra",
    items: [
      { t: "Csokrok", x: "Alkalmi és szálas virág, rózsa – névnapra, születésnapra, köszönetnek." },
      { t: "Virágdobozok", x: "Rózsák dobozban, számmal, felirattal – ajándéknak." },
      { t: "Adventi és ünnepi díszek", x: "Asztaldíszek, ajtókoszorúk, gyertyás dekorációk." },
      { t: "Kegyeleti virágdíszek", x: "Koszorú, sírcsokor, szalagfelirattal – távolról is rendelhető." }
    ]
  },
  reviews: {
    kicker: "Vásárlóink írták",
    items: [
      { q: "Nagyon szép rózsákat sikerült vennem, kedves és hozzáértő kiszolgálás. Köszönöm szépen!", who: "Google-vélemény" },
      { q: "Gyönyörű virágdoboz, elegáns kötés, friss virágból. Kedves, gyors kiszolgálás. Köszönjük!", who: "Google-vélemény" },
      { q: "Ezúton is szeretném megköszönni Magdolnának az együttműködést és a segítséget.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írja meg, *mit* kér",
    text: "Visszahívjuk, és megbeszéljük a részleteket. Telefonon is szívesen fogadjuk a rendelést.",
    tip: "Koszorúra a szertartás előtti napon délig érdemes szólni."
  },
  gallery: {
    kicker: "Képek",
    title: "A boltból, *mostanában*",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Friss képek a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/ajtokoszoru-angyalka.jpg", alt: "Ajtókoszorú angyalkával" },
      { src: "assets/kepek/adventi-asztaldisz-bordo-gyertya.jpg", alt: "Asztaldísz bordó gyertyákkal" },
      { src: "assets/kepek/szuletesnapi-rozsadoboz.jpg", alt: "Rózsadoboz" },
      { src: "assets/kepek/adventi-dekoracio-feher.jpg", alt: "Fehér rózsás tobozdísz" },
      { src: "assets/kepek/ajtokoszoru-feher.jpg", alt: "Fehér ajtókoszorú" },
      { src: "assets/kepek/adventi-dekoracio-piros.jpg", alt: "Piros gyertyás dísz" },
      { src: "assets/kepek/adventi-asztaldisz-fekete-gyertya.jpg", alt: "Fekete gyertyás asztaldísz" },
      { src: "assets/kepek/adventi-dekoracio-mokus.jpg", alt: "Mókusos dísz" }
    ]
  },
  contact: {
    address: "2750 Nagykőrös, Kossuth Lajos út 1.",
    phone: "06 30 282 2263",
    email: "kurgyisne.magdi@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=100064986009973",
    mapq: "Figyelmesség Virágüzlet, Nagykőrös, Kossuth Lajos út 1"
  },
  footer: { text: "Csokrok, virágdobozok, ünnepi és kegyeleti virágdíszek Nagykőrösön." }
};
