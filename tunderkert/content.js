/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kínálat", href: "#kinalat" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Torták", href: "#tortak" },
    { label: "Rendelés menete", href: "#menete" },
    { label: "Cukrászda", href: "#uzlet" }
  ],
  meta: {
    title: "Tündérkert – kézműves torta- és süteményműhely Szegeden",
    description: "Figurás és egyedi torták, esküvői torták, sütemények és kávé a szegedi Nagykörúton. Rendelés telefonon, e-mailben vagy az oldalon."
  },
  brand: { name: "Tündérkert", tag: "Kézműves torta- és süteményműhely" },
  hero: {
    kicker: "Kézműves cukrászda · Szeged, Nagykörút",
    title: "Ahol a torta nemcsak *szép*, hanem finom is",
    text: "Figurás születésnapi torták, esküvői torták és mindennap friss sütemények – kézzel, szeretettel, Szeged szívében.",
    btn: "Tortát rendelek",
    btn2: "Nézze meg a tortákat",
    img: "assets/hero-kisvakond-torta.jpg",
    alt: "Kisvakondos születésnapi torta gombával, fűvel és virágokkal, kézzel formázott figurákkal",
    img2: "assets/hero-rokas-torta.jpg",
    alt2: "Őszi torta festett rókával és juharlevelekkel",
    rating: "4,6",
    ratingText: "több mint 250 Google-értékelés alapján"
  },
  offer: {
    kicker: "Kínálat",
    title: "Tortát *mesébe* illően",
    intro: "Kedvenc mesehős, háziállat, hobbi – szinte bármit megformázunk cukorból. Hozzon képet vagy ötletet, és együtt kitaláljuk.",
    items: [
      { title: "Figurás torták", text: "Kézzel formázott figurák: állatok, mesehősök, járművek – akár a saját kutyája is.", img: "assets/tortak/kutya-szobor-torta.jpg", alt: "Fekvő kutyát formázó szobortorta" },
      { title: "Születésnapi torták", text: "Gyerekeknek és felnőtteknek, felirattal, számmal, kedvenc színekkel.", img: "assets/tortak/szuletesnapi-labubu-torta.jpg", alt: "Emeletes, színes születésnapi torta figurákkal és nyalókákkal" },
      { title: "Esküvői torták", text: "Emeletes esküvői torták és desszertasztal a nagy napra, a dekorációhoz igazítva.", img: "assets/tortak/eskuvoi-desszertasztal.jpg", alt: "Esküvői desszertasztal emeletes fehér tortákkal és süteményekkel" },
      { title: "Sütemények és kávé", text: "A pultban mindennap friss sütemények, minitorták, mellé kávé – helyben vagy elvitelre.", img: "assets/tortak/sutemenyes-vitrin.jpg", alt: "Színes sütemények és minitorták a cukrászda vitrinjében" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "Cukorszobrászat a *Nagykörúton*",
    text: "A Tündérkert kézműves torta- és süteményműhely a szegedi Tisza Lajos körúton várja a vendégeket. A figurás tortákat Romicsné Domokos Mónika cukorszobrász és csapata készíti – minden figurát kézzel formáznak.",
    text2: "A rózsafalas cukrászdában helyben is leülhet egy süteményre és egy kávéra, a tortákat pedig előre megbeszélve, egyedileg készítjük el.",
    img: "assets/cukraszda-rozsafal.jpg",
    alt: "A Tündérkert cukrászda belső tere rózsafallal, bordó székekkel",
    facts: [
      { n: "4,6 ★", t: "Google-értékelés" },
      { n: "98%", t: "ajánlja a Facebookon" },
      { n: "Kézzel", t: "formázott figurák" }
    ]
  },
  gallery: {
    kicker: "Torták",
    title: "Néhány a *tortáink* közül",
    intro: "Figurás, születésnapi és esküvői torták, sütemények a műhelyből. Kattintson egy képre a nagyításhoz.",
    more: "Még több torta a Facebook-oldalunkon →",
    images: [
      { src: "assets/tortak/kutya-takaroban-torta.jpg", alt: "Torta takaróba bújt francia bulldoggal" },
      { src: "assets/tortak/garfield-torta.jpg", alt: "Garfieldos torta pizzával" },
      { src: "assets/tortak/30-szuletesnapi-torta.jpg", alt: "Kék 30. születésnapi torta arany díszekkel" },
      { src: "assets/tortak/eskuvoi-tortak.jpg", alt: "Esküvői torták virágokkal és zöld levelekkel" },
      { src: "assets/tortak/malacos-sutemenyek.jpg", alt: "Malacot formázó rózsaszín sütemények" },
      { src: "assets/tortak/vonatos-torta.jpg", alt: "Vonatos születésnapi torta" },
      { src: "assets/tortak/szives-minitortak.jpg", alt: "Piros szíves minitorták" },
      { src: "assets/tortak/macis-torta-lufival.jpg", alt: "Torta mackófigurával, lufival és habcsókokkal" },
      { src: "assets/tortak/tok-figurak.jpg", alt: "Mosolygó tök figurák marcipánból" },
      { src: "assets/tortak/potyos-turo-rudi-torta.jpg", alt: "Pöttyös Túró Rudi formájú torta" },
      { src: "assets/tortak/eskuvoi-torta-este.jpg", alt: "Emeletes esküvői torta az esküvői teremben" },
      { src: "assets/tortak/macis-szuletesnapi-torta.jpg", alt: "Kék születésnapi torta mackóval" },
      { src: "assets/tortak/unikornisos-desszertasztal.jpg", alt: "Unikornisos születésnapi desszertasztal tortával és cupcake-ekkel" },
      { src: "assets/tortak/rokas-oszi-torta.jpg", alt: "Őszi torta festett rókával és juharlevelekkel" },
      { src: "assets/tortak/malacos-desszertek.jpg", alt: "Sok kis malacos desszert közelről" },
      { src: "assets/tortak/sutemeny-tepsiben.jpg", alt: "Sütemény formájú torta piros tepsiben" },
      { src: "assets/tortak/bejgli-es-kalacs.jpg", alt: "Diós és mákos bejgli, kalács" },
      { src: "assets/tortak/aprosutemeny-dobozban.jpg", alt: "Aprósütemények díszdobozban" },
      { src: "assets/tortak/fagylalt-pult.jpg", alt: "Fagylaltos pult sokféle ízzel" },
      { src: "assets/tortak/kave-es-sutemeny.jpg", alt: "Kávé és sajttorta a cukrászda teraszán" }
    ]
  },
  order: {
    kicker: "Rendelés menete",
    title: "Így lesz meg a *tortája*",
    intro: "Telefonon, e-mailben, Messengeren, az alábbi űrlapon vagy személyesen a cukrászdában is leadhatja a rendelést.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg, mikorra, hány főre és milyen alkalomra kér tortát." },
      { title: "Megbeszéljük", text: "Kiválasztjuk az ízeket, a méretet és a figurákat. Képet, ötletet is hozhat." },
      { title: "Elkészítjük", text: "A figurákat kézzel formázzuk, a tortát frissen készítjük el." },
      { title: "Átveszi", text: "A kész tortát a cukrászdában veheti át a megbeszélt napon." }
    ],
    tip: "Tipp: figurás és esküvői tortánál érdemes minél korábban jelentkezni, mert a kézi munka időigényes."
  },
  visit: {
    kicker: "Cukrászda",
    title: "A Nagykörúton *várjuk*",
    text: "Ugorjon be egy süteményre és egy kávéra, vagy beszéljük meg személyesen a tortát.",
    address: "6722 Szeged, Tisza Lajos krt. 53.",
    hours: ["Hétfő–péntek: 9:00–19:00", "Szombat: 8:00–19:00", "Vasárnap: zárva"],
    mapq: "Tündérkert Torta és Sütemény Műhely, Szeged, Tisza Lajos krt. 53."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *tortát*",
    text: "Írja meg röviden, milyen tortát szeretne, és hamarosan visszajelzünk.",
    phone: "+36 30 838 1034",
    email: "tunderkert.torta@gmail.com",
    facebook: "https://www.facebook.com/tunderszeged"
  },
  footer: { text: "Kézműves torta- és süteményműhely Szegeden." }
};
