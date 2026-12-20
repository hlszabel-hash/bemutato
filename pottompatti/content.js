/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Árlap", href: "#kosar" },
    { label: "Torták", href: "#tortak" },
    { label: "Workshop", href: "#workshop" },
    { label: "Céges makaron", href: "#ceges" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Pöttöm Patti – Torta és Cukrászműhely · Kazincbarcika",
    description: "Pöttöm Patti Torta és Cukrászműhely Kazincbarcikán: egyedi torták, mentes és cukormentes sütemények, karácsonyi aprósüti és sós ajánlat, céges makaron, mézeskalács workshop."
  },
  brand: { name: "Pöttöm Patti", tag: "Torta és Cukrászműhely · Kazincbarcika" },
  hero: {
    kicker: "Egressy Béni út 18. · Kazincbarcika",
    title: "Minden torta egy *külön történet*",
    text: "Egyedi torták, realisztikus desszertek, mentes sütik a pultban – és karácsonyra linzer, hókifli, stangli kilóra. Gyere be, vagy mesélj itt a tortádról.",
    btn: "Árlap és tortarendelés",
    btn2: "Tortát kérek",
    stat: "211 Google-értékelés · 4,7 ★",
    snaps: [
      { src: "assets/kepek/tulaj-tortak.jpg", t: "Friss mini torták" },
      { src: "assets/kepek/pult.jpg", t: "A Pöttöm pult" },
      { src: "assets/kepek/karamell-torta.jpg", t: "Karamelltorta" }
    ]
  },
  basket: {
    kicker: "Karácsonyi ajánlat 2026",
    title: "Ünnepi árlap – és a *te tortád*",
    text: "A karácsonyi árlapunk kilóra (minimum 0,5 kg tételenként). Mellette pedig mesélj a tortáról, amit kérnél – minden torta egy külön történet.",
    groups: [
      { g: "Édes apró", items: [
        { n: "Virágos linzer", p: 6290 }, { n: "Karácsonyi linzer", p: 6490 }, { n: "Csizmás isler", p: 5990 },
        { n: "Mini isler (málna / barack)", p: 6490 }, { n: "Hókifli házi szilvalekvárral", p: 7290 },
        { n: "Hókifli (diós / mákos)", p: 7490 }, { n: "Cukormentes hókifli", p: 8290 } ] },
      { g: "Hagyományos", items: [
        { n: "Lagzis őszibarack", p: 7890 }, { n: "Mandulamag", p: 8290 }, { n: "Zserbó (igazi dióval)", p: 8690 },
        { n: "Mézes krémes szelet", p: 8490 }, { n: "Kókuszgolyó", p: 5990 } ] },
      { g: "Sós", items: [
        { n: "Sajtos stangli", p: 6190 }, { n: "Füstölt sajtos stangli", p: 6290 }, { n: "Chilis-paprikás stangli", p: 6290 },
        { n: "Sajtos pogácsa", p: 6290 }, { n: "Sokmagvas pogácsa", p: 6290 }, { n: "Juhtúrós pogácsa", p: 6890 },
        { n: "Tökmagos pogácsa", p: 6890 }, { n: "Sajtos roló", p: 7090 } ] }
    ],
    boxes: [
      { n: "Isler-linzer box", p: "5 890 Ft / kg" },
      { n: "Kis karácsony – mini keksz box (16 db)", p: "4 290 Ft" },
      { n: "Nagy karácsony – nagy keksz box (24 db)", p: "5 490 Ft" },
      { n: "Sós box", p: "7 290 Ft / kg" }
    ]
  },
  story: {
    likes: ["Csoki", "Gyümölcs", "Karamell", "Autók", "Állatok", "Mese"],
    occasions: [{ n: "Születésnap", s: "születésnapjára" }, { n: "Névnap", s: "névnapjára" }, { n: "Évforduló", s: "évfordulójára" }, { n: "Ballagás", s: "ballagására" }, { n: "Céges ünnep", s: "céges ünnepére" }]
  },
  cakes: {
    kicker: "Torták",
    title: "Ha elképzeled, *megsütjük*",
    text: "Szülinapra, autómániásoknak, csokirajongóknak – minden torta a megrendelő történetéből indul. Mentes és cukormentes változatban is kérheted.",
    items: [
      { src: "assets/kepek/bmw-torta.jpg", t: "Autós torta" },
      { src: "assets/kepek/csoki-torta.jpg", t: "Csokitorta" },
      { src: "assets/kepek/karamell-torta.jpg", t: "Karamelltorta" },
      { src: "assets/kepek/cukormentes-csoki-malna.jpg", t: "Cukormentes csoki-málna" },
      { src: "assets/kepek/pult-2.jpg", t: "Tele a pult" },
      { src: "assets/kepek/mentes-szeletek.jpg", t: "Mentes szeletek" },
      { src: "assets/kepek/poharas.jpg", t: "Pohárdesszertek" },
      { src: "assets/kepek/mikulas-desszert.jpg", t: "Ünnepi desszert" }
    ]
  },
  workshop: {
    kicker: "Workshop",
    title: "Mézeskalács házikó – *együtt díszítjük*",
    text: "Gyerek- és felnőtt workshopokat tartunk: kapsz egy kisütött házikót, mázat, díszeket, egy pohár forralt bort vagy teát, és hazaviheted, amit alkottál. A következő időpontokat a Facebookon hirdetjük, előzetes jelentkezés szükséges.",
    image: { src: "assets/kepek/mezeskalacs-haz.jpg", alt: "A workshopon díszített mézeskalács házikó" },
    image2: { src: "assets/kepek/mikulas-suti.jpg", alt: "Mikulásos sütemény" }
  },
  corp: {
    kicker: "Céges ajándék",
    title: "Makaron a *ti logótokkal*",
    text: "Egyedi logóval ellátott makaronok ajándéknak, rendezvényre, partnereknek. Írjátok meg, hány darab és mikorra kell.",
    image: { src: "assets/kepek/logos-makaron.jpg", alt: "Egyedi céglogós makaronok" }
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Írj, *összekészítjük*",
    address: "3700 Kazincbarcika, Egressy Béni út 18.",
    phone: "06 70 200 8779",
    hours: "Dec. 21–23.: 10–18 · Dec. 24.: 10–14 · Dec. 25–27.: zárva · Dec. 28.: újranyitás",
    facebook: "https://facebook.com/pottompatti/",
    mapq: "Pöttöm Patti Torta és Cukrászműhely, Kazincbarcika, Egressy Béni út 18"
  },
  footer: { text: "Torták, mentes sütik és ünnepi aprósütemény Kazincbarcikán." }
};
