/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Melyik süti vagy?", href: "#kviz" },
    { label: "Süteménylista", href: "#lista" },
    { label: "A pult", href: "#pult" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Katica Cukrászda – Komló, Berek utca 1.",
    description: "Katica Cukrászda Komlón (és Szászváron): krémesek, Somlói, Zserbó, Isler, mentes sütemények, torták, fagylalt. Előrendelés telefonon: 72/737-740."
  },
  hero: {
    kicker: "Komló · Berek utca 1. · Szászvár",
    title: "Egy szelet *Katica*?",
    text: "Francia krémes, házi krémes, Somlói, csokis kocka – minden nap friss sütemények a pultban, ünnepekre előrendeléssel.",
    btn: "Melyik süti vagyok?",
    btn2: "Előrendelek",
    imgs: [
      { src: "assets/kepek/kremes-gyumolcs.jpg", t: "Krémes és gyümölcsös szelet" },
      { src: "assets/kepek/csokitorta.jpg", t: "Csokoládétorta" },
      { src: "assets/kepek/ket-szelet.jpg", t: "Két krémes szelet csokidísszel" }
    ]
  },
  quiz: {
    kicker: "Kvíz",
    title: "Melyik *süti* vagy?",
    qs: [
      { q: "Csokis vagy gyümölcsös?", a: ["Csokis", "Gyümölcsös"] },
      { q: "Krémes vagy inkább tésztás?", a: ["Krémes", "Tésztás"] },
      { q: "Klasszikus vagy valami új?", a: ["Klasszikus", "Újdonság"] }
    ],
    results: ["Csoki csúcs", "Nutellás", "Isler", "Kinder kekszes", "Francia krémes", "Epres joghurt", "Linzer", "Puncs szelet"]
  },
  list: {
    kicker: "Süteménylista",
    title: "Ezekből *válogathattok*",
    text: "Ünnepekre előre rendelhető süteményeink – mentes változatok is vannak. Rendelés a komlói és a szászvári üzletünkben.",
    items: ["Bambi", "Csoki csúcs", "Dobos szelet", "Extra kocka", "Francia krémes", "Házi krémes", "Gesztenye rolád", "Isler", "Ízes túrós", "Epres joghurt", "Kinder kekszes", "Kókusz kocka", "Linzer", "Lúdláb", "Méteres", "Mézes krémes", "Puncs szelet", "Tej. gesztenyés", "Tej. málnás", "Karamellás", "Mignon – citromos", "Mignon – csokis", "Somlói kocka", "Csokis erdei kocka", "Nutellás", "Mákos guba", "Hatlapos", "Zserbó"],
    free: ["Cukormentes", "Mindenmentes"]
  },
  counter: {
    kicker: "A pult",
    title: "Ami *ma* vár",
    items: [
      { src: "assets/kepek/vitrin.jpg", t: "A süteményes vitrin" },
      { src: "assets/kepek/kremesek.jpg", t: "Francia krémes" },
      { src: "assets/kepek/csokis-kocka.jpg", t: "Csokis kocka" },
      { src: "assets/kepek/fagyipult.jpg", t: "Fagyipult" },
      { src: "assets/kepek/kehely-kave.jpg", t: "Fagyikehely és kávé" },
      { src: "assets/kepek/csoki-golyok.jpg", t: "Csokis desszertek" },
      { src: "assets/kepek/vitrin2.jpg", t: "Torták és szeletek" },
      { src: "assets/kepek/kremes-szelet.jpg", t: "Krémes szelet" }
    ]
  },
  contact: {
    kicker: "Előrendelés",
    title: "Rendeljetek *időben!*",
    text: "Tortát, süteményt ünnepekre érdemes előre rendelni – ünnep előtt csak korlátozott mennyiségben van süteményünk.",
    address: "7300 Komló, Berek utca 1.",
    phone: "+36 72 737 740",
    facebook: "https://www.facebook.com/p/Katica-Cukr%C3%A1szda-Koml%C3%B3-100042176984250/",
    mapq: "Katica Cukrászda, Komló, Berek utca 1"
  },
  footer: { text: "Sütemények, torták és fagylalt Komlón és Szászváron." }
};
