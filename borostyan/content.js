/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Ünnepi díszek", href: "#diszek" },
    { label: "Utalvány", href: "#utalvany" },
    { label: "Az üzlet", href: "#uzlet" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Borostyán Virág-Ajándék – Remzső Anikó virágkötő, Szentes",
    description: "Csokrok, koszorúk, asztaldíszek, esküvői és rendezvénydekoráció, ajándékok és ajándékutalvány Szentesen, a Rákóczi Ferenc utcában. Este 7-ig nyitva."
  },
  brand: { name: "Borostyán", tag: "Virág-Ajándék · Szentes" },
  hero: {
    kicker: "Remzső Anikó virágkötő · Szentes, Rákóczi F. u. 54/A",
    title: "Elegancia, egy csipet *bohémsággal*",
    text: "Szeretem a pompás színekkel, formákkal és illatokkal való játékot – ezért örömmel készítek egyedi elképzelésekre alapuló csokrokat, koszorúkat és díszeket. Gyere be, Szentes egyik legnagyobb választéka vár.",
    btn: "Egyedit kérek",
    btn2: "Ajándékutalvány",
    img: { src: "assets/kepek/bolt-haz.jpg", alt: "A Borostyán Virág-Ajándék üzlet háza a Rákóczi utcában" },
    side: { src: "assets/kepek/manosapka-par.jpg", alt: "Két manósapkás fenyődísz szemes kaspóban" },
    stat: "4,7 ★ · 106 Google-vélemény"
  },
  open: { until: 19, text: "Este 7-ig nyitva – munka után is beérsz." },
  decor: {
    kicker: "Ünnepi díszek",
    title: "Manósapka, üvegbura, *gyertyás* asztal",
    text: "Minden darab kézzel készül, és mindegyikből csak egy van. Ha valamelyik tetszik, de más színben kérnéd, szólj!",
    items: [
      { src: "assets/kepek/manosapka-piros.jpg", t: "Manósapka, piros-fehér" },
      { src: "assets/kepek/manosapka-rozsaszin.jpg", t: "Manósapka, púderrózsaszín" },
      { src: "assets/kepek/manosapka-arany.jpg", t: "Manópár, arany-barna" },
      { src: "assets/kepek/manos-asztaldisz.jpg", t: "Asztaldísz manóval, fényekkel" },
      { src: "assets/kepek/uvegburas-dekor.jpg", t: "Üvegburás mini falu" },
      { src: "assets/kepek/gomb-szokokut.jpg", t: "Gömb-szökőkút gyertyával" },
      { src: "assets/kepek/puder-gyertyas.jpg", t: "Púder gyertyás tüllel" },
      { src: "assets/kepek/rez-gyertyas.jpg", t: "Réz gyertyás asztaldísz" },
      { src: "assets/kepek/fenyokoszoru-hazikoval.jpg", t: "Ajtókoszorú házikóval" },
      { src: "assets/kepek/piros-koszoru.jpg", t: "Piros bogyós ajtókoszorú" },
      { src: "assets/kepek/feher-koszoru.jpg", t: "Fehér-rózsaszín adventi koszorú" }
    ]
  },
  voucher: {
    kicker: "Ajándékutalvány",
    title: "Ha nem tudod, mit szeretne – *adj virágot* utalványban",
    text: "Válassz összeget, írd be, kinek szól, és nézd meg, hogy fog kinézni. A kész utalványt az üzletben átveheted, vagy elküldjük.",
    amounts: [3000, 5000, 10000, 20000],
    from: "Szeretettel:"
  },
  services: {
    kicker: "Amit vállalok",
    items: [
      { t: "Csokrok", d: "Hétköznapi és alkalmi csokrok, egyedi elképzelés alapján." },
      { t: "Koszorúk, asztaldíszek", d: "Adventi, ajtó- és kegyeleti koszorúk, ünnepi asztal." },
      { t: "Esküvő, rendezvény", d: "Menyasszonyi csokor, teremdísz, rendezvénydekoráció." },
      { t: "Virágküldés", d: "Szentesen belül kiszállítjuk, amit rendeltél." }
    ],
    img: { src: "assets/kepek/rozsacsokor-mauve.jpg", alt: "Mályva és púderrózsaszín rózsacsokor" }
  },
  shop: {
    kicker: "Az üzlet",
    title: "Virág, *ajándék*, szobanövény",
    text: "Vágott virág, cserepes és szobanövény, plüss, dísztárgy, gyertya – és ha szobanövényt választasz, szakértelemmel segítünk.",
    images: [
      { src: "assets/kepek/bolt-belso.jpg", alt: "Az üzlet belseje karácsonyi díszekkel és koszorúkkal" },
      { src: "assets/kepek/selyemvirag-fal.jpg", alt: "Virágfal és tobozos karácsonyfa" },
      { src: "assets/kepek/ajandek-polcok.jpg", alt: "Ajándéktárgyak polcokon" },
      { src: "assets/kepek/paradicsommadar.jpg", alt: "Paradicsommadár-virág a vágott virágok között" },
      { src: "assets/kepek/afrikai-ibolya.jpg", alt: "Lila afrikai ibolya csomagolva" },
      { src: "assets/kepek/bolt-osszel.jpg", alt: "Az üzlet ősszel, a bejárat előtt virágokkal" }
    ]
  },
  reviews: {
    items: [
      { q: "Virágból, csokrokból, ajándéktárgyakból, koszorúkból Szentes legnagyobb választékát itt találod! Nem tudsz elkésni, este 7 óráig nyitva van!", who: "Google-vélemény" },
      { q: "Nagyon kedves kiszolgálásban volt részem. Segítőkészek, és szép virágokat kaptam gyönyörűen becsomagolva.", who: "Google-vélemény" },
      { q: "Amikor szobanövényt szerettem volna venni, nagy szakértelemmel segítettek. Mindig készülnek az ünnepekre.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írd meg, *mit* álmodtál meg",
    text: "Csokor, koszorú, utalvány vagy esküvő – írd le az elképzelésed, és visszahívlak.",
    tip: "Esküvőre érdemes 2–3 hónappal előbb egyeztetni."
  },
  contact: {
    address: "6600 Szentes, Rákóczi Ferenc u. 54/A",
    phone: "06 30 346 0901",
    email: "remzso.aniko@freemail.hu",
    hours: "Reggel 9-től este 7-ig",
    facebook: "https://www.facebook.com/borostyanszentes/",
    mapq: "Borostyán Virág-Ajándék, Szentes, Rákóczi Ferenc u. 54/A"
  },
  footer: { text: "Virág, ajándék és dekoráció Szentesen – Remzső Anikó virágkötő." }
};
