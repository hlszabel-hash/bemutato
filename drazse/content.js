/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Napszakok", href: "#napszak" },
    { label: "Kínálat", href: "#kinalat" },
    { label: "Kert", href: "#kert" },
    { label: "Képek", href: "#kepek" },
    { label: "Elérhetőség", href: "#kapcsolat" }
  ],
  meta: {
    title: "Drazsé Cukrászda és Falatozó – Ráckeve, Kossuth Lajos u. 13.",
    description: "Ráckeve szívében: sütemények, torták, fagylalt, kávé és helyben készített ételek reggel fél héttől. Kert játszóval, rendelés előre."
  },
  hero: {
    kicker: "Ráckeve szívében · Kossuth Lajos u. 13.",
    title: "Reggel kávé, délben *falatozó*, délután süti.",
    text: "Finom süteményekkel és helyben készített ételekkel várunk – hétköznap már fél hétkor nyitunk. A hátsó kertben a gyerekeknek is van hely.",
    btn: "Mi van most?",
    btn2: "Rendelek előre"
  },
  slots: {
    kicker: "Napszak-választó",
    title: "Mikor jössz *be*?",
    text: "Húzd a csúszkát az időpontra, és megmutatjuk, mire számíthatsz akkor nálunk.",
    items: [
      { from: 6.5, h: "Reggeli kávé", p: "Kávé, kakaó és friss sütemény munkába menet. Egy szelet a vitrinből, és már indulhatsz is.", src: "assets/kepek/vitrin.jpg" },
      { from: 11, h: "Falatozó", p: "Helyben készített ételek – tálak, egytálételek, ünnepekre hidegtál előrendelésre.", src: "assets/kepek/tal.jpg" },
      { from: 14, h: "Süti és fagyi", p: "Délutánra kerek a nap: torta szeletre, fagylalt, jegeskávé a teraszon.", src: "assets/kepek/fagyi.jpg" },
      { from: 17, h: "Torta elvitelre", p: "Hazafelé felkapod a tortát vagy a süteményes dobozt, amit napközben megrendeltél.", src: "assets/kepek/szelet.jpg" }
    ],
    note: "A demóban a napszakok kínálata példa – a pontos napi választékot a Facebookon posztoljuk."
  },
  offer: {
    kicker: "Kínálat",
    title: "Három *pult*, egy hely",
    items: [
      { h: "Sütemények, torták", p: "Klasszikusok és szezonális szeletek, egész torta rendelésre születésnapra, ünnepre.", src: "assets/kepek/suti-kave.jpg" },
      { h: "Fagylalt és jeges italok", p: "Gombócok a hűtőpultból, frappé és jegeskávé tejszínhabbal.", src: "assets/kepek/frappe.jpg" },
      { h: "Falatozó", p: "Helyben készített ételek – kérdezd meg, mi a mai, vagy rendelj tálat előre.", src: "assets/kepek/tal.jpg" }
    ]
  },
  garden: {
    kicker: "A hátsó kert",
    title: "Míg ti kávéztok, ők *homokoznak*.",
    text: "Az udvarban asztalok, napernyők, szélforgók és játszósarok csúszdával. Nyáron a legkedveltebb helyünk.",
    src: "assets/kepek/kert.jpg"
  },
  gallery: {
    kicker: "Képek",
    title: "Nézz *körül*",
    items: [
      { src: "assets/kepek/homlokzat.jpg", t: "A bejárat a Kossuth Lajos utcán" },
      { src: "assets/kepek/belso.jpg", t: "Bent, a növények között" },
      { src: "assets/kepek/ablak.jpg", t: "Asztal az ablaknál" },
      { src: "assets/kepek/fal.jpg", t: "Az udvari fal" },
      { src: "assets/kepek/szelet.jpg", t: "Egy szelet a vitrinből" }
    ]
  },
  contact: {
    kicker: "Elérhetőség",
    title: "Gyertek be, vagy *rendeljetek* előre!",
    text: "Tortát, süteményes tálat, hidegtálat előre is kérhettek – visszaírunk vagy visszahívunk.",
    address: "2300 Ráckeve, Kossuth Lajos u. 13.",
    phone: "+36 70 584 5137",
    email: "schvarcz.annamaria@gmail.com",
    hours: "H–P 6:30–19 · Szo 8–19 · V 9–18",
    facebook: "https://www.facebook.com/people/Drazs%C3%A9-Cukr%C3%A1szda-%C3%A9s-Falatoz%C3%B3/61565514365747/",
    mapq: "Drazsé Cukrászda és Falatozó, Ráckeve, Kossuth Lajos u. 13"
  },
  footer: { text: "Sütemények, fagylalt és helyben készített ételek Ráckeve szívében." }
};
