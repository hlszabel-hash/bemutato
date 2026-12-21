/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Vágd ketté!", href: "#vagd" },
    { label: "A pult", href: "#pult" },
    { label: "Ünnepi ízek", href: "#unnep" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Simon Cukrászda és Kávézó – Tamási, 1982 óta",
    description: "Simon Cukrászda és Kávézó Tamásiban, a Szabadság utcán: realisztikus gyümölcsdesszertek, kézműves fagylalt, szeletes sütemények, pogácsa, ünnepi sütirendelés."
  },
  brand: { tag: "Tamási · 1982 óta" },
  hero: {
    kicker: "Tolna megye szívében, 1982 óta",
    title: "Ez *nem* citrom.",
    text: "Kívül hajszálvékony, roppanós burok, belül könnyed mousse és valódi gyümölcsös töltelék. A realisztikus gyümölcsdesszertjeink visszatértek a pultba – amíg a készlet tart.",
    btn: "Sütit rendelek",
    btn2: "Vágd ketté!",
    stat: "519 Google-értékelés · 8 500 követő a Facebookon",
    img: "assets/kepek/gyumolcsok.jpg",
    tag: "Citrom · mangó · málna · áfonya"
  },
  cut: {
    kicker: "Vágd ketté!",
    title: "Mi van a *gyümölcs* belsejében?",
    text: "Válassz ízt, és nézd meg, miből áll egy Simon-gyümölcs. Öt íz van, mindegyik másképp lep meg.",
    items: [
      { n: "Citrom", shell: "#f3d64b", mousse: "#fbf1c4", core: "#f0c419", d: "Sárga burok, könnyű citromos mousse, közepén savanykás citromkrém." },
      { n: "Mangó", shell: "#f39a2c", mousse: "#fde2b8", core: "#f08a1c", d: "Narancsos burok, selymes mangómousse, közepén valódi mangós töltelék." },
      { n: "Málna", shell: "#d6304f", mousse: "#f7cdd6", core: "#b81d3d", d: "Piros burok, habos málnamousse, közepén málnazselé." },
      { n: "Áfonya", shell: "#4b3a78", mousse: "#d9d0ef", core: "#352866", d: "Sötétlila burok, áfonyás mousse, közepén áfonyaragu." },
      { n: "Gyümölcsös felhő", shell: "#f6eee3", mousse: "#fff9f0", core: "#e9a2a8", d: "Fehér burok, felhőkönnyű vaníliás mousse, közepén vegyes gyümölcs." }
    ],
    img: "assets/kepek/gyumolcs-tal.jpg"
  },
  since: { year: 1982, text: "év a Szabadság utcán. Ugyanott, ugyanazzal a gonddal – csak a desszertek lettek merészebbek." },
  counter: {
    kicker: "A pult",
    title: "Ma ezek *várnak*",
    items: [
      { src: "assets/kepek/habos-szelet.jpg", t: "Habos csokis szelet" },
      { src: "assets/kepek/piramis.jpg", t: "Piramis szelet" },
      { src: "assets/kepek/piros-szelet.jpg", t: "Ünnepi piros szelet" },
      { src: "assets/kepek/krem-szelet.jpg", t: "Krémes kakaós szelet" },
      { src: "assets/kepek/tiramisu.jpg", t: "Tiramisu pohárban" },
      { src: "assets/kepek/csoki-szelet.jpg", t: "Csokoládés szelet" },
      { src: "assets/kepek/kokuszos.jpg", t: "Fehér csokis korong" },
      { src: "assets/kepek/frappe.jpg", t: "Jeges kávé tejszínhabbal" }
    ]
  },
  holiday: {
    kicker: "Ünnepi ízek",
    title: "Megérkeztek a hétvége *ünnepi ízei*",
    text: "Ne hagyjátok az utolsó pillanatra: adjátok le a karácsonyi sütirendelést időben, hogy az ünnepi asztalról se hiányozzanak a kedvencek.",
    items: [
      { n: "Aranyfűszer", d: "Teljesen glutén-, cukor- és tejmentes, hogy senkinek ne kelljen lemondania az ünnepi édes pillanatokról.", src: "assets/kepek/karacsonyi-mousse.jpg" },
      { n: "Narancslekváros brownie", d: "Gazdag csokoládés alap, lágy narancslekvár, narancsos-gyömbéres marcipánlap és mézeskalács-fűszeres krém.", src: "assets/kepek/csoki-szelet.jpg" },
      { n: "Klasszikus Piramis szelet", d: "Az örök kedvenc, selymes csokis krémmel, pont úgy, ahogy szeretitek.", src: "assets/kepek/piramis.jpg" }
    ],
    small: [
      { src: "assets/kepek/fenyok.jpg", t: "Csokis fenyők" },
      { src: "assets/kepek/hokifli.jpg", t: "Mézes korongok" },
      { src: "assets/kepek/aprosuti-zacsko.jpg", t: "Aprósüti díszcsomagban" },
      { src: "assets/kepek/pogacsa.jpg", t: "Pogácsa" },
      { src: "assets/kepek/sos-rud.jpg", t: "Sós rudak" },
      { src: "assets/kepek/karamell.jpg", t: "Karamellás csillagok" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Írjátok meg, *mit kértek*",
    address: "7090 Tamási, Szabadság u. 64–66.",
    phone: "(74) 471 034",
    email: "simoncukraszda@gmail.com",
    hours: "Az aktuális nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/Simoncukraszda/",
    mapq: "Simon Cukrászda és Kávézó, Tamási, Szabadság u. 64"
  },
  footer: { text: "Kézműves fagylalt és sütemény Tamásiban, 1982 óta." }
};
