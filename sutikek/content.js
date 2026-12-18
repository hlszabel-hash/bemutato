/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Ablakok", href: "#advent" },
    { label: "Torták", href: "#tortak" },
    { label: "Ünnepi kínálat", href: "#kinalat" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Sütikék – kézműves cukrászda és kávézó · Dunaújváros",
    description: "Kézműves cukrászda és kávézó Dunaújvárosban, a Kossuth Lajos utcában: természetes alapanyagok, megfizethető árak, egyedi torták, mentes bejgli, süti box."
  },
  brand: { name: "Sütikék", tag: "Dunaújváros" },
  hero: {
    kicker: "Kézműves cukrászda és kávézó · Kossuth Lajos u. 2.",
    title: "Nem akar más lenni, mint *amiben jó.*",
    text: "Természetes alapanyagok, megfizethető árak és kedves kiszolgálás. Tortát rendelnél, vagy csak beugranál egy szeletre és egy forró csokira? Mindkettőre van időnk.",
    btn: "Tortát rendelek",
    btn2: "Kinyitom a mai ablakot",
    stat: "347 Google-vélemény · 5 600 követő",
    a: { src: "assets/kepek/csokis-drip-torta.jpg", alt: "Csokoládés drip torta arany díszekkel" },
    b: { src: "assets/kepek/malnas-gyumolcsos.jpg", alt: "Málnás torta friss gyümölccsel" },
    c: { src: "assets/kepek/forro-csoki.jpg", alt: "Két forró csoki tejszínhabbal" }
  },
  advent: {
    kicker: "Adventi ablakok",
    title: "Ma melyik ablak *nyílik?*",
    text: "Decemberben minden nap kinyitunk egy ablakot, és mögötte a pult egyik kedvence kap kedvezményt. Kattints a mai napra – a korábbiakat is megnézheted.",
    items: [
      { t: "Csokoládés drip torta", d: "Belga csokoládé, arany gömbök – szeletben is.", src: "assets/kepek/csokis-drip-torta.jpg" },
      { t: "Diós torta", d: "Ropogós dióval, könnyű krémmel.", src: "assets/kepek/dios-torta.jpg" },
      { t: "Gesztenyés torta", d: "Gesztenyepüré-fészek, csokifenyőkkel.", src: "assets/kepek/gesztenyes-torta.jpg" },
      { t: "Téli fehér torta", d: "Hópelyhek, ezüstgömbök, vaníliás krém.", src: "assets/kepek/teli-feher-torta.jpg" },
      { t: "Forró csoki", d: "Tejszínhabbal – a hidegre a legjobb válasz.", src: "assets/kepek/forro-csoki.jpg" },
      { t: "Citromos gyümölcstorta", d: "Friss gyümölcs, csokicsurgatás, pisztácia.", src: "assets/kepek/citromos-gyumolcsos.jpg" },
      { t: "Málnás gyümölcstorta", d: "Rózsaszín krém, narancs, kivi, áfonya.", src: "assets/kepek/malnas-gyumolcsos.jpg" },
      { t: "Prémium pisztácia szelet", d: "Pisztáciás piskóta – a pisztácia szerelmeseinek.", src: "assets/kepek/advent-16.jpg" }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Krémmel, csurgatással, *Grincs-csel* is",
    text: "Születésnapra, céges ünnepre, karácsonyra. Mondd el az ízeket és a témát – a többit mi kitaláljuk.",
    items: [
      { src: "assets/kepek/grincs-torta.jpg", t: "Grincses karácsonyi torta" },
      { src: "assets/kepek/teli-feher-torta.jpg", t: "Téli fehér torta" },
      { src: "assets/kepek/gesztenyes-torta.jpg", t: "Gesztenyés torta" },
      { src: "assets/kepek/citromos-gyumolcsos.jpg", t: "Citromos gyümölcstorta" },
      { src: "assets/kepek/dios-torta.jpg", t: "Diós torta" },
      { src: "assets/kepek/csokis-drip-torta.jpg", t: "Csokoládés drip torta" }
    ]
  },
  offer: {
    kicker: "Ünnepi kínálat",
    title: "A stresszmentes *karácsonyért*",
    text: "A karácsonyi rendelés árai idén. Mentes (vegán, paleo, glutén-, tej-, cukor- és tojásmentes) bejglit is sütünk.",
    groups: [
      { t: "Hagyományos bejgli", rows: [ { n: "Diós bejgli (500 g)", p: "4 000 Ft" }, { n: "Mákos bejgli (500 g)", p: "4 000 Ft" } ] },
      { t: "Mentes bejgli", rows: [ { n: "Diós / mákos (500 g)", p: "4 900 Ft" }, { n: "Meggyes mákos (500 g)", p: "5 200 Ft" }, { n: "Pisztáciás (400 g)", p: "5 900 Ft" } ] },
      { t: "Süti box", rows: [ { n: "Kicsi süti box · kb. 30 db", p: "3 500 Ft" }, { n: "Nagy süti box · kb. 57 db", p: "11 000 Ft" } ] },
      { t: "Sós finomságok", rows: [ { n: "Sajtos roló", p: "5 800 Ft/kg" }, { n: "Sajtos masni, sokmagvas stangli", p: "5 200 Ft/kg" }, { n: "Túrós és burgonyás pogácsa", p: "5 200 Ft/kg" } ] }
    ],
    image: { src: "assets/kepek/sutibox.jpg", alt: "Süti box karácsonyi előrendelés plakát" }
  },
  contact: {
    kicker: "Rendelés",
    title: "Írj nekünk, *sütünk*",
    address: "2400 Dunaújváros, Kossuth Lajos utca 2.",
    phone: "06 30 820 5818",
    email: "sutikek2@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/profile.php?id=100078826510425",
    mapq: "Sütikék, Dunaújváros, Kossuth Lajos utca 2"
  },
  footer: { text: "Kézműves cukrászda és kávézó Dunaújvárosban: természetes alapanyagok, megfizethető árak, kedves kiszolgálás." }
};
