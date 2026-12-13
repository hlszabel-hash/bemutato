/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Most készül", href: "#most" },
    { label: "Csokor-összerakó", href: "#osszerako" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Képek", href: "#kepek" }
  ],
  meta: {
    title: "Ildikó Virágüzlet – Cegléd, Széchenyi út 73. – vasárnap is nyitva",
    description: "Friss virág, egyedi csokrok és kreatív díszek Cegléden. Minden nap nyitva, vasárnap is. Rendeljen csokrot az oldalon."
  },
  brand: { name: "Ildikó Virágüzlet", tag: "Cegléd · Széchenyi út 73." },
  hero: {
    kicker: "Cegléd, Széchenyi út 73.",
    title: "Minden, ami virág – *szívügyünk*",
    text: "Friss virág nagy választékban, kreatív díszek és csokrok, amiket igény szerint, akár azonnal összeállítunk.",
    btn: "Csokrot kérek",
    btn2: "Mi készül most?",
    shelf: [
      { src: "assets/kepek/narancsos-fenyokup.jpg", alt: "Fenyőkúp szárított naranccsal és csillagokkal" },
      { src: "assets/kepek/feher-manosuveg.jpg", alt: "Magas, hajlott csúcsú fenyődísz fehér díszekkel" },
      { src: "assets/kepek/arany-fenyokup.jpg", alt: "Fenyőkúp arany gömbökkel" },
      { src: "assets/kepek/piros-bogyos-manosuveg.jpg", alt: "Manósüveg-dísz piros bogyókkal" },
      { src: "assets/kepek/csillagos-fenyokup.jpg", alt: "Fenyőkúp fehér csillaggal és hópehellyel" }
    ],
    badge: "Vasárnap is nyitva · 4,8 ★ · 98 Google-vélemény"
  },
  now: {
    kicker: "Most készül",
    title: "Téli díszek a *műhelyből*",
    intro: "Minden darab nálunk készül, kézzel – mohával, fenyővel, szárított naranccsal, fahéjjal.",
    items: [
      { t: "Manósüvegek", x: "Magas, hajlott csúcsú fenyődíszek – ajtó mellé, asztalra, ajándékba.", img: "assets/kepek/narancsos-manosuveg.jpg", alt: "Narancsos manósüveg-dísz" },
      { t: "Fenyőkúpok", x: "Arany gömbökkel, csillaggal vagy naranccsal, a lakás színeihez.", img: "assets/kepek/arany-fenyokup.jpg", alt: "Arany gömbös fenyőkúp" },
      { t: "Mécses- és sírdíszek", x: "Angyalkás, tobozos díszek az ünnepekre, megemlékezésre.", img: "assets/kepek/angyalos-mecsesdisz.jpg", alt: "Angyalszobros dísz tobozokkal és pozsgással" }
    ]
  },
  builder: {
    kicker: "Csokor-összerakó",
    title: "Rakja *össze*, mi megkötjük",
    intro: "Válasszon színt, méretet és alkalmat – a kérését egy gombnyomással átküldjük a rendeléshez.",
    colors: [
      { n: "pasztell", c: "#f3c6cf", c2: "#f7e6c4" },
      { n: "élénk, színes", c: "#e07a2e", c2: "#d63a5a" },
      { n: "fehér-zöld", c: "#f6f3ea", c2: "#7f9a5a" },
      { n: "vörös", c: "#a5162b", c2: "#5d0f1c" }
    ],
    sizes: ["kicsi", "közepes", "nagy"],
    occasions: ["születésnapra", "névnapra", "évfordulóra", "köszönetnek", "csak úgy"]
  },
  hoursSec: {
    kicker: "Nyitvatartás",
    title: "Minden nap *nyitva* – vasárnap is",
    days: [
      { d: "H", h: "8–18" }, { d: "K", h: "8–18" }, { d: "Sze", h: "8–18" }, { d: "Cs", h: "8–18" },
      { d: "P", h: "8–18" }, { d: "Szo", h: "8–18" }, { d: "V", h: "8–15" }
    ],
    note: "Készpénzzel és bankkártyával is fizethet."
  },
  reviews: {
    kicker: "Vásárlóink írták",
    items: [
      { q: "Szép, friss virágok nagy választékban. Sokféle dísz, kreatívan alkalmazva. Igény szerint, azonnal összeállítják az elképzelt kompozíciót.", who: "Google-vélemény" },
      { q: "Rövid határidővel szerettem volna egy csokrot. A kérésemmel tökéletesen egyező, gyönyörű kompozíciót kaptam.", who: "Google-vélemény" },
      { q: "Cegléd egyik legjobb virágüzlete. Kedvesek, precízek.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írja meg, *mit* szeretne",
    text: "Visszahívjuk, és megbeszéljük a részleteket. Telefonon is szívesen fogadjuk a rendelést.",
    tip: "Sürgős? Hívjon – sokszor még aznap elkészül."
  },
  gallery: {
    kicker: "Képek",
    title: "A *műhelyből*",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Friss képek a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/kerekpar-hangaval.jpg", alt: "Kerékpár hangával és virágokkal a bolt előtt" },
      { src: "assets/kepek/angyalos-mecsesdisz.jpg", alt: "Angyalkás dísz" },
      { src: "assets/kepek/csillagos-manosuveg.jpg", alt: "Csillagos manósüveg" },
      { src: "assets/kepek/narancsos-fenyokup.jpg", alt: "Narancsos fenyőkúp" },
      { src: "assets/kepek/piros-bogyos-manosuveg.jpg", alt: "Piros bogyós manósüveg" },
      { src: "assets/kepek/csillagos-fenyokup.jpg", alt: "Csillagos fenyőkúp" },
      { src: "assets/kepek/feher-manosuveg.jpg", alt: "Fehér manósüveg" },
      { src: "assets/kepek/arany-fenyokup.jpg", alt: "Arany fenyőkúp" }
    ]
  },
  contact: {
    address: "2700 Cegléd, Széchenyi út 73.",
    phone: "(06 53) 312 751",
    email: "ildikoviragbolt@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=100057380472498",
    mapq: "Nyíriné Magyar Ildikó virágüzlet, Cegléd, Széchenyi út 73"
  },
  footer: { text: "Minden, ami virág vagy virágokkal kapcsolatos – a mi szívügyünk." }
};
