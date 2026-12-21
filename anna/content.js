/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Mit iszol?", href: "#parosito" },
    { label: "Szeletek", href: "#szeletek" },
    { label: "Ünnepre", href: "#unnep" },
    { label: "Torta & rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Anna Cukrászda – Kakasd, Rákóczi Ferenc utca",
    description: "Anna Cukrászda Kakasd központjában: szeletes sütemények, torták rendelésre, bejgli és aprósüti, kávé helyben vagy elvitelre."
  },
  hero: {
    kicker: "Kakasd központjában",
    title: "Ülj le egy kávéra. A süti már *vár rád*.",
    text: "Smaragdzöld fotelek, illatos kávé és egy pult tele finomabbnál finomabb süteménnyel és tortával. Bonyhád felől is csak pár perc.",
    btn: "Tortát rendelek",
    btn2: "Mihez milyen süti?",
    img: "assets/kepek/belso.jpg",
    card: "Ma a pultban",
    cardItems: [
      { n: "Tripla belga csoki tortaszelet" },
      { n: "Pisztáciás csokiszelet" },
      { n: "Málnás-túrós szelet" },
      { n: "Rakéta, a csupa csokis csoda" },
      { n: "Bejgli, hókifli, pozsonyi" }
    ],
    note: "1143 Google-értékelés · 1,7 E követő"
  },
  pair: {
    kicker: "Kávé-süti párosító",
    title: "Mit iszol? *Megmondjuk*, mit egyél mellé.",
    text: "Válaszd ki az italod, és megmutatjuk, melyik szelet illik hozzá a legjobban a mai pultból.",
    items: [
      { drink: "Presszó", why: "Erős, kesernyés kávé mellé egy krémes, édes réteg kell: a karamell kontrája.", cake: "Karamellás réteges szelet", src: "assets/kepek/karamell.jpg" },
      { drink: "Cappuccino", why: "A tejhab selymessége és a pisztácia diós íze egymásra rímel.", cake: "Pisztáciás csokiszelet", src: "assets/kepek/pisztacias.jpg" },
      { drink: "Latte", why: "Hosszú, lágy kávé – ehhez a gyümölcsös, kicsit savanykás málna a legjobb.", cake: "Málnás-túrós szelet", src: "assets/kepek/malnas.jpg" },
      { drink: "Forró csoki", why: "Ha már csoki, legyen teljes: három réteg belga csokoládé.", cake: "Tripla belga csoki tortaszelet", src: "assets/kepek/tripla.jpg" },
      { drink: "Tea", why: "Egy könnyű tea mellé egy klasszikus, nem túl édes, diós-karamellás szelet.", cake: "Diós-karamellás torta", src: "assets/kepek/dios.jpg" }
    ]
  },
  slices: {
    kicker: "Szeletek",
    title: "Húzd végig a *pultot*",
    text: "Minden nap más-más kerül a hűtőpultba – ezek a kedvencek közül valók.",
    items: [
      { src: "assets/kepek/tripla.jpg", t: "Tripla belga csoki" },
      { src: "assets/kepek/reteges.jpg", t: "Csokis réteges szelet" },
      { src: "assets/kepek/malnas.jpg", t: "Málnás-túrós szelet" },
      { src: "assets/kepek/puncs.jpg", t: "Rózsaszín puncsszelet" },
      { src: "assets/kepek/kocka.jpg", t: "Csokis-habos kocka" },
      { src: "assets/kepek/karamell.jpg", t: "Karamellás réteges" },
      { src: "assets/kepek/kremes.jpg", t: "Gyümölcsös krémes" },
      { src: "assets/kepek/mezes.jpg", t: "Karamellás mézes" },
      { src: "assets/kepek/raketa.jpg", t: "Rakéta" }
    ]
  },
  xmas: {
    kicker: "Ünnepre",
    title: "Bejgli, aprósüti, *forralt bor*",
    text: "Szeretettel várunk a Sétáló utcában a karácsonyi vásárban is: forralt borral, sós kiflivel, pozsonyi kiflivel, pisztáciás hókiflivel és egyéb újdonságokkal!",
    items: [
      { src: "assets/kepek/bejgli.jpg", t: "Bejgli" },
      { src: "assets/kepek/aprosuti.jpg", t: "Aprósüti-tál" },
      { src: "assets/kepek/karacsony.jpg", t: "Ünnep a cukrászdában" }
    ],
    hours: [
      { d: "December 21–22.", h: "9–19" },
      { d: "December 23.", h: "9–18" },
      { d: "December 24.", h: "9–12" },
      { d: "December 25. – január 12.", h: "zárva" }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Születésnapra, *ünnepre*",
    text: "Írd meg, hány főre, milyen ízben és mikorra kéred – a díszítést együtt találjuk ki.",
    items: [
      { src: "assets/kepek/torta-habcsok.jpg", t: "Rózsaszín torta habcsókkoronával" },
      { src: "assets/kepek/torta-rozmaring.jpg", t: "Fehér torta rozmaringkoszorúval" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Írj nekünk",
    address: "7122 Kakasd, Rákóczi Ferenc utca",
    phone: "(30) 327 2549",
    email: "kvandukagnes@gmail.com",
    hours: "Az aktuális nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/people/Anna-Cukr%C3%A1szda/100077178049299/",
    mapq: "Anna Cukrászda, Kakasd"
  },
  footer: { text: "Finomabbnál finomabb sütemények és torták Kakasd központjában." }
};
