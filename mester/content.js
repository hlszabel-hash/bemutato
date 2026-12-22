/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Heti menü", href: "#menu" },
    { label: "Étterem", href: "#etterem" },
    { label: "Cukrászda", href: "#cukraszda" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Mester Étterem & Cukrászda – Marcali, Rákóczi u. 2–4.",
    description: "Mester Étterem és Cukrászda Marcaliban: heti menü 2500 Ft (helyben, elvitelre, városon belüli kiszállítással), à la carte, helyben készült sütemények, kézműves fagylalt, tortarendelés."
  },
  hero: {
    kicker: "Marcali · Rákóczi u. 2–4.",
    title: "Ebéd *és* desszert, egy helyen",
    text: "Hétköznap menü 2500 Ft-ért – helyben, elvitelre, vagy kiszállítva 11 órától. Utána egy szelet a cukrászpultból.",
    left: { t: "Étterem", s: "Heti menü · à la carte", src: "assets/kepek/steak.jpg", href: "#menu" },
    right: { t: "Cukrászda", s: "Sütemény · fagyi · torta", src: "assets/kepek/vitrin.jpg", href: "#cukraszda" }
  },
  weekly: {
    kicker: "Heti menü",
    title: "Mi lesz *ma* ebédre?",
    range: "2026. 12. 21–23.",
    price: "2500 Ft",
    note: "Helyben, elvitelre és városon belüli kiszállítással is 2500 Ft. Kiszállítás 11.00 órától. Bankkártyával és Széchenyi-kártyával is fizethet.",
    days: [
      { d: "Hétfő", soup: "Májgombóc leves", main: "Rántott szelet rizzsel" },
      { d: "Kedd", soup: "Zöldségleves csirkeaprólékkal", main: "Vagdalt rizzsel, franciasalátával" },
      { d: "Szerda", soup: "Erőleves", main: "Roston csirke hasábburgonyával" }
    ]
  },
  kitchen: {
    kicker: "Étterem",
    title: "À la carte, *szépen* tálalva",
    text: "Kacsa, steak, hal, tészta, pizza, hamburger – és nyáron a teraszon, a sétálóutcán.",
    items: [
      { src: "assets/kepek/kacsa-tanyer.jpg", t: "Kacsamell, céklás köret" },
      { src: "assets/kepek/steak.jpg", t: "Steak grillzöldséggel" },
      { src: "assets/kepek/hal.jpg", t: "Hal pirított gombával" },
      { src: "assets/kepek/teszta.jpg", t: "Carbonara" },
      { src: "assets/kepek/pizza.jpg", t: "Pizza" },
      { src: "assets/kepek/leves.jpg", t: "Krémleves grissinivel" }
    ]
  },
  sweets: {
    kicker: "Cukrászda",
    title: "Helyben készült *sütik*",
    text: "Krémesek, torták, mézeskalács, kézműves fagylalt – a pultból válogatva vagy tortát előre rendelve.",
    items: [
      { src: "assets/kepek/vitrin.jpg", t: "A sütemény-vitrin" },
      { src: "assets/kepek/pult1.jpg", t: "Torták és szeletek" },
      { src: "assets/kepek/pult2.jpg", t: "A pult" },
      { src: "assets/kepek/mezeskalacs-haz.jpg", t: "Mézeskalács ház" },
      { src: "assets/kepek/fagyi.jpg", t: "Kézműves fagylalt tölcsérben" },
      { src: "assets/kepek/limonade.jpg", t: "Házi limonádé" }
    ]
  },
  contact: {
    kicker: "Rendelés & elérhetőség",
    title: "Hívjon, *vagy* írjon!",
    address: "8700 Marcali, Rákóczi u. 2–4.",
    phone: "+36 30 212 6004",
    email: "mestercukraszda@gmail.com",
    facebook: "https://www.facebook.com/mesteretterem",
    mapq: "Mester Étterem Cukrászda, Marcali, Rákóczi u. 2",
    img: "assets/kepek/terasz.jpg"
  },
  footer: { text: "Heti menü, à la carte és cukrászda Marcali belvárosában." }
};
