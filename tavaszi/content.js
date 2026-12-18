/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kit lepnél meg?", href: "#ajandek" },
    { label: "Torták", href: "#tortak" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Tavaszi Cukrászda – sütemény, torta, fagylalt · Salgótarján",
    description: "Tavaszi Cukrászda Salgótarjánban, a Füleki úton, 1990 óta: torták, pozsonyi kifli, bejgli, aprósüti-válogatás, mézeskalács, kézműves fagylalt."
  },
  brand: { name: "Tavaszi Cukrászda", tag: "Salgótarján · 1990 óta" },
  hero: {
    kicker: "Salgótarján · Füleki út 45. · 1990 óta",
    title: "Egy falatnyi *varázslat* a Füleki úton",
    text: "Aranybarnára sült pozsonyi kifli a délutáni kávé mellé, bejgli az ünnepi asztalra és aprósüti-válogatás annak, akit szívesen meglepnél. Nyáron pedig fagyi a teraszon.",
    btn: "Tortát rendelek",
    btn2: "Kit lepnél meg?",
    stat: "661 Google-vélemény · 8 600 követő",
    cards: [
      { src: "assets/kepek/mikulas-torta.jpg", alt: "Mikulásos mini torta a vitrin előtt" },
      { src: "assets/kepek/fenyo-desszertek.jpg", alt: "Zöld fenyőfa alakú desszertek" },
      { src: "assets/kepek/szarvasos-torta.jpg", alt: "Szarvasos torta" },
      { src: "assets/kepek/aprosuti-valogatas.jpg", alt: "Aprósüti-válogatás zacskókban" },
      { src: "assets/kepek/fagyi-ablak.jpg", alt: "Fagylalt tölcsérben az üzlet ablaka előtt" }
    ]
  },
  gift: {
    kicker: "Kit lepnél meg?",
    title: "Mondd meg, kinek – *mi* összerakjuk",
    text: "Válaszd ki, kinek viszed, és mutatunk egy csomagot a pultunkból. Előre is összekészítjük, csak érte kell jönni.",
    list: [
      { n: "Nagymamának", pack: "Pozsonyi kifli + mákos bejgli + egy szelet a kedvencéből", src: "assets/kepek/kosar-kiflik.jpg" },
      { n: "Kollégáknak", pack: "Nagy aprósüti-válogatás masnis zacskókban, mindenkinek egy", src: "assets/kepek/aprosuti-zacskok.jpg" },
      { n: "Gyerekeknek", pack: "Mézeskalács figurák és mikulásos mini torta", src: "assets/kepek/mezeskalacs-figurak.jpg" },
      { n: "Vendégvárónak", pack: "Mézeskalács házikó doboz és fenyő-desszertek az asztal közepére", src: "assets/kepek/mezeskalacs-haz.jpg" },
      { n: "Magadnak", pack: "Egy kávé, egy forró kalács-szelet – és ülj be a karácsonyfa mellé", src: "assets/kepek/karacsonyfa-terem.jpg" }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Szarvas, Mikulás, *bármi*, amit kitalálsz",
    text: "Egyedi torták születésnapra, ünnepre – a dísz is a mi kezünk munkája. Írd meg az ötletet, és megsütjük.",
    items: [
      { src: "assets/kepek/szarvasos-torta.jpg", t: "Szarvasos torta" },
      { src: "assets/kepek/mikulas-tortak.jpg", t: "Mikulásos mini torták" },
      { src: "assets/kepek/fenyo-desszertek.jpg", t: "Fenyőfa-desszertek" },
      { src: "assets/kepek/mezeskalacs-zacsko.jpg", t: "Mézeskalács zacskóban" },
      { src: "assets/kepek/kalacs.jpg", t: "Kalács a pultból" }
    ]
  },
  story: {
    kicker: "Jó helyre került a torta",
    title: "Amikor egy torta *többet* jelent",
    text: "Decemberben egyik tortánk a salgótarjáni Szent Lázár Kórházba került. A posztunkat több ezren szerették, és sokan írták, hogy maguk is szívesen ajándékoznának így. Mi ezért sütünk: hogy egy szelet torta jó helyre kerüljön.",
    image: { src: "assets/kepek/szarvasos-torta.jpg", alt: "A szarvasos torta" }
  },
  about: {
    kicker: "Rólunk",
    title: "A faház a *Füleki úton*",
    text: "1990 óta sütünk Salgótarjánban. A Füleki úti házban cukrászda és kávézó, nyáron terasz és fagyi – a Főtéren pedig a Tavaszi Árkád Cukrászdában is vársz minket.",
    image: { src: "assets/kepek/epulet.jpg", alt: "A Tavaszi Cukrászda épülete teraszokkal" },
    facts: [ { k: "1990", v: "óta" }, { k: "2", v: "üzlet" }, { k: "8,6 E", v: "követő" } ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Írj, és *készítjük*",
    address: "3100 Salgótarján, Füleki út 45.",
    phone: "06 32 700 800",
    email: "tavaszi.cukraszda@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/profile.php?id=100033470864528",
    mapq: "Tavaszi Cukrászda, Salgótarján, Füleki út 45"
  },
  footer: { text: "Torták, sütemények, aprósüti és fagylalt Salgótarjánban, 1990 óta." }
};
