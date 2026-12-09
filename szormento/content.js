/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Szolgáltatások", href: "#szolgaltatasok" },
    { label: "Rólam", href: "#rolam" },
    { label: "Képek", href: "#kepek" },
    { label: "Időpont", href: "#idopont" },
    { label: "Szalon", href: "#szalon" }
  ],
  meta: {
    title: "Szőrmentő kutya-cica kozmetika – Budapest VIII., Horváth Mihály tér",
    description: "Kutya-, cica- és kisállatkozmetika Budapest VIII. kerületében, a Horváth Mihály téren: fürdetés, nyírás, trimmelés, karomvágás. Hétköznap 10–18-ig, bejelentkezés alapján. Időpontkérés az oldalon."
  },
  brand: { name: "Szőrmentő", tag: "Kutya-, cica- és kisállatkozmetika · Budapest VIII." },
  hero: {
    kicker: "Kisállatkozmetika · Horváth Mihály tér",
    title: "„A tisztaság nem puszta *formaság*”",
    text: "Kutyák, cicák és kisállatok kozmetikája a VIII. kerületben, közel két évtizede. Fürdetés, nyírás, trimmelés, karomvágás – nyugodtan, türelemmel.",
    btn: "Időpontot kérek",
    btn2: "Képek a szalonból",
    img: "assets/hero-ausztral.jpg",
    alt: "Kék merle ausztrál juhász frissen kozmetikázva a szalonban",
    img2: "assets/hero-golden-asztalon.jpg",
    alt2: "Golden retriever a kozmetikai asztalon",
    rating: "4,7",
    ratingText: "83 Google-értékelés alapján"
  },
  offer: {
    kicker: "Szolgáltatások",
    title: "Kutyának, *cicának*, kisállatnak",
    intro: "Kistestű és nagytestű kutyák, rövid és hosszú szőrű cicák, nyuszik és más kisállatok is jöhetnek.",
    items: [
      { title: "Fürdetés", text: "Alapos, kíméletes fürdetés a szőrtípusnak megfelelő samponnal.", img: "assets/kutyik/furdetes.jpg", alt: "Fekete labrador fürdetés közben" },
      { title: "Szárítás és kifésülés", text: "Szárítás, aljszőrzet-kifésülés, csomóbontás – vedléskor különösen hasznos.", img: "assets/kutyik/szaritas.jpg", alt: "Fekete kutya szárítás közben" },
      { title: "Nyírás, trimmelés", text: "Fajtára szabott vagy a gazdi kérése szerinti frizura.", img: "assets/hero-golden-asztalon.jpg", alt: "Golden retriever az asztalon kozmetika közben" },
      { title: "Cica- és kisállatkozmetika", text: "Fésülés, nyírás, karomvágás cicáknak, nyusziknak és más kisállatoknak.", img: "assets/kutyik/ausztral-oldalrol.jpg", alt: "Ausztrál juhász a szalonban" }
    ]
  },
  about: {
    kicker: "Rólam",
    title: "Fróman Zoltán, *Szőrmentő*",
    text: "A Szőrmentő közel két évtizede várja a kutyákat, cicákat és kisállatokat a VIII. kerületi Horváth Mihály téren. Egy baráti beszélgetésből indult, és azóta is ugyanazzal a gondossággal dolgozom. Hétköznap 10 és 18 óra között, bejelentkezés alapján várom a kedvenceket.",
    text2: "„Mert a tisztaság, nem puszta formaság, e nélkül nincsen makulátlan boldogság.”",
    img: "assets/hero-golden-asztalon.jpg",
    alt: "Golden retriever a kozmetikai asztalon a szalonban",
    facts: [
      { n: "4,7 ★", t: "Google-értékelés" },
      { n: "~20 év", t: "a Horváth Mihály téren" },
      { n: "Kutya, cica", t: "és kisállat is" }
    ]
  },
  gallery: {
    kicker: "Képek",
    title: "A *szalonból*",
    intro: "Néhány pillanat a kozmetikából. Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalamon →",
    images: [
      { src: "assets/hero-ausztral.jpg", alt: "Ausztrál juhász" },
      { src: "assets/hero-golden-asztalon.jpg", alt: "Golden retriever az asztalon" },
      { src: "assets/kutyik/furdetes.jpg", alt: "Labrador fürdetés közben" },
      { src: "assets/kutyik/ausztral-oldalrol.jpg", alt: "Ausztrál juhász oldalról" },
      { src: "assets/kutyik/szaritas.jpg", alt: "Szárítás a szalonban" }
    ]
  },
  order: {
    kicker: "Időpontkérés",
    title: "Így kérhet *időpontot*",
    intro: "Telefonon, e-mailben vagy az alábbi űrlapon kérhet időpontot.",
    steps: [
      { title: "Megkeres", text: "Írja meg, milyen állatról van szó (fajta, kor) és milyen kezelést kér." },
      { title: "Időpontot egyeztetünk", text: "Visszajelzek egy szabad időponttal." },
      { title: "Kozmetika", text: "Nyugodt környezetben, türelemmel dolgozom." },
      { title: "Hazaviheti", text: "Szólok, amikor elkészült a kedvenc." }
    ],
    tip: "Tipp: vedlési időszakban (tavasszal, ősszel) érdemes előre bejelentkezni."
  },
  visit: {
    kicker: "Szalon",
    title: "A Horváth Mihály téren *várom*",
    text: "Budapest VIII. kerület, Józsefváros. Bejelentkezés alapján.",
    address: "1082 Budapest, Horváth Mihály tér 2.",
    hours: ["Hétfő–péntek: 10:00–18:00", "Bejelentkezés alapján, a nyitvatartás változhat"],
    mapq: "Szőrmentő kutya-cica kozmetika, Budapest, Horváth Mihály tér 2."
  },
  contact: {
    kicker: "Időpontkérés",
    title: "Kérjen *időpontot*",
    text: "Írja meg röviden a kedvence adatait, és hamarosan visszajelzek egy szabad időponttal.",
    phone: "+36 30 973 7868",
    email: "szormento@gmail.com",
    messenger: "",
    facebook: "https://www.facebook.com/100063519312693/"
  },
  footer: { text: "Kutya-, cica- és kisállatkozmetika a Horváth Mihály téren." }
};
