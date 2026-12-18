/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Színek", href: "#szinek" },
    { label: "Ünnepi díszek", href: "#unnep" },
    { label: "Így rendelj", href: "#menet" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Való Virág – ajándék és virágműhely · Komárom",
    description: "Csokrok, alkalmi és temetési virágok, ünnepi díszek Komáromban, a Marek József utcában. Kiszállítással vagy előrendelve, helyszíni átvétellel."
  },
  brand: { name: "Való Virág", tag: "ajándék és virágműhely · Komárom" },
  hero: {
    kicker: "Komárom · Marek József utca 18.",
    title: "Minden, ami virág: *Való Virág!*",
    text: "Csokor születésnapra, száz szál vörös rózsa, búcsúcsokor, ünnepi ajtódísz. Kérheted kiszállítással, vagy előrendelve helyszíni átvétellel – vasárnap is.",
    btn: "Csokrot rendelek",
    btn2: "Színt választok",
    stat: "★ 5,0 · 100% ajánlja (36 vélemény) · 2 200 követő",
    ring: [
      { src: "assets/kepek/gerberas-csokor.jpg", alt: "Színes gerberás csokor" },
      { src: "assets/kepek/pink-barack.jpg", alt: "Rózsaszín és barack csokor" },
      { src: "assets/kepek/szaz-voros-rozsa.jpg", alt: "Száz szál vörös rózsa" },
      { src: "assets/kepek/barack-tulipan.jpg", alt: "Barackszínű tulipáncsokor" },
      { src: "assets/kepek/feher-zold.jpg", alt: "Fehér-zöld csokor" },
      { src: "assets/kepek/kala-napraforgo.jpg", alt: "Kála és napraforgó" }
    ]
  },
  colors: {
    kicker: "Milyen színű legyen?",
    title: "Válassz *színt*, mi megkötjük",
    text: "Kattints egy színre: megmutatjuk, mit kötöttünk már ilyenben. Írd meg a keretet és az alkalmat, a csokrot mi állítjuk össze.",
    list: [
      { n: "Piros", c: "#c8283a", items: [ { src: "assets/kepek/szaz-voros-rozsa.jpg", t: "Száz szál vörös rózsa" }, { src: "assets/kepek/voros-feher.jpg", t: "Vörös és fehér rózsák" }, { src: "assets/kepek/piros-sarga.jpg", t: "Piros rózsa sárga virágokkal" } ] },
      { n: "Rózsaszín", c: "#e889a8", items: [ { src: "assets/kepek/pink-barack.jpg", t: "Szegfű, liziantusz, tulipán" }, { src: "assets/kepek/rozsaszin-feher.jpg", t: "Rózsaszín-fehér rózsacsokor" }, { src: "assets/kepek/barack-tulipan.jpg", t: "Barack tulipán fátyolvirággal" } ] },
      { n: "Napsárga", c: "#f2b21b", items: [ { src: "assets/kepek/gerberas-csokor.jpg", t: "Gerberás, rózsás színkavalkád" }, { src: "assets/kepek/kala-napraforgo.jpg", t: "Kála és napraforgó" }, { src: "assets/kepek/narancs-papirban.jpg", t: "Narancs rózsák papírban" } ] },
      { n: "Fehér-zöld", c: "#e9efe3", items: [ { src: "assets/kepek/feher-zold.jpg", t: "Fehér gerbera, zöld levelek" }, { src: "assets/kepek/piros-sarga-palma.jpg", t: "Pálmalevél keretben" } ] }
    ]
  },
  holiday: {
    kicker: "Ünnepi díszek",
    title: "Ajtódísz, asztaldísz, *karácsonyra*",
    text: "Kézzel kötött ajtódíszek fenyőből, szalaggal, csengővel – és asztali díszek kis fenyővel, gömbökkel, cukorpálcával. Előre rendelve a te színeidben is elkészítjük.",
    a: { src: "assets/kepek/ajtodisz.jpg", alt: "Fenyő ajtódísz piros szalaggal" },
    b: { src: "assets/kepek/asztaldisz.jpg", alt: "Karácsonyi asztaldísz kis fenyővel" }
  },
  steps: {
    kicker: "Így rendelj",
    title: "Három lépés, és *viszik*",
    list: [
      { t: "Írd meg", d: "Alkalom, színek, keret, mikorra – az űrlapon, telefonon vagy Messengeren." },
      { t: "Megkötjük", d: "A csokrot a műhelyben állítjuk össze, és ha kéred, fotót is küldünk róla." },
      { t: "Kiszállítjuk", d: "Házhoz visszük, vagy előrendelve átveheted a Marek József utcában." }
    ],
    quote: "Csak ajánlani tudom a Való Virág virágboltot Komáromban. Vasárnap is tudtam rendelni nála, és annyira korrekt volt, hogy még fotót is küldött.",
    who: "vásárlói ajánlás a Facebookon"
  },
  contact: {
    kicker: "Rendelés",
    title: "Kinek *visszük?*",
    address: "2900 Komárom, Marek József utca 18.",
    phone: "06 20 914 2571",
    email: "valoviragkomarom@gmail.com",
    hours: "Rendelést bármikor fogadunk",
    facebook: "https://www.facebook.com/ValoViragviragbolt",
    mapq: "Való Virág, Komárom, Marek József u. 18"
  },
  footer: { text: "Ajándék és virágműhely Komáromban – kiszállítással vagy előrendelve, helyszíni átvétellel." }
};
