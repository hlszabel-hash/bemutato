/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Szabásminta", href: "#szabasminta" },
    { label: "Lookbook", href: "#lookbook" },
    { label: "A mester", href: "#mester" },
    { label: "Méretvétel", href: "#meretvetel" },
    { label: "Szalon", href: "#szalon" }
  ],
  meta: {
    title: "A Kutyaszabó Kutyakozmetika – kutyakozmetika Kecskeméten",
    description: "Kutyakozmetika Kecskemét belvárosában, a Kőhíd utcában: fürdetés, ollós szőrformázás, fajtára szabott nyírás, kölyök első kozmetika. Időpontkérés telefonon vagy az oldalon."
  },
  brand: { name: "A Kutyaszabó", tag: "Kutyakozmetika · Kecskemét" },
  hero: {
    kicker: "Kutyakozmetika · Kecskemét, Kőhíd utca",
    title: "Ollóval szabott, *mesteri* frizurák",
    text: "Fürdetés, szárítás, kifésülés és kézi ollós szőrformázás – a fajtának és a gazdi kérésének megfelelően. Nyugodt, szépen berendezett szalonban, türelemmel.",
    btn: "Időpontot kérek",
    btn2: "Nézze meg a kutyikat",
    img: "assets/hero-uszkar.jpg",
    alt: "Frissen nyírt, ollóval formázott barack színű uszkár a kozmetikai asztalon",
    img2: "assets/hero-shihtzu.jpg",
    alt2: "Shih tzu a kozmetika előtt és után",
    rating: "4,8",
    ratingText: "Google-értékelés · 100% ajánlja a Facebookon"
  },
  offer: {
    kicker: "Szabásminta",
    title: "Amit a *szalonban* szabunk",
    intro: "Kistestű és nagytestű kutyákat is várunk – a frizurát mindig megbeszéljük a gazdival.",
    items: [
      { title: "Ollós szőrformázás", text: "Kézi ollóval formázott, fajtára szabott frizura – uszkár, bichon, maltipoo és társaik.", img: "assets/kutyik/uszkar-golden.jpg", alt: "Formázott fekete uszkár és egy golden retriever a szalonban" },
      { title: "Fürdetés és szárítás", text: "Kíméletes kutyasampon, alapos szárítás és kifésülés – nagytestű kutyáknak is.", img: "assets/kutyik/furdetes.jpg", alt: "Fehér svájci juhász a fürdetőkádban" },
      { title: "Fajtára szabott nyírás", text: "Spánielek, terrierek, spiccek: a fajtának megfelelő vagy a gazdi kérése szerinti forma.", img: "assets/kutyik/cocker.jpg", alt: "Frissen kozmetikázott cocker spániel az asztalon" },
      { title: "Karom, fül, kölyök első kozmetika", text: "Karomvágás, fültisztítás, és óvatos első alkalom a kölyköknek, hogy jó élmény legyen.", img: "assets/kutyik/pomeran.jpg", alt: "Pomerániai törpespicc a kozmetikai asztalon" }
    ]
  },
  about: {
    kicker: "A mester",
    title: "Ollóval, *mesterszinten*",
    text: "A Kutyaszabó Kecskemét belvárosában, a Kőhíd utcában várja a kutyusokat és gazdijaikat. Kutyakozmetikusunk ollós szőrformázásból mesteri szintű képzettséggel rendelkezik (Mastergroom of scissoring).",
    text2: "A szalon világos és nyugodt, minden kutyával annyi időt töltünk, amennyire szüksége van. Fontos nekünk, hogy jó élménnyel, szépen és boldogan menjenek haza.",
    img: "assets/szalon.jpg",
    alt: "A Kutyaszabó szalonja: kozmetikai asztalok, világos berendezés",
    facts: [
      { n: "4,8 ★", t: "Google-értékelés" },
      { n: "100%", t: "ajánlja a Facebookon" },
      { n: "Master", t: "groom of scissoring" }
    ]
  },
  gallery: {
    kicker: "Lookbook",
    title: "Ebben a *szezonban* szabtuk",
    intro: "Néhány vendégünk frissen a kozmetikából. Lapozza oldalra, és kattintson egy képre a nagyításhoz.",
    more: "Még több kutyi a Facebook-oldalunkon →",
    images: [
      { src: "assets/hero-uszkar.jpg", alt: "Barack színű uszkár ollós frizurával" },
      { src: "assets/kutyik/fekete-uszkar.jpg", alt: "Fekete uszkár show-frizurával a kozmetikai asztalon" },
      { src: "assets/kutyik/berni.jpg", alt: "Berni pásztorkutya a kozmetika után" },
      { src: "assets/kutyik/cocker.jpg", alt: "Cocker spániel frissen kozmetikázva" },
      { src: "assets/hero-shihtzu.jpg", alt: "Shih tzu előtte és utána" },
      { src: "assets/kutyik/pomeran.jpg", alt: "Pomerániai törpespicc formázott szőrrel" },
      { src: "assets/kutyik/uszkar-golden.jpg", alt: "Fekete uszkár és golden retriever" },
      { src: "assets/kutyik/furdetes.jpg", alt: "Fehér svájci juhász fürdetés közben" },
      { src: "assets/szalon.jpg", alt: "A szalon belülről" },
      { src: "assets/kutyik/uzlet.jpg", alt: "A Kutyaszabó bejárata a Kőhíd utcában" }
    ]
  },
  order: {
    kicker: "Méretvétel",
    title: "Így készül a *szabás*",
    intro: "Telefonon, e-mailben vagy az alábbi űrlapon kérhet időpontot.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg a kutya fajtáját, korát és hogy milyen kezelést, frizurát szeretne." },
      { title: "Időpontot egyeztetünk", text: "Visszajelzünk egy szabad időponttal." },
      { title: "Kozmetika", text: "Nyugodt környezetben, türelemmel dolgozunk a kutyán." },
      { title: "Hazaviheti", text: "Szólunk, amikor elkészült a kutyus." }
    ],
    tip: "Tipp: a hosszú szőrű fajtáknál 4–6 hetente érdemes visszajönni, így a frizura mindig rendezett marad."
  },
  visit: {
    kicker: "Szalon",
    title: "Kecskemét belvárosában *várjuk*",
    text: "Kérjük, érkezés előtt egyeztessen időpontot.",
    address: "6000 Kecskemét, Kőhíd u. 10.",
    hours: ["Kezelés: előre egyeztetett időpontban", "Időpontkérés telefonon, e-mailben vagy az oldalon"],
    mapq: "A Kutyaszabó Kutyakozmetika, Kecskemét, Kőhíd utca 10."
  },
  contact: {
    kicker: "Méretvétel",
    title: "Kérjen *időpontot* – előbb vegyük fel a méreteket",
    text: "Írja meg röviden a kutya adatait, és hamarosan visszajelzünk egy szabad időponttal.",
    phone: "+36 20 615 3552",
    email: "a.kutyaszabo@gmail.com",
    messenger: "",
    facebook: "https://www.facebook.com/profile.php?id=100079491008002"
  },
  footer: { text: "Kutyakozmetika Kecskemét belvárosában." }
};
