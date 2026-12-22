/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Napi ajánlat", href: "#ajanlat" },
    { label: "Torták", href: "#tortak" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Török Cukrászda – Fehérgyarmat",
    description: "Török Cukrászda Fehérgyarmaton: friss sütemények, mignonok, nosztalgia krémes, azonnal vihető 10 szeletes torták. Félretétel telefonon vagy üzenetben."
  },
  hero: {
    kicker: "Fehérgyarmat · Bocskai u. 2.",
    title: "Friss, *krémes*, szeretettel",
    text: "Friss, ízletes süteményekkel, krémes finomságokkal és sok szeretettel készülünk Nektek – a pultban mindig van azonnal vihető torta is.",
    btn: "Mi van ma a pultban?",
    btn2: "Félretételt kérek",
    img: "assets/kepek/uzlet.jpg",
    board: ["Mákos Marci", "Csoki mignon", "Rákóczi túrós", "Marlenka", "Somlói kocka", "Málnás rizs"]
  },
  today: {
    kicker: "Napi ajánlat",
    title: "Tegyük *félre* nektek?",
    text: "Jelöld be, mit kérnél, és mi félretesszük, amíg érte jössz. (A kínálat naponta változik – a Facebookon mindig kiírjuk.)",
    groups: [
      { n: "Sütemények", items: ["Mákos Marci", "Csoki mignon", "Citrom mignon", "Puncs mignon", "Rákóczi túrós", "Marlenka", "Somlói kocka", "Málnás rizs", "Nosztalgia krémes", "Csokis nosztalgia krémes"] },
      { n: "Azonnal vihető torták (10 szeletes)", items: ["Csoki torta", "Gyarmati krémes torta", "Kinder maxi torta"] }
    ]
  },
  cakes: {
    kicker: "A pultból",
    title: "Szeletre *vagy* egészben",
    items: [
      { src: "assets/kepek/tortaszelet.jpg", t: "Krémes tortaszelet" },
      { src: "assets/kepek/ket-szelet.jpg", t: "Málnás és csokis szelet" },
      { src: "assets/kepek/suti-kave.jpg", t: "Sütemény és kávé" },
      { src: "assets/kepek/terasz-suti.jpg", t: "A teraszon" },
      { src: "assets/kepek/vitrin.jpg", t: "A vitrin" },
      { src: "assets/kepek/belso.jpg", t: "A cukrászda belülről" }
    ]
  },
  hours: {
    kicker: "Ünnepi nyitvatartás",
    title: "Téli *szünet*",
    items: [
      { d: "December 23.", h: "8:00–19:00" },
      { d: "December 24. – január 13.", h: "zárva" },
      { d: "Nyitás", h: "január 14." }
    ],
    wish: "Kellemes ünnepeket kívánunk minden kedves vendégünknek!"
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Hívjatok, *vagy* írjatok!",
    address: "4900 Fehérgyarmat, Bocskai u. 2.",
    phone: "+36 70 374 2288",
    facebook: "https://www.facebook.com/p/T%C3%B6r%C3%B6k-Cukr%C3%A1szda-Feh%C3%A9rgyarmat-100067077003981/",
    mapq: "Török Cukrászda, Fehérgyarmat, Bocskai u. 2",
    img: "assets/kepek/epulet-rajz.jpg"
  },
  footer: { text: "Sütemények és torták Fehérgyarmaton." }
};
