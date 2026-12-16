/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Édes vagy sós", href: "#kinalat" },
    { label: "Rétesek", href: "#retes" },
    { label: "Kiszállítás", href: "#kiszallitas" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Ínyenc Cukrászda és Büfé – Mosonmagyaróvár, Kossuth Lajos u. 75.",
    description: "Rétesek, isler, linzer, torták és házias büféételek a hét minden napján 10–20 óráig, kiszállítással Mosonmagyaróváron."
  },
  brand: { name: "Ínyenc", tag: "Cukrászda és Büfé" },
  hero: {
    kicker: "Mosonmagyaróvár · a hét minden napján 10–20",
    title: "Édes *és* sós, egy helyen",
    text: "Reggel rétes és isler, délben rántott hús fűszeres burgonyával, délután egy szelet torta. Helyben, elvitelre vagy kiszállítva.",
    btn: "Rendelek",
    btn2: "Mit kérjek?",
    ribbon: [
      { src: "assets/kepek/karacsonyi-isler.jpg", alt: "Fehér mázas, színes cukorszórással díszített isler" },
      { src: "assets/kepek/rantott-hus-menu.jpg", alt: "Rántott hús hasábburgonyával és salátával" },
      { src: "assets/kepek/makos-csiga.jpg", alt: "Porcukros mákos csiga" },
      { src: "assets/kepek/retes-szelet.jpg", alt: "Almás rétes szelet tányéron" },
      { src: "assets/kepek/linzer-kozel.jpg", alt: "Virág alakú lekváros linzerek" },
      { src: "assets/kepek/kremes-szelet.jpg", alt: "Rétegezett krémes szelet" },
      { src: "assets/kepek/pogacsa.jpg", alt: "Frissen sült sajtos pogácsák" }
    ],
    stat: "4,5 ★ · 228 Google-vélemény · 6100 követő"
  },
  offer: {
    kicker: "A kínálat",
    title: "Mire *van* most kedve?",
    tabs: ["Édes", "Sós"],
    sweet: [
      { src: "assets/kepek/isler.jpg", t: "Isler", d: "Csokis vagy fehér mázzal, ünnepkor szórással" },
      { src: "assets/kepek/linzer.jpg", t: "Lekváros linzer", d: "Virág és szív alakban, házi lekvárral" },
      { src: "assets/kepek/kremes-szelet.jpg", t: "Krémes szeletek", d: "Hólabda, mint a nagymamáé – mondják a vendégek" },
      { src: "assets/kepek/torta.jpg", t: "Torták", d: "Egészben is, rendelésre felirattal" },
      { src: "assets/kepek/makos-csiga.jpg", t: "Mákos csiga", d: "Kelt tészta, sok mák, porcukor" },
      { src: "assets/kepek/linzer-racs.jpg", t: "Linzer rácsos", d: "Tálcán, rendezvényre is" }
    ],
    salty: [
      { src: "assets/kepek/rantott-hus-menu.jpg", t: "Rántott hús", d: "Fűszeres burgonyával, vegyes salátával – bőséges adag" },
      { src: "assets/kepek/pogacsa.jpg", t: "Sajtos pogácsa", d: "Reggelente frissen, kávé mellé" },
      { src: "assets/kepek/sos-rud.jpg", t: "Sós rudak, tálcás", d: "Rendezvényre, irodába" }
    ]
  },
  strudel: {
    kicker: "Rétesek",
    title: "Újra itt a *meggyes-mákos*",
    text: "Kézzel húzott réteslap, sok töltelék. Hétről hétre változik, mi van a pultban – egész tálcát előre is lefoglalhat.",
    kinds: ["Meggyes", "Meggyes-mákos", "Almás", "Erdei gyümölcsös", "Túrós", "Káposztás"],
    images: [
      { src: "assets/kepek/retes-tepsi.jpg", alt: "Frissen sült rétes a tepsiben" },
      { src: "assets/kepek/erdei-retes.jpg", alt: "Porcukros erdei gyümölcsös rétes a pultban" },
      { src: "assets/kepek/almas-retes.jpg", alt: "Almás rétes mintás tányéron" }
    ]
  },
  delivery: {
    kicker: "Kiszállítás",
    title: "Ebédet *és* süteményt is visszük",
    text: "A hét minden napján 10 és 20 óra között Mosonmagyaróváron belül házhoz szállítunk. Hívjon, vagy adja le itt a rendelést.",
    steps: ["Kiválasztja", "Elküldi vagy felhív", "Visszaigazoljuk az időpontot", "Visszük, melegen"]
  },
  place: {
    images: [
      { src: "assets/kepek/pult.jpg", alt: "A cukrászda pultja és vitrinje" },
      { src: "assets/kepek/asztalok.jpg", alt: "Felújított vendégtér fehér székekkel" }
    ],
    text: "2024-ben felújítottuk a vendégteret – üljön be nyugodtan."
  },
  reviews: {
    items: [
      { q: "Rántott húst kértünk fűszeres burgonyával, vegyes salátával. Kedves, gyors kiszolgálás, friss, finom és bőséges adagot kaptunk baráti áron.", who: "Éva, Google" },
      { q: "Az itt kapható hólabda ugyanolyan jó, mint amit a nagyszüleim készítettek, és a hamburgerük nagyon finom.", who: "Szabolcs, Google" },
      { q: "Egy hosszú nap után olyan jól esett a rántott húsos menü. Felújították a helyiséget, szép lett.", who: "Google-vélemény" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Elvitelre, *kiszállítva*, tortának",
    text: "Írja meg, mit, mikorra és hova kér – visszahívjuk, és megerősítjük.",
    tip: "Tortát és tálcás rétest egy-két nappal előbb kérjük."
  },
  contact: {
    address: "9200 Mosonmagyaróvár, Kossuth Lajos u. 75.",
    phone: "06 96 207 519",
    email: "inyenccuki@gmail.com",
    hours: "A hét minden napján 10:00–20:00",
    facebook: "https://www.facebook.com/profile.php?id=100064650281459",
    instagram: "https://www.instagram.com/inyenccuki/",
    mapq: "Ínyenc Cukrászda és Büfé, Mosonmagyaróvár, Kossuth Lajos u. 75"
  },
  footer: { text: "Cukrászda és büfé Mosonmagyaróváron – édes és sós, minden nap." }
};
