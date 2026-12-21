/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Karácsony", href: "#karacsony" },
    { label: "Fagyibár", href: "#fagyibar" },
    { label: "Torták", href: "#tortak" },
    { label: "Kávé & desszert", href: "#kave" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Poncsák Cukrászda – Kisvárda, Mártírok útja 2.",
    description: "Poncsák Cukrászda Kisvárdán: karácsonyi desszertválogatás, fagyibár és design fagyitorták, egyedi torták, kávé, bubi gofri."
  },
  hero: {
    kicker: "Kisvárda · Mártírok útja 2.",
    title: "Ahol a *desszert* is ünnepel",
    text: "Angyalszárnyak, fényfüzérek, hópehely-mousse és 3 féle bubi gofri. Gyere be egy kávéra – vagy rendeld meg az ünnepi asztalra.",
    btn: "Karácsonyi doboz",
    btn2: "Fagyitortát tervezek",
    img1: "assets/kepek/angyal.jpg",
    img2: "assets/kepek/hopehely.jpg",
    img3: "assets/kepek/kindermaxi.jpg",
    stat: "1245 Google-értékelés · 96% ajánlja a Facebookon (524 értékelés)"
  },
  xmas: {
    kicker: "Karácsonyi ajánlatunk",
    title: "Négy *doboz*, egy ünnepi asztal",
    text: "Az ajánlat december 23–24-re érvényes. Rendelés személyesen vagy telefonon: 06 45 410 013, 06 70 612 74 74.",
    items: [
      { n: "1. válogatás", p: "9 900 Ft", q: "16 szelet / doboz", d: "Puncs szelet, Kati kedvence, Lajcsi szelet, 3 Bit szelet, mézeskrémes, Fanta túrós, almás krémes, diós és mákos zserbó." },
      { n: "2. válogatás", p: "12 900 Ft", q: "16 szelet / doboz", d: "Barackos túrós pite, Csoda krémes, málnás pisztácia, Raffaello, csokis keksz, citromos ropogós, Kinder Maxi, mákos vaníliás." },
      { n: "Prémium válogatás", p: "17 900 Ft", q: "10 szelet / doboz", d: "Hópihe, Karácsonyfa, Mikulás, Gesztenye, Karamell, Mézike – a vitrin legszebbjei." },
      { n: "Fitt válogatás", p: "11 900 Ft", q: "10 szelet / doboz", d: "Paleo csoki, paleo lúdláb, paleo diós, vegán süti, fitt eper, fitt tiramisu." }
    ],
    imgs: [
      { src: "assets/kepek/fenyo.jpg", t: "Karácsonyi desszertválogatás" },
      { src: "assets/kepek/mikulas.jpg", t: "Mikulássapka-mousse" },
      { src: "assets/kepek/hopehely2.jpg", t: "Hópehely desszert" }
    ]
  },
  ice: {
    kicker: "Poncsák Fagyibár",
    title: "Rágó, robbanós cukorka, *görögdinnye*",
    text: "Kézzel írt táblácskák, színes fagyik, és mind mehet tortába is. Válassz három réteget, és megmutatjuk, hogy néz ki a fagyitortád.",
    flavors: [
      { n: "Karamell", c: "#d59a4a", src: "assets/kepek/karamell.jpg" },
      { n: "Kinder Maxi", c: "#efe3cf", src: "assets/kepek/kindermaxi.jpg" },
      { n: "Csokis keksz", c: "#6b4430", src: "assets/kepek/keksz.jpg" },
      { n: "Citrom", c: "#f3e9a6", src: "assets/kepek/citrom.jpg" },
      { n: "Görögdinnye", c: "#f08fa6", src: "assets/kepek/dinnye.jpg" },
      { n: "Rágó", c: "#7fc8e6", src: "assets/kepek/rago.jpg" },
      { n: "Robbanós cukorka", c: "#c9578b", src: "assets/kepek/robbano.jpg" }
    ],
    img: "assets/kepek/fagyitorta.jpg"
  },
  cakes: {
    kicker: "Egyedi torták",
    title: "Amit elképzelsz, *megsütjük*",
    items: [
      { src: "assets/kepek/rozsa.jpg", t: "Fehér gyöngyös torta cukorrózsával" },
      { src: "assets/kepek/pillango.jpg", t: "Pillangós koronás torta" },
      { src: "assets/kepek/kinder.jpg", t: "Kinder-csokis torta" },
      { src: "assets/kepek/harry.jpg", t: "Varázslós könyvtorta" },
      { src: "assets/kepek/kutyas.jpg", t: "Mancsos kutyatorta" },
      { src: "assets/kepek/stitch.jpg", t: "Rózsaszín-kék csorgatott torta" }
    ]
  },
  cafe: {
    kicker: "Kávé & desszert",
    title: "Bíborfehér, *bubi gofri*, latte art",
    text: "Nálunk is kóstolhatod a Bíborfehér tortát, Magyarország tortáját. Mellé egy cappuccino, vagy egy bubi gofri, háromféle ízben.",
    items: [
      { src: "assets/kepek/biborfeher.jpg", t: "Bíborfehér – Magyarország tortája" },
      { src: "assets/kepek/kave.jpg", t: "Cappuccino és jeges kávé" },
      { src: "assets/kepek/gofri.jpg", t: "Bubi gofri három ízben" },
      { src: "assets/kepek/peksuti.jpg", t: "Croissant és gyümölcsös tartelette" },
      { src: "assets/kepek/epres.jpg", t: "Gyümölcsös pohárdesszert" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Doboz, torta, *fagyitorta*",
    address: "4600 Kisvárda, Mártírok útja 2.",
    phone: "(45) 410 013",
    phone2: "06 70 612 74 74",
    email: "poncsakcukraszda@gmail.com",
    hours: "Az aktuális nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/poncsakcukraszda/",
    mapq: "Poncsák Cukrászda, Kisvárda, Mártírok útja 2"
  },
  footer: { text: "Torták, fagylalt és ünnepi desszertek Kisvárdán." }
};
