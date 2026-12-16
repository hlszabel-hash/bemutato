/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Koszorúk", href: "#koszoru" },
    { label: "Csokrok", href: "#csokrok" },
    { label: "Esküvő, rendezvény", href: "#rendezveny" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Virág Varázs Makó – virágbolt, koszorúk, esküvői és rendezvénydekor",
    description: "Csokrok, adventi koszorúk, esküvői és rendezvénydekoráció, kegyeleti virágok Makón, a Deák Ferenc utcában. Családi virágbolt."
  },
  brand: { name: "Virág Varázs", tag: "Makó · Deák Ferenc u. 29." },
  hero: {
    kicker: "Családi virágbolt Makón",
    title: "Minden nap egy kis *varázs*",
    text: "Családi vállalkozásunk célja, hogy a virágokkal minden nap örömet szerezzünk. Csokor, koszorú, esküvői autódísz vagy egy egész színpad – nálunk kézzel készül.",
    btn: "Csokrot kérek",
    btn2: "Adventi koszorúk",
    images: [
      { src: "assets/kepek/karacsonyi-kirakat.jpg", alt: "Az ünnepi díszbe öltöztetett bolt bejárata fenyőfüzérrel" },
      { src: "assets/kepek/barack-rozsacsokor.jpg", alt: "Barack és vörös rózsás csokor" },
      { src: "assets/kepek/tulipan-rozsa-csokor.jpg", alt: "Nagy csokor tulipánból és rózsából" }
    ],
    stat: "4,8 ★ · 44 Google-vélemény · 2700 követő"
  },
  wreath: {
    kicker: "Adventi koszorúk",
    title: "Milyen színű legyen a *gyertya*?",
    text: "Válasszon gyertyaszínt, és megmutatjuk, mit kötöttünk idén. Mindegyik egyedi – ha más színt szeretne, megcsináljuk.",
    items: [
      { color: "#7b6a9a", name: "Lila", src: "assets/kepek/koszoru-lila.jpg", d: "Lila gyertyák, ezüstös fenyő, kis jegesmedve – a klasszikus adventi szín." },
      { color: "#5f7a3a", name: "Zöld", src: "assets/kepek/koszoru-zold.jpg", d: "Bordázott zöld gyertyák, szárított narancs, pozsgás – natúr hangulat." },
      { color: "#c9a3b6", name: "Rózsaszín", src: "assets/kepek/koszoru-rozsaszin.jpg", d: "Púderes gyertyák, manó, toboz és ezüstgömbök." },
      { color: "#f1ede4", name: "Fehér", src: "assets/kepek/koszoru-feher.jpg", d: "Egyetlen nagy fehér gyertya, havas fenyő, sün és gömbök." },
      { color: "#c8a24a", name: "Arany-lila", src: "assets/kepek/koszoru-arany.jpg", d: "Lila és rózsaszín gyertyák arany levéllel, ünnepi asztalra." },
      { color: "#b8322f", name: "Piros", src: "assets/kepek/mezeskalacs-dekor.jpg", d: "Mézeskalács-figurás asztaldísz piros gyertyával és nyalókával." }
    ]
  },
  bouquets: {
    kicker: "Csokrok",
    title: "Születésnapra, köszönetre, *csak úgy*",
    items: [
      { src: "assets/kepek/barack-rozsacsokor.jpg", t: "Barack rózsák, gipszvirággal" },
      { src: "assets/kepek/viragdoboz.jpg", t: "Virágdoboz orchideával" },
      { src: "assets/kepek/tulipan-rozsa-csokor.jpg", t: "Tulipán és rózsa, nagy csokor" },
      { src: "assets/kepek/orchideak.jpg", t: "Cserepes orchideák, mikulásvirág" }
    ]
  },
  events: {
    kicker: "Esküvő és rendezvény",
    title: "Autódísztől a *színpadig*",
    text: "Menyasszonyi csokor, autódísz, asztaldíszek – és ha kell, egy egész rendezvényt is feldíszítünk: színpadot, pulpitust, bejáratot.",
    images: [
      { src: "assets/kepek/autodisz.jpg", alt: "Fehér-rózsaszín esküvői autódísz a motorháztetőn" },
      { src: "assets/kepek/feher-menyasszonyi.jpg", alt: "Nagy fehér gömb alakú csokor" },
      { src: "assets/kepek/rendezvenydekor.jpg", alt: "Rendezvénydekoráció fehér drapériával és kék fenyőkkel" },
      { src: "assets/kepek/szinpadi-dekor.jpg", alt: "Szárazvirágos színpadi dekoráció" }
    ]
  },
  memorial: {
    kicker: "Kegyelet",
    title: "Sírcsokor és sírdísz",
    text: "Szalaggal, felirattal, a temetés napjára is elkészítjük.",
    images: [
      { src: "assets/kepek/kegyeleti-csokor.jpg", alt: "Kegyeleti csokor anthuriummal és szalaggal" },
      { src: "assets/kepek/sirdisz-tal.jpg", alt: "Sírdísz-tálak angyalkával és szárazvirággal" }
    ]
  },
  shop: {
    text: "A Deák Ferenc utcai bolt előtt is virág fogad – nézzen be, mindig van friss.",
    images: [
      { src: "assets/kepek/bolt-bejarat.jpg", alt: "A bolt téglaíves bejárata virágokkal" },
      { src: "assets/kepek/bolt-belso.jpg", alt: "A bolt belseje ünnepi díszekkel és cserepes virágokkal" }
    ]
  },
  reviews: {
    items: [
      { q: "Szuper kiszolgálás. Bő árukészlet. Gyönyörű csokrok. Ügyes kezek, mosolygós kedves arcok.", who: "Google-vélemény" },
      { q: "Nagyon szép csokrot kötöttek szülinapra! Nagyon kedvesek!", who: "Google-vélemény" },
      { q: "Nagyon jó üzlet, mindig friss, szép virágokkal.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Mondja el, *mire* kell",
    text: "Csokor, koszorú, esküvő vagy rendezvény – írja meg az alkalmat és az időpontot, visszahívjuk.",
    tip: "Esküvői és rendezvénydekort érdemes 1–2 hónappal előre egyeztetni."
  },
  contact: {
    address: "6900 Makó, Deák Ferenc u. 29.",
    phone: "06 30 548 6673",
    email: "viragvarazsmako@gmail.com",
    hours: "Nyitás reggel 8-kor",
    facebook: "https://www.facebook.com/viragvarazsmako/",
    instagram: "https://www.instagram.com/viragvarazsmako/",
    mapq: "Virág Varázs Makó, Deák Ferenc u. 29"
  },
  footer: { text: "Családi virágbolt Makón – csokrok, koszorúk, dekoráció." }
};
