/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Tortatervező", href: "#tervezo" },
    { label: "Tortafal", href: "#tortafal" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Giovanni Cukrászat – formatorták és fagylalt Dabason",
    description: "Giovanni Cukrászat Dabason, a Gróf Vay Sándor utcában: egyedi formatorták születésnapra, ballagásra, esküvőre, sütemények és fagylalt."
  },
  hero: {
    kicker: "Dabas · Gróf Vay Sándor utca 26.",
    title: "Panda, kisautó vagy *háromszintes* esküvői?",
    text: "Formatortát sütünk bármilyen alkalomra – megmutatod, mit szeretnél, mi megcsináljuk. A pultban sütemény és fagylalt is vár.",
    btn: "Megtervezem a tortám",
    btn2: "Nézd a tortafalat",
    img1: "assets/kepek/panda.jpg",
    img2: "assets/kepek/eskuvo.jpg",
    img3: "assets/kepek/autos.jpg",
    stat: "209 Google-értékelés · 96% ajánlja a Facebookon"
  },
  plan: {
    kicker: "Tortatervező",
    title: "Mire *kell* a torta?",
    text: "Válaszd ki az alkalmat és a létszámot – megmondjuk, mekkora torta kell, és mutatunk hozzá egy korábbi munkánkat.",
    occasions: [
      { n: "Gyerekszülinap", src: "assets/kepek/panda.jpg", tip: "Állatos, autós, mesehős – formázott cukormasszával vagy ostyaképpel." },
      { n: "Felnőtt szülinap", src: "assets/kepek/kek.jpg", tip: "Elegáns színek, arany díszek, makron vagy friss gyümölcs a tetején." },
      { n: "Ballagás", src: "assets/kepek/ballagas.jpg", tip: "Cukorvirágok és ballagási kalap – a ballagó nevével is kérheted." },
      { n: "Esküvő", src: "assets/kepek/eskuvo.jpg", tip: "Emeletes torta rózsákkal – előtte gyere el kóstolni." },
      { n: "Valentin-nap", src: "assets/kepek/valentin.jpg", tip: "Szív alakú torta és kis desszertek, csak kettőtöknek." }
    ]
  },
  wall: {
    kicker: "Tortafal",
    title: "Ezeket *mi* sütöttük",
    items: [
      { src: "assets/kepek/panda.jpg", t: "Panda formatorta", c: "gyerek" },
      { src: "assets/kepek/autos.jpg", t: "Kisautós torta", c: "gyerek" },
      { src: "assets/kepek/autopalya.jpg", t: "Autópályás torta", c: "gyerek" },
      { src: "assets/kepek/macaron.jpg", t: "Rózsaszín makronos torta", c: "felnott" },
      { src: "assets/kepek/kek.jpg", t: "Éjkék torta arany gömbökkel", c: "felnott" },
      { src: "assets/kepek/arany.jpg", t: "Arany csorgatott torta", c: "felnott" },
      { src: "assets/kepek/bogyos.jpg", t: "Erdei gyümölcsös koszorútorta", c: "felnott" },
      { src: "assets/kepek/viragos.jpg", t: "Lila virágos torta", c: "unnep" },
      { src: "assets/kepek/ballagas.jpg", t: "Ballagási torta", c: "unnep" },
      { src: "assets/kepek/eskuvo.jpg", t: "Négyszintes esküvői torta", c: "unnep" },
      { src: "assets/kepek/valentin.jpg", t: "Valentin-napi szívek", c: "unnep" },
      { src: "assets/kepek/csokis.jpg", t: "Csokis torta metszete", c: "felnott" }
    ]
  },
  hours: {
    kicker: "Nyitvatartás",
    title: "Mikor *jöhetsz*?",
    week: [
      { d: "Hétfő", h: "zárva" },
      { d: "Kedd–csütörtök", h: "10–18" },
      { d: "Péntek–vasárnap", h: "9–18" }
    ],
    holiday: [
      { d: "Dec. 21. hétfő", h: "10–17" },
      { d: "Dec. 22–23.", h: "10–18" },
      { d: "Dec. 24. csütörtök", h: "8–13" },
      { d: "Dec. 25–27.", h: "zárva" },
      { d: "Dec. 28. hétfő", h: "10–17" },
      { d: "Dec. 29–30.", h: "10–18" },
      { d: "Dec. 31. csütörtök", h: "8–13" },
      { d: "Jan. 1–18.", h: "zárva" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Írd meg, *milyen* tortát szeretnél",
    address: "2370 Dabas, Gróf Vay Sándor utca 26.",
    phone: "(20) 289 2555",
    email: "giovannicukraszat@freemail.hu",
    facebook: "https://www.facebook.com/giovannicukraszat/",
    mapq: "Giovanni Cukrászat, Dabas, Gróf Vay Sándor utca 26"
  },
  footer: { text: "Formatorták, sütemények és fagylalt Dabason." }
};
