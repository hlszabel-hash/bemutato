/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kínálat", href: "#kinalat" },
    { label: "Torták", href: "#tortak" },
    { label: "Tortatervező", href: "#tervezo" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Rendelés", href: "#rendeles" },
    { label: "Üzlet", href: "#uzlet" }
  ],
  meta: {
    title: "Torta és Karamell by Lengyel József – egyedi torták, esküvői torták Győrben",
    description: "Kézműves cukrászda Győr belvárosában. Egyedi születésnapi és esküvői torták, desszertasztalok, sütemények. Rendelés telefonon, e-mailben vagy az oldalon."
  },
  brand: { name: "Torta és Karamell", tag: "by Lengyel József" },
  hero: {
    kicker: "Kézműves cukrászda · Győr belváros",
    title: "Torták, amikre *évekig* emlékeznek",
    text: "Születésnapra, esküvőre, ünnepre – minden tortát egyedileg, a megrendelő elképzelése szerint készítünk. A pultban pedig mindennap friss sütemények várnak.",
    btn: "Tortát rendelek",
    btn2: "Nézze meg a tortákat",
    img: "assets/hero-eskuvoi-torta.jpg",
    alt: "Négyemeletes fehér esküvői torta arany díszítéssel és cukorvirágokkal",
    img2: "assets/hero-macaron-torta.jpg",
    alt2: "Karamellás torta macaronokkal és habcsókokkal díszítve",
    rating: "4,8",
    ratingText: "több mint 400 Google-értékelés alapján"
  },
  offer: {
    kicker: "Kínálat",
    title: "Minden alkalomra *saját* torta",
    intro: "Az ízeket, a méretet és a díszítést együtt találjuk ki. Hozzon bátran képet, ötletet – a többit ránk bízhatja.",
    items: [
      { title: "Születésnapi torták", text: "Gyerekeknek és felnőtteknek, gyümölcsös, csokoládés vagy krémes változatban, felirattal, figurákkal.", img: "assets/tortak/drip-torta-gyumolccsel.jpg", alt: "Csokoládéöntetes torta friss bogyós gyümölcsökkel és macaronokkal" },
      { title: "Esküvői torták", text: "Emeletes torták cukorvirágokkal, fodrokkal, csipkével – a ruhához és a dekorációhoz igazítva.", img: "assets/tortak/eskuvoi-feher-fodros.jpg", alt: "Fehér emeletes esküvői torta fodros cukordíszítéssel" },
      { title: "Desszertasztal", text: "Esküvőre, céges eseményre, ünnepre: sokféle apró sütemény egy látványos asztalon.", img: "assets/tortak/desszertasztal.jpg", alt: "Ünnepi desszertasztal sok apró süteménnyel és gyertyatartókkal" },
      { title: "Sütemények a pultból", text: "Mousse-ok, minitorták, csokoládés és gyümölcsös sütemények – mindennap frissen.", img: "assets/tortak/sutemenyek-pult.jpg", alt: "Színes sütemények és minitorták a cukrászda vitrinjében" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "A tortákat *Lengyel József* készíti",
    text: "A Torta és Karamell egy kis, személyes cukrászda Győr belvárosában. Minden tortát maga Lengyel József tervez és készít – a cukorvirágoktól a csokoládédíszekig.",
    text2: "Sok család évek óta nálunk rendeli a születésnapi tortát, és szívesen készítünk tortát és desszertasztalt esküvőre is. A minőségi alapanyag és a gondos kézi munka nálunk alapelv.",
    img: "assets/lengyel-jozsef-tortakkal.jpg",
    alt: "Lengyel József cukrász az általa készített emeletes esküvői torták mellett",
    facts: [
      { n: "4,8 ★", t: "Google-értékelés" },
      { n: "91 ezer", t: "követő a Facebookon" },
      { n: "100%", t: "kézzel készül" }
    ]
  },
  gallery: {
    kicker: "Torták",
    title: "Néhány a *tortáink* közül",
    intro: "Esküvői, születésnapi és alkalmi torták, amelyeket az elmúlt években készítettünk. Kattintson egy képre a nagyításhoz.",
    more: "Még több torta a Facebook-oldalunkon →",
    styles: [
      { key: "", label: "Mind" },
      { key: "eskuvoi", label: "Emeletes esküvői" },
      { key: "virag", label: "Cukorvirágos" },
      { key: "csipke", label: "Csipke és fodor" },
      { key: "drip", label: "Csokoládé és gyümölcs" }
    ],
    images: [
      { src: "assets/tortak/eskuvoi-negyemeletes.jpg", alt: "Négyemeletes fehér esküvői torta ezüst szalaggal és fehér cukorvirágokkal", tag: "eskuvoi" },
      { src: "assets/tortak/drip-torta-makronnal.jpg", alt: "Csokoládéöntetes torta bogyós gyümölcsökkel és macaronokkal", tag: "drip" },
      { src: "assets/tortak/rozsaszin-punkosdirozsa.jpg", alt: "Fehér torta rózsaszín cukor pünkösdi rózsákkal kristálytalpas tortaállványon", tag: "virag" },
      { src: "assets/tortak/eskuvoi-lila-rozsak.jpg", alt: "Emeletes esküvői torta lila cukorrózsákból készült virágdísszel", tag: "eskuvoi" },
      { src: "assets/tortak/csokolade-torta-masnival.jpg", alt: "Csokoládétorta fehér masnival és csokoládédíszekkel", tag: "drip" },
      { src: "assets/tortak/eskuvoi-cseresznyevirag.jpg", alt: "Fehér emeletes torta festett cseresznyevirág-ággal", tag: "eskuvoi" },
      { src: "assets/tortak/arany-torta-barackvirag.jpg", alt: "Arany felületű torta barackszínű cukorvirágokkal", tag: "virag" },
      { src: "assets/tortak/gyumolcsos-torta.jpg", alt: "Kétszintes gyümölcsös torta friss bogyókkal, rafiaszalaggal", tag: "drip" },
      { src: "assets/tortak/eskuvoi-csipke-barna-viragok.jpg", alt: "Csipkemintás esküvői torta barna cukorvirágokkal", tag: "csipke" },
      { src: "assets/tortak/zold-viragos-torta.jpg", alt: "Fehér torta zöld cukorlevelekből és virágokból álló díszítéssel", tag: "virag" },
      { src: "assets/tortak/feher-torta-szederrel.jpg", alt: "Fodros fehér krémtorta ezüstös gyöngyökkel és szederrel", tag: "csipke" },
      { src: "assets/tortak/eskuvoi-monogramos.jpg", alt: "Esküvői torta monogrammal, krémszínű csipkével és virágokkal", tag: "eskuvoi" },
      { src: "assets/tortak/fekete-feher-csipke.jpg", alt: "Fehér torta fekete virágmintával és fekete cukorvirágokkal", tag: "csipke" },
      { src: "assets/tortak/eskuvoi-fodros-feher.jpg", alt: "Fehér torta krémszínű cukorfodrokkal közelről", tag: "csipke" },
      { src: "assets/tortak/drip-torta-ketemeletes.jpg", alt: "Kétemeletes csokoládéöntetes torta gyümölcsökkel és macaronokkal", tag: "drip" },
      { src: "assets/tortak/eskuvoi-pasztell-viragok.jpg", alt: "Fehér emeletes torta pasztellszínű cukorvirágokkal", tag: "eskuvoi" },
      { src: "assets/tortak/szurke-cukorviragos.jpg", alt: "Szürke-fehér emeletes torta ezüstös cukorvirágokkal", tag: "virag" },
      { src: "assets/tortak/paradicsommadar-cukorvirag.jpg", alt: "Paradicsommadár-virág cukorból egy fehér tortán", tag: "virag" },
      { src: "assets/tortak/eskuvoi-feher-fodros-arany.jpg", alt: "Fehér esküvői torta fodrokkal és arany felső emelettel", tag: "csipke" },
      { src: "assets/tortak/csokolade-sutemenyek.jpg", alt: "Csokoládés szeletsütemények csokoládédíszekkel", tag: "drip" },
      { src: "assets/tortak/eskuvoi-hullamos-feher.jpg", alt: "Hullámos fodrokból álló fehér torta", tag: "csipke" },
      { src: "assets/tortak/fodros-krem-torta.jpg", alt: "Krémszínű torta nagy cukorfodor-díszítéssel", tag: "csipke" },
      { src: "assets/tortak/eskuvoi-csipkes-rozsas.jpg", alt: "Csipkemintás esküvői torta barackszínű rózsákkal és monogrammal", tag: "eskuvoi" },
      { src: "assets/tortak/pisztacias-desszert.jpg", alt: "Zöld pisztáciás desszertek fehér csokoládédísszel tortaállványon", tag: "drip" },
      { src: "assets/tortak/fekete-feher-eskuvoi.jpg", alt: "Fehér emeletes torta fekete szalaggal és fekete cukorvirágokkal", tag: "eskuvoi" },
      { src: "assets/tortak/zold-cukorvirag.jpg", alt: "Zöld cukorvirág közelről", tag: "virag" }
    ]
  },
  planner: {
    kicker: "Tortatervező",
    title: "Hány *emelet* kell?",
    intro: "Húzza a csúszkát a vendégek számára – megmutatjuk, nagyjából mekkora tortával érdemes számolni. A pontos méretet a megbeszélésen véglegesítjük.",
    note: "Irányszám: egy szelet kb. 1 vendég. Desszertasztal mellé kisebb torta is elég."
  },
  order: {
    kicker: "Rendelés menete",
    title: "Így lesz meg a *tortája*",
    intro: "Telefonon, e-mailben, az alábbi űrlapon vagy személyesen az üzletben is leadhatja a rendelést.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg, mikorra, hány főre és milyen alkalomra kér tortát." },
      { title: "Megbeszéljük", text: "Együtt kiválasztjuk az ízeket, a méretet és a díszítést. Képet, ötletet is hozhat." },
      { title: "Elkészítjük", text: "A tortát kézzel, a megbeszéltek szerint készítjük el a győri műhelyben." },
      { title: "Átveszi", text: "A kész tortát az üzletben veheti át a megbeszélt napon." }
    ],
    tip: "Tipp: egyedi és esküvői tortánál érdemes minél korábban jelentkezni, mert a népszerű napok hamar beteltek."
  },
  visit: {
    kicker: "Üzlet",
    title: "Győr belvárosában *várjuk*",
    text: "Ugorjon be egy süteményre, vagy beszéljük meg személyesen a tortát.",
    address: "9021 Győr, Bajcsy-Zsilinszky út 6.",
    hours: ["Kedd–péntek: 10:00–17:00", "Szombat: 9:00–14:00", "Vasárnap–hétfő: zárva"],
    mapq: "Torta és Karamell by Lengyel József, Győr, Bajcsy-Zsilinszky út 6."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *tortát*",
    text: "Írja meg röviden, milyen tortát szeretne, és hamarosan visszajelzünk. Telefonon nyitvatartási időben érhet el minket.",
    phone: "+36 20 291 1149",
    email: "tortaeskaramell@gmail.com",
    facebook: "https://www.facebook.com/tortaeskaramell"
  },
  footer: { text: "Kézműves cukrászda Győr belvárosában." }
};
