/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Évszakok", href: "#evszak" },
    { label: "Torták", href: "#tortak" },
    { label: "Karácsony", href: "#karacsony" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Öcsi Cukrászda – torták, sütemények, karácsonyi előrendelés · Várpalota",
    description: "Öcsi Cukrászda Várpalotán, a Szent István úton: alkalmi és esküvői torták, évszakos sütemények, gesztenyepüré, madártej, karácsonyi bejgli és süteménybox."
  },
  brand: { name: "Öcsi Cukrászda", tag: "Várpalota" },
  hero: {
    kicker: "Várpalota · Szent István út 15.",
    title: "Nézz be a *vitrinbe!*",
    text: "Torták alkalomra és esküvőre, évszakról évszakra változó sütemények – és ha megérkezik a hideg, újra nálunk a gesztenyepüré. Rendeld meg előre, vagy gyere be és válassz a pultból.",
    btn: "Tortát rendelek",
    btn2: "Karácsonyi előrendelés",
    image: { src: "assets/kepek/vitrin.jpg", alt: "Az Öcsi Cukrászda vitrinje karácsonykor" },
    tags: [
      { t: "Bejgli", p: "4 600 Ft", x: 12, y: 58 },
      { t: "Krémes süteménybox", p: "8 000 Ft", x: 58, y: 28 },
      { t: "Omlós box", p: "6 500 Ft", x: 70, y: 70 }
    ],
    stat: "986 Google-vélemény · 5 500 követő"
  },
  seasons: {
    kicker: "Mi van most a pultban?",
    title: "Minden évszaknak *megvan* a sütije",
    text: "Válassz évszakot – a mostanit már be is kapcsoltuk.",
    list: [
      { n: "Tél", note: "Megérkezett a hideg, és vele újra nálunk a gesztenyepüré. Bejgli, zserbó, mézeskrémes.", src: "assets/kepek/csokitorta.jpg", items: "gesztenyepüré · bejgli · zserbó · puncsgolyó · mézeskrémes · eszterházi" },
      { n: "Tavasz", note: "Könnyű, gyümölcsös szeletek, epres és rózsás torták ballagásra, anyák napjára.", src: "assets/kepek/epres-rozsas.jpg", items: "epres torta · gyümölcsös szelet · makaron · rózsás torta" },
      { n: "Nyár", note: "Esküvői szezon és hűs desszertek – a madártej is visszatér a kínálatba.", src: "assets/kepek/madartej.jpg", items: "madártej · gyümölcstorta · pisztáciás–málnás tartlet · esküvői torta" },
      { n: "Ősz", note: "Tökös, pókos, szellemes: halloweeni sütik és mézeskalácsok a gyerekeknek.", src: "assets/kepek/halloween-sutik.jpg", items: "halloweeni sütik · mézeskalács · csokitorta · gesztenyés finomságok" }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Szülinapra, esküvőre, *csak úgy*",
    text: "Írd meg az alkalmat és a létszámot – a díszítést együtt találjuk ki.",
    items: [
      { src: "assets/kepek/eskuvoi-torta.jpg", t: "Esküvői torta fátyolvirággal" },
      { src: "assets/kepek/szulinapi-torta.jpg", t: "Születésnapi torta karamellel" },
      { src: "assets/kepek/rozsas-torta.jpg", t: "Rózsás krémtorta" },
      { src: "assets/kepek/makaron-torta.jpg", t: "Makaronos torta" },
      { src: "assets/kepek/epres-rozsas.jpg", t: "Epres, marcipánrózsás torta" },
      { src: "assets/kepek/gyumolcsos-szelet.jpg", t: "Gyümölcsös krémtorta" },
      { src: "assets/kepek/pisztacias-tartlet.jpg", t: "Pisztáciás–málnás tartlet" },
      { src: "assets/kepek/csokitorta.jpg", t: "Csokoládétorta" }
    ]
  },
  xmas: {
    kicker: "Karácsonyi előrendelés",
    title: "Karácsonyi *süteményeink*",
    image: { src: "assets/kepek/karacsonyi-plakat.jpg", alt: "Karácsonyi süteményeink plakát" },
    rows: [
      { n: "Bejgli", d: "diós, mákos, gesztenyés, szilvás pörkölt dióval", p: "4 600 Ft" },
      { n: "Krémes süteménybox", d: "zserbó, puncsgolyó, lajcsi, mézeskrémes, eszterházi", p: "8 000 Ft" },
      { n: "Omlós box", d: "bécsi kocka, isler, linzer, vajas keksz", p: "6 500 Ft" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Mit *süssünk*?",
    address: "8100 Várpalota, Szent István út 15.",
    phone: "06 88 471 980",
    email: "ocsicukraszdavp@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/people/%C3%96csi-Cukr%C3%A1szda/100063736112526/",
    mapq: "Öcsi Cukrászda, Várpalota, Szent István út 15"
  },
  footer: { text: "Torták, sütemények és karácsonyi előrendelés Várpalotán." }
};
