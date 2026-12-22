/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Fagyi a pultban", href: "#fagyi" },
    { label: "Kávé & édes", href: "#kave" },
    { label: "Ajándékkártya", href: "#kartya" },
    { label: "Hol vagyunk", href: "#kapcsolat" }
  ],
  meta: {
    title: "Central Caffe – kávézó és fagyizó, Nagyatád, Kossuth u. 26.",
    description: "Central Caffe Nagyatádon: kézműves fagylalt különleges ízekkel, kávé, sütemény, poharas desszert, ajándékkártya 3000 és 5000 Ft értékben."
  },
  hero: {
    kicker: "Kávézó & fagyizó · Nagyatád, Kossuth u. 26.",
    title: "Central *Caffe*",
    text: "Egy gőzölgő kávé, egy isteni sütemény, nyáron egy gombóc sós karamellás sajttorta – a város közepén, a teraszon vagy bent.",
    btn: "Mi van ma a pultban?",
    btn2: "Ajándékkártya",
    strip: [
      { src: "assets/kepek/sarkanygyumolcs.jpg", t: "Sárkánygyümölcs fagylalt" },
      { src: "assets/kepek/kave-habbal.jpg", t: "Kávé tejhabbal" },
      { src: "assets/kepek/granatalma.jpg", t: "Gránátalmás-pisztáciás ricotta" },
      { src: "assets/kepek/kehely1.jpg", t: "Fagyikehely csokiöntettel" },
      { src: "assets/kepek/feher-dubai.jpg", t: "Fehér Dubai" },
      { src: "assets/kepek/kremes-kave.jpg", t: "Krémes és espresso" }
    ],
    ticker: "Gránátalmás-pisztáciás ricotta · Sós karamellás sajttorta · Fehér Dubai · Kinder Bueno · Fahéjas tejberizs · Sárkánygyümölcs · Pekándiós sült banán · Matcha green tea · Velencei álom · Házi krémes"
  },
  gelato: {
    kicker: "Fagyi a pultban",
    title: "Ízek, amiket *máshol* nem találsz",
    text: "Válassz kedvedre: gyümölcsös, krémes vagy valami egészen különleges. (A kínálat naponta változik – a Facebookon mindig megírjuk, mi került ki.)",
    filters: ["Mind", "Gyümölcsös", "Krémes", "Különleges"],
    items: [
      { src: "assets/kepek/granatalma.jpg", t: "Gránátalmás-pisztáciás ricotta", c: "Különleges" },
      { src: "assets/kepek/sos-karamell.jpg", t: "Sós karamellás sajttorta", c: "Krémes" },
      { src: "assets/kepek/narancs-fahej.jpg", t: "Narancsos-fahéjas csoki", c: "Különleges" },
      { src: "assets/kepek/pekan-banan.jpg", t: "Pekándiós sült banán", c: "Különleges" },
      { src: "assets/kepek/tropusi.jpg", t: "Trópusi álom", c: "Gyümölcsös" },
      { src: "assets/kepek/tejberizs.jpg", t: "Fahéjas tejberizs", c: "Krémes" },
      { src: "assets/kepek/feher-dubai.jpg", t: "Fehér Dubai", c: "Különleges" },
      { src: "assets/kepek/sarkanygyumolcs.jpg", t: "Sárkánygyümölcs", c: "Gyümölcsös" },
      { src: "assets/kepek/citromos-keksz.jpg", t: "Citromos keksz", c: "Krémes" },
      { src: "assets/kepek/kinder-bueno.jpg", t: "Kinder Bueno", c: "Krémes" },
      { src: "assets/kepek/hazi-kremes.jpg", t: "Házi krémes", c: "Krémes" },
      { src: "assets/kepek/velencei-alom.jpg", t: "Velencei álom", c: "Különleges" },
      { src: "assets/kepek/almas-joghurt.jpg", t: "Almás joghurt", c: "Gyümölcsös" },
      { src: "assets/kepek/matcha.jpg", t: "Matcha green tea", c: "Különleges" },
      { src: "assets/kepek/csokis-keksz.jpg", t: "Csokis keksz", c: "Krémes" },
      { src: "assets/kepek/csokolade.jpg", t: "Csokoládé", c: "Krémes" }
    ]
  },
  coffee: {
    kicker: "Kávé & édes",
    title: "Ülj le *egy kicsit*",
    text: "Kávé tejhabbal és keksszel, krémes, poharas desszertek, fagyikelyhek – és jeges ital, ha meleg van.",
    items: [
      { src: "assets/kepek/kave-habbal.jpg", t: "Kávé tejhabbal" },
      { src: "assets/kepek/kremes-kave.jpg", t: "Krémes egy espressóval" },
      { src: "assets/kepek/kehely2.jpg", t: "Fagyikehely tejszínhabbal" },
      { src: "assets/kepek/poharkrem.jpg", t: "Poharas desszertek" },
      { src: "assets/kepek/habos-pohar.jpg", t: "Habos pohárkrém" },
      { src: "assets/kepek/jeges-italok.jpg", t: "Jeges italok" }
    ]
  },
  card: {
    kicker: "Ajándékkártya",
    title: "Amit *biztosan* nem kell visszacserélni",
    text: "Egy meghitt beszélgetés egy gőzölgő kávé és egy isteni sütemény mellett. Válassz összeget, írd rá a nevet – mi előkészítjük, csak érte kell jönni.",
    values: [3000, 5000],
    img: "assets/kepek/ajandekkartya.jpg",
    sample: "Annának, szeretettel"
  },
  contact: {
    kicker: "Hol vagyunk",
    title: "A város *közepén*",
    text: "Kossuth utca 26. – a teraszunk este is hangulatos. Az aktuális (ünnepi) nyitvatartást mindig a Facebookon írjuk ki.",
    address: "7500 Nagyatád, Kossuth u. 26.",
    phone: "+36 30 290 4733",
    facebook: "https://www.facebook.com/cenral.caffe/",
    mapq: "Central Caffe, Nagyatád, Kossuth u. 26",
    img: "assets/kepek/terasz.jpg"
  },
  footer: { text: "Kávé, sütemény és kézműves fagylalt Nagyatád szívében." }
};
