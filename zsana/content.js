/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kezelések", href: "#kezelesek" },
    { label: "Fogtisztítás", href: "#fogtisztitas" },
    { label: "Képek", href: "#kepek" },
    { label: "Időpont", href: "#idopont" }
  ],
  teeth: {
    kicker: "Ultrahangos fogtisztítás",
    title: "Friss lehelet, *altatás nélkül*",
    text: "A fogkő nemcsak csúnya: kellemetlen szagot és ínygyulladást is okozhat. Az ultrahangos fogkőeltávolítás kíméletes, a kutya ébren, nyugodt környezetben kapja.",
    faq: [
      { q: "Kell hozzá altatás?", a: "Nem. Az ultrahangos fogtisztítás altatás nélkül történik, türelemmel és sok pihenővel." },
      { q: "Milyen gyakran érdemes?", a: "A fogkő mennyiségétől függ – az első alkalom után megbeszéljük, mikor érdemes visszajönni." },
      { q: "Kérhető a kozmetikával együtt?", a: "Igen, egy alkalommal is megoldható. Időpontkéréskor jelezze." }
    ]
  },
  meta: {
    title: "Zsana Kutyakozmetika – kutyakozmetika Kecskeméten",
    description: "Teljes körű kutyakozmetika Kecskeméten, a Hornyik János körúton: fürdetés, nyírás, trimmelés, ultrahangos fogtisztítás, nevelési tanácsadás – cicáknak és nyusziknak is. Időpontkérés telefonon vagy az oldalon."
  },
  brand: { name: "Zsana", tag: "Kutyakozmetika · Kecskemét" },
  hero: {
    kicker: "Kutyakozmetika · Kecskemét, Hornyik János körút",
    title: "Tiszta bunda, *nyugodt* kutya",
    text: "Teljes körű kutyakozmetika, ultrahangos fogtisztítás és nevelési tanácsadás egy helyen. Cicákat és nyuszikat is szeretettel várok.",
    btn: "Időpontot kérek",
    btn2: "Nézze meg a kutyikat",
    img: "assets/hero-cavalier.jpg",
    alt: "Cavalier king charles spániel piros gömbök között a kozmetika után",
    img2: "assets/hero-malta.jpg",
    alt2: "Frissen nyírt fehér máltai selyemkutya",
    rating: "5,0",
    ratingText: "Google-értékelés · 100% ajánlja a Facebookon"
  },
  offer: {
    kicker: "Szolgáltatások",
    title: "Minden, amire a *kedvencének* szüksége van",
    intro: "Kistestű és nagytestű kutyáknak, cicáknak és nyusziknak – türelemmel, a gazdi kérése szerint.",
    items: [
      { title: "Teljes körű kozmetika", text: "Fürdetés, szárítás, kifésülés, nyírás vagy trimmelés – fajtatiszta és keverék kutyáknak.", img: "assets/kutyik/golden.jpg", alt: "Golden retriever a kozmetikai asztalon" },
      { title: "Ultrahangos fogtisztítás", text: "Kíméletes, altatás nélküli fogkőeltávolítás – a friss lehelet és az egészséges fogak miatt.", img: "assets/kutyik/cocker.jpg", alt: "Fekete-fehér cocker spániel pihen a kozmetika után" },
      { title: "Cica- és nyuszikozmetika", text: "Fésülés, csomóbontás, karomvágás – a kisebb kedvenceknek is.", img: "assets/kutyik/terrier.jpg", alt: "Nyelvét kiöltő terrier keverék frissen kozmetikázva" },
      { title: "Nevelési tanácsadás", text: "Hasznos tanácsok a mindennapokhoz: kölyöknevelés, póráz, kozmetikához szoktatás.", img: "assets/kutyik/border-collie.jpg", alt: "Border collie ül a rózsaszín törölközőn" }
    ]
  },
  about: {
    kicker: "Rólam",
    title: "Zsana vagyok, és *minden, ami kutya*",
    text: "A Zsana Kutyakozmetika Kecskeméten, a Hornyik János körúton várja a kutyusokat, cicákat és nyuszikat. A kozmetika mellett ultrahangos fogtisztítást és nevelési tanácsadást is vállalok.",
    text2: "Nálam minden kedvenc annyi időt kap, amennyire szüksége van. Fontos, hogy nyugodtan, jó élménnyel és szépen menjen haza – a gazdik visszajelzései szerint ez sikerül.",
    img: "assets/zsana.jpg",
    alt: "Zsana egy frissen fürdetett kutyával",
    facts: [
      { n: "5,0 ★", t: "Google-értékelés" },
      { n: "100%", t: "ajánlja a Facebookon" },
      { n: "Kutya, cica", t: "és nyuszi is" }
    ]
  },
  gallery: {
    kicker: "Kutyik",
    title: "Frissen a *kozmetikából*",
    intro: "Néhány vendégem a kezelés után. Kattintson egy képre a nagyításhoz.",
    more: "Még több kutyi a Facebook-oldalamon →",
    images: [
      { src: "assets/hero-cavalier.jpg", alt: "Cavalier king charles spániel" },
      { src: "assets/kutyik/cockerek.jpg", alt: "Két angol cocker spániel a kozmetika után" },
      { src: "assets/kutyik/nemetjuhasz.jpg", alt: "Német juhászkutya az asztalon" },
      { src: "assets/hero-malta.jpg", alt: "Fehér máltai selyemkutya" },
      { src: "assets/kutyik/cavalier-voros.jpg", alt: "Vörös cavalier king charles spániel" },
      { src: "assets/kutyik/golden.jpg", alt: "Golden retriever kozmetika közben" },
      { src: "assets/kutyik/border-collie.jpg", alt: "Border collie" },
      { src: "assets/kutyik/cocker.jpg", alt: "Fekete-fehér cocker spániel" },
      { src: "assets/kutyik/terrier.jpg", alt: "Terrier keverék" }
    ]
  },
  order: {
    kicker: "Időpontkérés",
    title: "Így kérhet *időpontot*",
    intro: "Telefonon, Messengeren vagy az alábbi űrlapon kérhet időpontot.",
    steps: [
      { title: "Megkeres", text: "Írja meg a kedvenc fajtáját, korát és hogy milyen kezelést kér." },
      { title: "Időpontot egyeztetünk", text: "Visszajelzek egy szabad időponttal." },
      { title: "Kozmetika", text: "Nyugodt környezetben, türelemmel dolgozom." },
      { title: "Hazaviheti", text: "Szólok, amikor elkészült a kedvenc." }
    ],
    tip: "Tipp: a fogtisztítás és a kozmetika egy alkalommal is kérhető – így kevesebb az izgalom a kutyának."
  },
  visit: {
    kicker: "Szalon",
    title: "Kecskeméten, a Hornyik János körúton *várom*",
    text: "Kérem, érkezés előtt egyeztessen időpontot.",
    address: "6000 Kecskemét, Hornyik János krt. 4.",
    hours: ["Kezelés: előre egyeztetett időpontban", "Időpontkérés telefonon, Messengeren vagy az oldalon"],
    mapq: "Zsana Kutyakozmetika, Kecskemét, Hornyik János körút 4."
  },
  contact: {
    kicker: "Időpontkérés",
    title: "Kérjen *időpontot*",
    text: "Írja meg röviden a kedvence adatait, és hamarosan visszajelzek egy szabad időponttal.",
    phone: "+36 30 622 0900",
    email: "",
    messenger: "https://m.me/zsanakutyakozmetika",
    facebook: "https://www.facebook.com/zsanakutyakozmetika"
  },
  footer: { text: "Kutyakozmetika, fogtisztítás és nevelési tanácsadás Kecskeméten." }
};
