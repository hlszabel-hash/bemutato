/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Szolgáltatások", href: "#kinalat" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Kutyik", href: "#tortak" },
    { label: "Időpontkérés", href: "#menete" },
    { label: "Szalon", href: "#uzlet" }
  ],
  meta: {
    title: "Mixi-Maxi Kutyakozmetika – kutyakozmetika Csepelen",
    description: "Fajtiszta és keverék kutyák teljes körű kozmetikai ellátása Budapest XXI. kerületben: fürdetés, nyírás, kölyök első kozmetikázás, karomvágás, fültisztítás. Időpont telefonon vagy az oldalon."
  },
  brand: { name: "Mixi-Maxi", tag: "Kutyakozmetika · Csepel" },
  hero: {
    kicker: "Kutyakozmetika · Budapest XXI. kerület",
    title: "Szép, tiszta és *boldog* kutyák",
    text: "Fajtiszta és keverék kutyák teljes körű kozmetikai ellátása – fürdetés, nyírás, karomvágás, fültisztítás. Kölyökkutyák első kozmetikázását is vállaljuk.",
    btn: "Időpontot kérek",
    btn2: "Nézze meg a kutyikat",
    img: "assets/hero-corgi.jpg",
    alt: "Frissen kozmetikázott, mosolygós corgi az asztalon",
    img2: "assets/hero-uszkar.jpg",
    alt2: "Vörös toy uszkár frissen nyírva",
    rating: "4,8",
    ratingText: "Google-értékelés · 98% ajánlja a Facebookon"
  },
  offer: {
    kicker: "Szolgáltatások",
    title: "Minden, amire a *kutyájának* szüksége van",
    intro: "Nyugodt, türelmes kezelés, a fajtának és a gazdi kérésének megfelelő frizurával.",
    items: [
      { title: "Teljes kozmetika", text: "Fürdetés, szárítás, kifésülés és nyírás – fajtatiszta és keverék kutyáknak.", img: "assets/kutyik/teljes-kozmetika.jpg", alt: "Frissen nyírt fekete uszkár keverék" },
      { title: "Kölyök első kozmetika", text: "Óvatos, játékos bemutatkozás, hogy a kölyöknek jó élmény legyen.", img: "assets/kutyik/kolyok.jpg", alt: "Fekete bolyhos kölyökkutya az asztalon" },
      { title: "Fajtára szabott nyírás", text: "A fajtának megfelelő vagy a gazdi kérése szerinti frizura.", img: "assets/kutyik/dalmata.jpg", alt: "Dalmata kutya a kozmetikában" },
      { title: "Karom, fül, bűzmirigy", text: "Karomvágás, fültisztítás és bűzmirigy-kezelés – külön is kérhető.", img: "assets/kutyik/mancs.jpg", alt: "Fekete kutya mancsot ad a kutyakozmetikusnak" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "Csepeli kutyakozmetika *szeretettel*",
    text: "A Mixi-Maxi Kutyakozmetika Csepelen, az Orion utcában várja a kutyusokat és gazdijaikat. Kutyakozmetikusunk Show Grooming mesterkurzuson is képezte magát.",
    text2: "Megújult szalonunkban minden vendég mancsnyoma felkerül a Tappancs-falra. Fontos nekünk, hogy a kutyák nyugodtan, jó élménnyel távozzanak.",
    img: "assets/kutyakozmetikus-westievel.jpg",
    alt: "A kutyakozmetikus egy frissen kozmetikázott west highland terrierrel",
    facts: [
      { n: "4,8 ★", t: "Google-értékelés" },
      { n: "98%", t: "ajánlja a Facebookon" },
      { n: "Mester", t: "kurzus: Show Grooming" }
    ]
  },
  gallery: {
    kicker: "Kutyik",
    title: "Frissen a *kozmetikából*",
    intro: "Néhány vendégünk a kezelés után. Kattintson egy képre a nagyításhoz.",
    more: "Még több kutyi a Facebook-oldalunkon →",
    images: [
      { src: "assets/kutyik/mopsz.jpg", alt: "Mopsz a kozmetikai asztalon" },
      { src: "assets/kutyik/west-highland.jpg", alt: "Frissen nyírt west highland terrier" },
      { src: "assets/kutyik/border-collie.jpg", alt: "Border collie a kozmetika után" },
      { src: "assets/kutyik/maltipoo.jpg", alt: "Krémszínű maltipoo frissen nyírva" },
      { src: "assets/kutyik/schnauzer.jpg", alt: "Törpe schnauzer szakállal" },
      { src: "assets/kutyik/shih-tzu.jpg", alt: "Fekete-fehér shih tzu" },
      { src: "assets/kutyik/pomeran.jpg", alt: "Fekete-cser pomerániai törpespicc" },
      { src: "assets/kutyik/fekete-bichon.jpg", alt: "Fekete göndör szőrű kutya kiöltött nyelvvel" },
      { src: "assets/kutyik/csoki-uszkar.jpg", alt: "Csokibarna uszkár" },
      { src: "assets/kutyik/yorkshire.jpg", alt: "Yorkshire terrier" },
      { src: "assets/kutyik/sarpei.jpg", alt: "Sarpei a kozmetikában" },
      { src: "assets/kutyik/malta-masnival.jpg", alt: "Fehér máltai selyemkutya rózsaszín nyakörvvel" },
      { src: "assets/kutyik/terrier-keverek.jpg", alt: "Terrier keverék frissen nyírva" },
      { src: "assets/kutyik/voros-uszkar.jpg", alt: "Vörös uszkár" },
      { src: "assets/kutyik/bolognese.jpg", alt: "Fehér bolognese" },
      { src: "assets/kutyik/toy-uszkar.jpg", alt: "Szürke toy uszkár" },
      { src: "assets/kutyik/yorki-mix.jpg", alt: "Barna yorki keverék" },
      { src: "assets/kutyik/barna-uszkar.jpg", alt: "Barna uszkár" },
      { src: "assets/kutyik/malta.jpg", alt: "Máltai selyemkutya" },
      { src: "assets/kutyik/maltipoo-voros.jpg", alt: "Vörös maltipoo" }
    ]
  },
  order: {
    kicker: "Időpontkérés",
    title: "Így kérhet *időpontot*",
    intro: "Telefonon, Messengeren vagy az alábbi űrlapon kérhet időpontot.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg a kutya fajtáját, korát és hogy milyen kezelést kér." },
      { title: "Időpontot egyeztetünk", text: "Visszajelzünk egy szabad időponttal." },
      { title: "Kozmetika", text: "Nyugodt környezetben, türelemmel kezeljük a kutyát." },
      { title: "Hazaviheti", text: "Telefonon szólunk, amikor elkészült a kutyus." }
    ],
    tip: "Tipp: kölyökkutyát érdemes már fiatalon elhozni egy rövid, első kozmetikára, hogy megszokja."
  },
  visit: {
    kicker: "Szalon",
    title: "Csepelen, az Orion utcában *várjuk*",
    text: "Kérjük, érkezés előtt egyeztessen időpontot.",
    address: "1214 Budapest, Orion u. 17.",
    hours: ["Kezelés: előre egyeztetett időpontban", "Időpontkérés telefonon, Messengeren vagy az oldalon"],
    mapq: "Mixi-Maxi Kutyakozmetika, Budapest, Orion utca 17."
  },
  contact: {
    kicker: "Időpontkérés",
    title: "Kérjen *időpontot*",
    text: "Írja meg röviden a kutya adatait, és hamarosan visszajelzünk egy szabad időponttal.",
    phone: "+36 70 774 6022",
    email: "",
    messenger: "https://m.me/MixiMaxikutyakozmetika",
    facebook: "https://www.facebook.com/MixiMaxikutyakozmetika"
  },
  footer: { text: "Kutyakozmetika Csepelen, Budapest XXI. kerület." }
};
