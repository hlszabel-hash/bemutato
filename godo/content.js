/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Formatorták", href: "#formak" },
    { label: "A pult", href: "#pult" },
    { label: "Ünnepek", href: "#unnep" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Godó Cukrászda (Tandi Cuki) – formatorták, sütemények, fagylalt · Salgótarján",
    description: "Egy édes hely Salgótarján szívében, a Rákóczi úton: egyedi formatorták, ízletes sütemények, kézműves fagylalt. Palócország ízei minősítés."
  },
  brand: { name: "Godó Cukrászda", tag: "Tandi Cuki · Salgótarján" },
  hero: {
    kicker: "Egy édes hely Salgótarján szívében",
    w1: "Nincs",
    w2: "lehetetlen",
    w3: "forma!",
    text: "Versenyautó, dalmata, Bluey vagy szuperhős – megépítjük tortából. A pultban pedig minden nap ízletes sütemények és kézműves fagylalt várnak a Rákóczi úton.",
    btn: "Formatortát kérek",
    btn2: "Mi van a pultban?",
    badge: "Palócország ízei minősítés",
    i1: { src: "assets/kepek/f1-auto-torta.jpg", alt: "Forma–1-es versenyautó torta" },
    i2: { src: "assets/kepek/dalmata-torta.jpg", alt: "Dalmata kutya formatorta" },
    i3: { src: "assets/kepek/bluey-torta.jpg", alt: "Bluey formatorta" }
  },
  shapes: {
    kicker: "Formatorták",
    title: "Mondd, mi legyen – mi *megformázzuk*",
    text: "Válassz témát, nézd meg, mit készítettünk már, és írd meg a saját ötleted. Hány szelet, milyen íz, mikorra – a többi a mi dolgunk.",
    themes: [
      { n: "Járművek", e: "🏎️", items: [ { src: "assets/kepek/f1-auto-torta.jpg", t: "Forma–1-es autó" }, { src: "assets/kepek/f1-szulinapi.jpg", t: "Versenyautós szülinapi torta" }, { src: "assets/kepek/autos-torta.jpg", t: "Terepjáró kockás zászlóval" } ] },
      { n: "Állatok és mesék", e: "🐶", items: [ { src: "assets/kepek/dalmata-torta.jpg", t: "Dalmata" }, { src: "assets/kepek/bluey-torta.jpg", t: "Bluey" } ] },
      { n: "Szuperhősök", e: "🦸", items: [ { src: "assets/kepek/superman-torta.jpg", t: "Superman-torta" } ] },
      { n: "Elegáns", e: "🌸", items: [ { src: "assets/kepek/viragos-eskuvoi.jpg", t: "Virágos emeletes torta" }, { src: "assets/kepek/happy-birthday.jpg", t: "Fekete–rózsaszín szülinapi torta" } ] }
    ]
  },
  counter: {
    kicker: "A pult",
    title: "Szem-szájnak *ingere*",
    text: "Sütemények, desszertek, kézműves fagylalt és kávé – Salgótarján közepén, a Rákóczi út 12.-ben. Gyertek el hozzánk, szeretettel várunk benneteket!",
    items: [
      { src: "assets/kepek/desszertek.jpg", t: "Áfonyás és málnás mini desszertek" },
      { src: "assets/kepek/vaniliaskifli.jpg", t: "Vaníliás kifli" },
      { src: "assets/kepek/mikulas-sutik.jpg", t: "Mikulásos sütik" },
      { src: "assets/kepek/csapat.jpg", t: "A Tandi Cuki csapata" },
      { src: "assets/kepek/viragos-eskuvoi.jpg", t: "Virágos emeletes torta" }
    ]
  },
  holiday: {
    kicker: "Ünnepek",
    title: "Bejgli, mézeskalács, *hókifli*",
    text: "Készülnek a finomabbnál finomabb bejglik! Rendeld meg időben, és vidd haza az ünnepi asztalra.",
    image: { src: "assets/kepek/karacsonyi-asztal.jpg", alt: "Karácsonyi asztal bejglivel és kiflivel" },
    hours: [
      { d: "December 24.", h: "8:00–12:00" },
      { d: "December 25.", h: "Zárva" },
      { d: "December 26.", h: "Zárva" },
      { d: "December 31.", h: "9:00–14:00" },
      { d: "Január 1.", h: "Zárva" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Kérdezz *bátran*",
    address: "3100 Salgótarján, Rákóczi út 12.",
    phone: "06 32 416 068",
    phone2: "06 20 213 2883",
    email: "godocukraszda@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/godo.cukraszda",
    mapq: "Godó Cukrászda, Salgótarján, Rákóczi út 12"
  },
  footer: { text: "Ízletes sütemények, kézműves fagylalt és egyedi formatorták Salgótarján szívében." }
};
