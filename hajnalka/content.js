/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Alkalmak", href: "#alkalmak" },
    { label: "Kártyaíró", href: "#kartya" },
    { label: "A bolt", href: "#bolt" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Hajnalka Virágüzlet – csokrok, koszorúk, kiszállítás · Kalocsa",
    description: "Alkalmi csokrok, kegyeleti koszorúk, ünnepi díszek és cserepes virágok Kalocsán, az Ecetgyár utcában. Helyi kiszállítás, távolról is rendelhető."
  },
  brand: { name: "Hajnalka", tag: "Virágüzlet · Kalocsa" },
  hero: {
    kicker: "Kalocsa, Ecetgyár u. 39.",
    title: "Virág, amit *Hajnalka* köt neked",
    text: "Alkalmi csokrok, koszorúk, ünnepi díszek és helyi kiszállítás Kalocsán. Telefonon vagy üzenetben is rendelhetsz – akár messziről is, mi kiszállítjuk.",
    btn: "Csokrot rendelek",
    btn2: "Írok egy kártyát",
    stat: "58 ajánlás a Facebookon · 100%",
    image: { src: "assets/kepek/hajnalka-rozsacsokor.jpg", alt: "Hajnalka egy rózsacsokorral" }
  },
  occasions: {
    kicker: "Alkalmak",
    title: "Mit *kössünk* ma?",
    items: [
      { src: "assets/kepek/liliomos-csokor.jpg", t: "Alkalmi csokrok", d: "Születésnapra, névnapra, évfordulóra – színre, virágra, keretre szabva." },
      { src: "assets/kepek/feher-liliom-koszoru.jpg", t: "Kegyeleti koszorúk", d: "Elegáns koszorú és sírcsokor, szalaggal. Távolról is intézzük, képet küldünk." },
      { src: "assets/kepek/adventi-asztaldisz.jpg", t: "Ünnepi díszek", d: "Adventi és karácsonyi asztaldíszek gyertyával, tobozzal, mikulásvirággal." },
      { src: "assets/kepek/cserepes-viragok.jpg", t: "Cserepes virágok", d: "Orchidea, ciklámen, anthurium – a bolt előtt tudsz parkolni." }
    ]
  },
  card: {
    kicker: "Kísérőkártya-író",
    title: "Mit üzensz *a virággal*?",
    text: "Válaszd ki az alkalmat, írd meg az üzenetet – így kerül a kártyára, kézzel írva. Az elküldött rendelésre Hajnalka visszahív, és egyeztet a csokorról.",
    occasions: ["Születésnap", "Névnap", "Évforduló", "Köszönöm", "Részvét", "Csak úgy"],
    samples: ["Boldog születésnapot! Ölel:", "Boldog névnapot kívánunk!", "Minden nap veled a legszebb.", "Köszönöm, hogy vagy.", "Őszinte részvéttel, gondolatban veletek.", "Csak eszembe jutottál."],
    note: "Kalocsán kiszállítunk. Ha messze laksz, telefonon vagy üzenetben rendelj – elkészítjük, kiszállítjuk, és fotót küldünk."
  },
  shop: {
    kicker: "A bolt",
    title: "Az Ecetgyár utcai *kis virágház*",
    text: "Tele virággal, ünnepi dísszel és ajándékkal. Gyere be válogatni, vagy kérd, hogy összekészítsük – közvetlenül az ajtó előtt parkolhatsz.",
    images: [
      { src: "assets/kepek/bolt-kivul.jpg", alt: "A virágüzlet bejárata" },
      { src: "assets/kepek/bolt-belul.jpg", alt: "A bolt belseje ünnepi díszben" },
      { src: "assets/kepek/orchideak.jpg", alt: "Orchideák és cserepes virágok" },
      { src: "assets/kepek/mikulasviragos-disz.jpg", alt: "Karácsonyi dísz mikulásvirággal" },
      { src: "assets/kepek/selyemvirag-disz.jpg", alt: "Selyemvirágos asztaldísz" },
      { src: "assets/kepek/kotott-csokor.jpg", alt: "Liliomos kötött csokor" },
      { src: "assets/kepek/sirdisz-lila.jpg", alt: "Lila sírcsokor" },
      { src: "assets/kepek/kirakat-este.jpg", alt: "A kirakat esti fényben" }
    ]
  },
  about: {
    title: "Egy virágkötő, *személyesen*",
    text: "Nálunk nem pultos ügyintéző vesz fel rendelést: Hajnalka maga beszél veled, ő köti a csokrot, és ha kell, képet küld a kész munkáról, mielőtt elindul.",
    reviews: [
      { q: "Csodálatos csokrot készített a lányunk 40. születésnapjára. Aranyos, segítőkész hölgy!", a: "Google-vélemény" },
      { q: "Győrből rendeltünk koszorút egy kalocsai temetésre, és minden a lehető legnagyobb rendben zajlott.", a: "Google-vélemény" },
      { q: "Szép és elegáns koszorút kértem tőle. Messengeren elküldte a képet is a kész munkáról.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Hívj, írj, vagy *ugorj be*",
    address: "6300 Kalocsa, Ecetgyár u. 39.",
    phone: "06 30 597 5366",
    email: "bartek.hajni@gmail.com",
    hours: "Nyitvatartás: hívj bátran, vagy írj üzenetet",
    facebook: "https://www.facebook.com/profile.php?id=100049285163846",
    mapq: "Hajnalka Virágüzlet, Kalocsa, Ecetgyár u. 39"
  },
  footer: { text: "Alkalmi csokrok, koszorúk és helyi virágkiszállítás Kalocsán." }
};
