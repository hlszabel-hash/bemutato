/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Történet", href: "#tortenet" },
    { label: "Borok", href: "#borok" },
    { label: "Kóstoló", href: "#latogatas" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Tringa Borpince – családi pincészet Szekszárdon, a Kerékhegy tetején",
    description: "2001 óta működő szekszárdi családi pincészet: Kékfrankos, Merlot, Cabernet Franc és házasítások. Borkóstoló előzetes egyeztetéssel, online rendelés, díjnyertes borok."
  },
  hero: {
    title: "Vörösborok a *Kerékhegy* tetejéről",
    text: "Családi pincészet Szekszárdon 2001 óta. Kis terméshozamú szőlőből, legalább egy év fahordós érleléssel készítjük borainkat – kóstolja meg őket a pincében, ahol születnek.",
    btn: "Kóstolót foglalok",
    btn2: "Borok és árak",
    img: "https://images.unsplash.com/photo-1762362611583-8151f0a2c112?w=1800&q=80",
    alt: "Szőlősorok domboldalon, naplementében"
  },
  story: {
    title: "Egy domb, hét hektár, *egy család*",
    text: "A Tringa Borpincét 2001-ben alapítottuk. Nagyjából hét hektáron gazdálkodunk; a birtokközpont és a fahordós pince a Kerékhegy tetején áll, alig egy kilométerre Szekszárdtól.\nA minőség a szőlőben kezdődik: alacsony terméshozammal dolgozunk, irányított erjesztéssel készítjük a bort, a vörösöket pedig legalább egy évig fahordóban érleljük. A pincészetet Gál Antal vezeti.",
    img: "assets/haz.jpg",
    alt: "A Tringa birtokközpont a Kerékhegy tetején, előtte szőlősorok",
    pano: "assets/panorama.png",
    panoAlt: "Panoráma a Kerékhegyről: szőlők, a birtokközpont és a naplemente",
    grapes: ["Kékfrankos", "Merlot", "Cabernet Sauvignon", "Cabernet Franc", "házasítások", "rozé és fehér borok"]
  },
  awards: {
    title: "Elismerések",
    img: "assets/merlot.png",
    alt: "Tringa Merlot 2017 palack a VinAgora aranyérmével",
    items: [
      { year: "2024", title: "MUNDUS, országos és borvidéki aranyérmek", text: "Kerékhegy Cabernet Franc" },
      { year: "2021", title: "VinAgora arany – legjobb magyar Merlot", text: "Tringa Merlot" }
    ]
  },
  wines: {
    title: "Boraink",
    intro: "Online árak, 0,75 literes palackra. A pincénél a teljes kínálat kapható, olyan tételek is, amelyek kereskedőknél nem.",
    groups: [
      { name: "Könnyed tételek és rozék", items: [
        { name: "Mirabell", price: "2200 Ft" }, { name: "Sargasso", price: "2200 Ft" },
        { name: "Pinot Noir Rosé", price: "2200 Ft" }, { name: "Kékfrankos Rosé", price: "2200 Ft" } ] },
      { name: "Klasszikus vörösök", items: [
        { name: "Blauburger", price: "2700 Ft" }, { name: "Barocco", price: "2700 Ft" },
        { name: "Kékfrankos", price: "2700 Ft" }, { name: "Diablo", price: "3300 Ft" } ] },
      { name: "Válogatott vörösök", items: [
        { name: "Mirage", price: "5300 Ft" }, { name: "Phaeton", price: "5300 Ft" },
        { name: "Inferno Kékfrankos", price: "5300 Ft" }, { name: "Cabernet Sauvignon", price: "5300 Ft" },
        { name: "Cabernet Franc", price: "5300 Ft" }, { name: "Merlot", price: "5300 Ft" } ] },
      { name: "Kerékhegy", items: [
        { name: "Kerékhegy Cabernet Franc", price: "12 700 Ft" }, { name: "Kerékhegy Cabernet Franc, magnum", price: "25 000 Ft" } ] }
    ],
    shopText: "Online rendelés legalább 6 palacktól. Nagyobb tételnél mennyiségi kedvezményt adunk.",
    shopBtn: "Rendelés a webshopban",
    shopUrl: "http://tringaborpince.hu/index.php/boraink/rendeles",
    bottle: "assets/barocco.png",
    bottleAlt: "Tringa Barocco 2018 palack"
  },
  visit: {
    title: "Látogatás és kóstoló",
    text: "Előzetes egyeztetés után a pincében 4–10 bort kóstolhat végig, a birtokról pedig rálát a szekszárdi dombokra. Baráti társaságoknak és cégeknek programot, gasztronómiai rendezvényt is szervezünk.",
    img: "assets/vendeglatas.jpg",
    alt: "Boltíves vendégtér hosszú fa asztallal a pincében",
    items: [
      { title: "Borkóstoló", text: "4–10 bor, előre egyeztetett időpontban." },
      { title: "Csoportoknak", text: "Baráti társaságok és cégek programjai, gasztronómiai rendezvények." },
      { title: "Vásárlás a pincénél", text: "A teljes borkínálat, mennyiségi kedvezménnyel." },
      { title: "Borvidéki programok", text: "Szívesen ajánlunk programot Szekszárdon és környékén." }
    ]
  },
  trade: {
    title: "Vendéglátósoknak és borszaküzleteknek",
    text: "Borszaküzletekbe, borozókba és éttermekbe is szállítunk. Kérjen ajánlatot a kapcsolati űrlapon vagy telefonon."
  },
  gallery: {
    title: "A birtokról",
    images: [
      { src: "https://images.unsplash.com/photo-1643087448435-72f70bd4ce88?w=1200&q=80", alt: "Fahordók sora a pincében" },
      { src: "assets/vendeglatas.jpg", alt: "Vendégtér a pincében" },
      { src: "https://images.unsplash.com/photo-1558138818-d44c4dea7a6a?w=1200&q=80", alt: "Szőlőtőkék alkonyatkor" }
    ]
  },
  contact: {
    title: "Elérhetőség",
    text: "Látogatás és kóstoló előzetes egyeztetéssel. Írjon vagy hívjon, és egyeztetünk időpontot.",
    phone: "+36 30 959 9861",
    person: "Gál Antal",
    route: "Útvonaltervezés",
    email: "tringa@tringaborpince.hu",
    address: "7100 Szekszárd, Kerékhegy, hrsz. 01367/55",
    facebook: "https://hu-hu.facebook.com/TringaBorpince/"
  },
  footer: { text: "Tringa Borpince – családi pincészet a szekszárdi Kerékhegyen, 2001 óta." }
};
