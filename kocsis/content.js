/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Évszakok", href: "#evszakok" },
    { label: "Csokrok", href: "#csokrok" },
    { label: "Kegyeleti", href: "#kegyeleti" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Kocsis Virág és Ajándéküzlet – virág, koszorú, palánta, Makó",
    description: "Csokrok, adventi díszek, kegyeleti koszorúk, árvácska és cserepes növények Makón, a Kálvária utcában. Rendelés és kiszállítás."
  },
  brand: { name: "Kocsis", tag: "Virág és Ajándék · Makó" },
  hero: {
    kicker: "Makó, Kálvária u. 44.",
    title: "Minden évszakban *virágzunk*",
    text: "Csokor ünnepre és hétköznapra, adventi koszorú, mikulásvirág, kegyeleti dísz, tavasszal árvácska és palánta – egy helyen, kedves kiszolgálással.",
    btn: "Mi van most?",
    btn2: "Csokrot rendelek",
    images: [
      { src: "assets/kepek/adventi-koszoruk.jpg", alt: "Adventi koszorúk és asztaldíszek a boltban" },
      { src: "assets/kepek/csokor-szines.jpg", alt: "Színes csokor gerberával és rózsával" },
      { src: "assets/kepek/arvacska.jpg", alt: "Árvácskák tálcákon" },
      { src: "assets/kepek/koszorufal.jpg", alt: "Koszorúfal a bolt előtt" }
    ],
    stat: "4,8 ★ · 168 Google-vélemény"
  },
  seasons: {
    kicker: "Évszak-naptár",
    title: "Mi *virágzik* most nálunk?",
    text: "Az oldal magától a mostani évszakot mutatja – de bármelyikbe belenézhet.",
    items: [
      { name: "Tél", months: "december – február", text: "Adventi koszorúk és gyertyás asztaldíszek, mikulásvirág minden színben, karácsonyi sírdíszek és ajándékok.", images: [
        { src: "assets/kepek/adventi-gyertyak.jpg", alt: "Gyertyás adventi díszek" },
        { src: "assets/kepek/mikulasvirag.jpg", alt: "Mikulásvirágok" },
        { src: "assets/kepek/adventi-asztal.jpg", alt: "Karácsonyi asztaldíszek" },
        { src: "assets/kepek/karacsonyi-sirdisz.jpg", alt: "Karácsonyi sírdíszek a polcon" }
      ] },
      { name: "Tavasz", months: "március – május", text: "Árvácska, nárcisz, balkon- és ágyásvirág palánták, húsvéti díszek – tálcaszám is.", images: [
        { src: "assets/kepek/arvacska-2.jpg", alt: "Sárga és fehér árvácskák" },
        { src: "assets/kepek/virag-tablak.jpg", alt: "Virágtálcák sorban" },
        { src: "assets/kepek/arvacska-tablak.jpg", alt: "Árvácska tálcákon" },
        { src: "assets/kepek/uveghaz.jpg", alt: "Palánták az üvegházban" }
      ] },
      { name: "Nyár", months: "június – augusztus", text: "Esküvői és ballagási csokrok, cserepes és dísznövények, pálmák a teraszra.", images: [
        { src: "assets/kepek/rozsacsokor.jpg", alt: "Vörös rózsacsokor rózsaszín masnival" },
        { src: "assets/kepek/palmak.jpg", alt: "Pálmák cserépben" },
        { src: "assets/kepek/orchidea.jpg", alt: "Sárga orchidea" },
        { src: "assets/kepek/ficus.jpg", alt: "Ficus ginseng cserépben" }
      ] },
      { name: "Ősz", months: "szeptember – november", text: "Mindenszentekre koszorúk, tűzött díszek, krizantém – nagy választékban, előrendelésre is.", images: [
        { src: "assets/kepek/koszorufal.jpg", alt: "Koszorúk a falon" },
        { src: "assets/kepek/krizantem.jpg", alt: "Krizantémok" },
        { src: "assets/kepek/terra-koszoru.jpg", alt: "Termésekből készült koszorú" },
        { src: "assets/kepek/krizantem-bokrok.jpg", alt: "Krizantém bokrok" }
      ] }
    ]
  },
  bouquets: {
    kicker: "Csokrok és ajándék",
    title: "Ünnepre, *hétköznapra*",
    text: "Születésnapra, névnapra, menyasszonyi csokornak – megkötjük, amit elképzelt. Makón házhoz is visszük.",
    items: [
      { src: "assets/kepek/csokor-szines.jpg", t: "Napsárga csokor gerberával" },
      { src: "assets/kepek/rozsacsokor.jpg", t: "Vörös rózsák masnival" },
      { src: "assets/kepek/orchidea.jpg", t: "Orchidea ajándékba" },
      { src: "assets/kepek/bolt-belso.jpg", t: "Cserepes növények a boltban" }
    ]
  },
  memorial: {
    kicker: "Kegyeleti díszek",
    title: "Méltó *búcsú*",
    text: "Koszorúk, sírcsokrok és tűzött díszek temetésre és megemlékezésre. Telefonon is felvesszük a rendelést, és időre elkészítjük.",
    images: [
      { src: "assets/kepek/feher-kegyeleti.jpg", alt: "Fehér kegyeleti díszek" },
      { src: "assets/kepek/tobozos-koszoru.jpg", alt: "Tobozos, téli koszorúk" },
      { src: "assets/kepek/terra-koszoru.jpg", alt: "Termés-koszorú" }
    ]
  },
  reviews: {
    items: [
      { q: "Náluk csináltattam a menyasszonyi csokromat, és valami elképesztően gyönyörű csokrot kaptam! Az üzletben nagyon aranyos eladók dolgoznak, és az üzlet is csodás!", who: "Google-vélemény" },
      { q: "Nagyon kedvesek! Szép árukészlet. Mindig pontosak.", who: "Google-vélemény" },
      { q: "Kedves, figyelmes kiszolgálás.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írja meg, *megkötjük*",
    text: "Csokor, koszorú, kegyeleti dísz vagy nagyobb tétel palánta – írja meg, mire és mikorra kell, és visszahívjuk.",
    tip: "Makón házhozszállítást is vállalunk."
  },
  contact: {
    address: "6900 Makó, Kálvária u. 44.",
    phone: "06 62 212 151",
    email: "",
    hours: "H–P 7:30–17:00 · Szo 7:30–13:00 · V 7:30–12:00",
    facebook: "https://www.facebook.com/KocsisViraguzletMako",
    mapq: "Kocsis Virágüzlet, Makó, Kálvária u. 44"
  },
  footer: { text: "Virág, koszorú és ajándék Makón." }
};
