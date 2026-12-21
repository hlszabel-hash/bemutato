/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Évkör", href: "#evkor" },
    { label: "Advent", href: "#advent" },
    { label: "Csokrok", href: "#csokrok" },
    { label: "Kegyelet", href: "#kegyelet" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Smaragd Virág és Ajándék – virágüzlet Csornán, az Árpád utcában",
    description: "Smaragd Virág és Ajándék, Csorna: csokrok, adventi koszorúk és kopogtatók, kegyeleti díszek, temetői tálak, ajándékok. Rendelés telefonon és üzenetben."
  },
  hero: {
    kicker: "Csorna · Árpád utca 16.",
    title: "Örökzöld, *szárazulat*, gyertyafény",
    text: "Családias hangulatú üzletünkben olyan növényeket és dísztárgyakat kínálunk, amelyekkel szépíthetik otthonukat, örömet szerezhetnek maguknak, és kinyilváníthatják szeretetüket és figyelmességüket hozzátartozóiknak.",
    btn: "Rendelést adok le",
    btn2: "Mi készül most?",
    img: "assets/kepek/kopogtato-ajto.jpg",
    cap: "Méretes kopogtatónk a révkomáromi Limes Galéria ajtaján, 2026 adventjén."
  },
  wheel: {
    kicker: "Évkör",
    title: "Minden évszaknak *megvan* a maga virága",
    text: "Válasszon egy időszakot – megmutatjuk, mi készül akkor a műhelyben.",
    items: [
      { n: "Advent", m: "nov.–dec.", src: "assets/kepek/koszoru-puder.jpg", d: "Adventi koszorúk, asztaldíszek és kopogtatók örökzöldekből, tobozzal, szárazvirággal, egyedi gyertyaszínekkel." },
      { n: "Valentin", m: "február", src: "assets/kepek/csokor-rozsa.jpg", d: "Rózsacsokrok papírba csomagolva, kis ajándékkal és üzenettel – előre rendelve biztosan elkészül." },
      { n: "Nőnap, anyák napja", m: "márc.–máj.", src: "assets/kepek/csokor-lila.jpg", d: "Tavaszi vegyes csokrok, cserepes virágok, ajándékkosarak édesanyáknak és nagymamáknak." },
      { n: "Ballagás, esküvő", m: "máj.–aug.", src: "assets/kepek/csokor-barack.jpg", d: "Ballagási csokrok, menyasszonyi csokor, terem- és autódísz – egyeztetés előre, személyesen vagy telefonon." },
      { n: "Halottak napja", m: "október", src: "assets/kepek/sirdisz-osz.jpg", d: "Őszi sírdíszek, koszorúk és temetői tálak különböző formákban, színekben és méretekben." },
      { n: "Egész évben", m: "", src: "assets/kepek/csokor-osz.jpg", d: "Születésnapi és névnapi csokrok, kegyeleti díszek, ajándéktárgyak, YODEYMA parfümök (hivatalos partner)." }
    ]
  },
  advent: {
    kicker: "Advent",
    title: "Koszorúk, ahogy *még* nem látta",
    text: "Az örökzöldek megannyi árnyalata mellett azok szárazulatai is bedolgozásra kerülnek – a természet minden állapotát ünnepelve.",
    items: [
      { src: "assets/kepek/koszoru-puder.jpg", t: "Púder gyertyás koszorú" },
      { src: "assets/kepek/asztaldisz.jpg", t: "Arany-zöld asztaldísz" },
      { src: "assets/kepek/koszoru-piros.jpg", t: "Piros gyertyás koszorú" },
      { src: "assets/kepek/koszoru-gyertya.jpg", t: "Tobozos koszorú" },
      { src: "assets/kepek/kopogtato.jpg", t: "Kopogtató örökzöldekből" },
      { src: "assets/kepek/koszoru-piros2.jpg", t: "Hagyományos piros koszorú" },
      { src: "assets/kepek/koszoru-puder2.jpg", t: "Gyertyák közelről" },
      { src: "assets/kepek/koszoru-toboz.jpg", t: "Szárazvirág és toboz" }
    ]
  },
  bouquets: {
    kicker: "Csokrok",
    title: "Kinek *szól* a csokor?",
    items: [
      { src: "assets/kepek/csokor-osz.jpg", t: "Őszi vegyes csokor" },
      { src: "assets/kepek/csokor-rozsa.jpg", t: "Rózsaszín rózsacsokor" },
      { src: "assets/kepek/csokor-vegyes.jpg", t: "Színes kerti csokor" },
      { src: "assets/kepek/csokor-piros.jpg", t: "Piros rózsás csokor" },
      { src: "assets/kepek/csokor-barack.jpg", t: "Barack színű csokor" }
    ]
  },
  memorial: {
    kicker: "Kegyelet",
    title: "Csendes *búcsú*",
    text: "Koszorúk, sírcsokrok és temetői tálak – folyamatosan készülnek, különböző formákban, színekben és méretekben. Szalagfeliratot is vállalunk.",
    items: [
      { src: "assets/kepek/koszoru-feher.jpg", t: "Fehér koszorú" },
      { src: "assets/kepek/liliom.jpg", t: "Liliomos sírcsokor" },
      { src: "assets/kepek/krizantem.jpg", t: "Krizantémos dísz" },
      { src: "assets/kepek/sirdisz-osz2.jpg", t: "Őszi temetői tál" },
      { src: "assets/kepek/tobozkoszoru.jpg", t: "Termés-koszorú" },
      { src: "assets/kepek/feher-rozsa.jpg", t: "Fehér rózsás tál" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Jelezze *előre*, és biztosan elkészül",
    text: "Ha ünnepek körül szálas virágot vagy kegyeleti díszt szeretne, jelezze előre – telefonon, személyesen vagy itt üzenetben. Így a legkönnyebb biztosítani minden kívánságát.",
    address: "9300 Csorna, Árpád utca 16.",
    phone: "(96) 264 750",
    email: "smaragdcsorna@gmail.com",
    facebook: "https://www.facebook.com/smaragdviragcsorna/",
    mapq: "Smaragd Virág és Ajándék, Csorna, Árpád utca 16",
    hours: [
      { d: "December 28–30.", h: "10:00–16:00" },
      { d: "December 31.", h: "8:00–12:00" },
      { d: "Január 1.", h: "zárva" },
      { d: "Január 2–3.", h: "8:00–12:00" }
    ]
  },
  footer: { text: "Virág, koszorú és ajándék Csornán – szeretettel várjuk!" }
};
