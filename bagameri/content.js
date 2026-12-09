/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Fagylalt", href: "#fagylalt" },
    { label: "Sütemények", href: "#sutemenyek" },
    { label: "Karácsonyi torta", href: "#torta" },
    { label: "Hol talál?", href: "#hol" }
  ],
  meta: {
    title: "Bagaméri Cukrászda – Kiskunfélegyháza, Kossuth Lajos utca",
    description: "Fagylalt, sütemények és torták Kiskunfélegyháza belvárosában, a Kossuth utcai teraszon. Minden nap 9–21 óráig. Karácsonyi tortarendelés."
  },
  brand: { name: "Bagaméri", tag: "Cukrászda · Kiskunfélegyháza" },
  hero: {
    kicker: "Kossuth Lajos utca 6.",
    title: "Egy gombóc *Félegyháza* szívében",
    text: "Kézzel készült fagylalt, friss sütemények és ünnepi torták a belváros boltíves házában – a teraszon vagy elvitelre, minden nap este 9-ig.",
    btn: "Karácsonyi tortát rendelek",
    btn2: "Mai fagyiízek",
    img: "assets/kepek/cegtabla-bejarat.jpg",
    alt: "A Bagaméri Cukrászda bejárata a cégtáblával",
    hours: "Minden nap 9:00–21:00",
    rating: "4,3 ★ · 88 Google-értékelés"
  },
  scoops: {
    kicker: "Fagylalt",
    title: "Állítsa össze a *tölcsérét*",
    intro: "Kattintson legfeljebb három ízre – így néz ki a tölcsére. (A kínálat naponta változik, a pultban mindig van meglepetés.)",
    flavors: [
      { name: "Barackos túrórudi", color: "#f6b98a" },
      { name: "Pisztácia–fehércsoki–málna", color: "#b9cf8c" },
      { name: "Vanília", color: "#f7e7b4" },
      { name: "Étcsokoládé", color: "#6b3d2a" },
      { name: "Puncs", color: "#f19bb0" },
      { name: "Citrom", color: "#f4e27a" },
      { name: "Eper", color: "#e5626f" },
      { name: "Mogyoró", color: "#b98a5c" }
    ],
    note: "Vendégeink kedvence a barackos túrórudi és a pisztáciás-fehércsokis-málnás."
  },
  cakes: {
    kicker: "Sütemények",
    title: "A vitrinből, *szeletre*",
    intro: "Nem a választék a legnagyobb, hanem a minőség – írják rólunk. Naponta frissen, baráti áron.",
    items: [
      { title: "Málnás mandulás", text: "Pirított mandulaszirommal borított krémes kis torta, tetején friss málnával.", img: "assets/kepek/malnas-mandulas-szelet.jpg", alt: "Málnás mandulás kis torta tányéron" },
      { title: "Csokoládé-kupola", text: "Fényes étcsokoládé-bevonat, alatta könnyű mousse és ropogós alap.", img: "assets/kepek/csokikupola.jpg", alt: "Csokoládés kupola sütemény" },
      { title: "Mousse-torták", text: "Fehércsokis-málnás és csokoládés mousse-torta, 12 szeletes méretben is.", img: "assets/kepek/mousse-tortak.jpg", alt: "Két mousse-torta málnával és csokoládéval" },
      { title: "Kávé mellé", text: "Latte macchiato, kávék és egy szelet sütemény a teraszon.", img: "assets/kepek/malnas-torta-kave.jpg", alt: "Két latte macchiato és málnás sütemények az asztalon" }
    ]
  },
  order: {
    kicker: "Karácsonyi tortarendelés",
    title: "Az ünnepi tortát *rendelje időben*",
    text: "Ne hagyja az utolsó pillanatra: írja meg, milyen tortát, hány szeletben és mikorra kér – visszajelzünk. Személyesen az üzletben vagy Messengeren is rendelhet.",
    steps: [
      { title: "Kiválasztja", text: "Ízt, méretet (pl. 8 vagy 12 szelet) és az átvétel napját." },
      { title: "Visszajelzünk", text: "Megerősítjük a rendelést és az árat." },
      { title: "Átveszi", text: "A Kossuth utcai cukrászdában, az ünnepek előtt." }
    ],
    deadline: "Karácsonyi tortát érdemes 3–4 nappal előre rendelni."
  },
  story: {
    kicker: "A név",
    title: "Bagaméri, a *fagylaltos*",
    text: "Félegyházán mindenki ismeri a nevet: Móra Ferenc Kincskereső kis ködmönjében Bagaméri a fagylaltos, akinek a kocsija köré a gyerekek gyűltek. Mi is ezt szeretnénk – hogy egy gombóc fagyiért vagy egy szelet tortáért jó legyen betérni.",
    img: "assets/kepek/boltives-ablakok.jpg",
    alt: "A cukrászda háza boltíves ablakokkal és terasszal"
  },
  visit: {
    kicker: "Hol talál?",
    title: "A Kossuth utcán, *teraszon*",
    address: "6100 Kiskunfélegyháza, Kossuth Lajos u. 6.",
    hours: [
      { d: "Hétfő–vasárnap", h: "9:00–21:00" }
    ],
    mapq: "Bagaméri Cukrászda, Kiskunfélegyháza, Kossuth Lajos u. 6"
  },
  gallery: {
    kicker: "Képek",
    title: "Vendégeink *fotóiból*",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/terasz-bejarat.jpg", alt: "Terasz a cukrászda előtt" },
      { src: "assets/kepek/malnas-mandulas-kozel.jpg", alt: "Málnás mandulás sütemény közelről" },
      { src: "assets/kepek/ernyos-bejarat.jpg", alt: "A bejárat a napellenzővel" },
      { src: "assets/kepek/csokikupola.jpg", alt: "Csokoládé-kupola" },
      { src: "assets/kepek/fagyikehely.jpg", alt: "Fagylaltkehely és sütemény a teraszon" },
      { src: "assets/kepek/malnas-torta-kave.jpg", alt: "Kávé és sütemény" }
    ]
  },
  contact: {
    phone: "+36 30 701 5077",
    phone2: "(06 76) 461 693",
    messenger: "https://m.me/bagamericuki",
    facebook: "https://www.facebook.com/bagamericuki"
  },
  footer: { text: "Fagylalt, sütemények és ünnepi torták Kiskunfélegyháza belvárosában." }
};
