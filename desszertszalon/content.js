/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Torták", href: "#tortak" },
    { label: "Melyik süti vagy?", href: "#kviz" },
    { label: "Ünnepi kínálat", href: "#kinalat" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Desszert-Szalon – torták, sütemények, ünnepi kínálat · Dabas",
    description: "Desszert-Szalon Dabason, a Szent István úton: egyedi és mesés torták, szeletes sütemények, glutén-, laktóz- és cukormentes sütik, karácsonyi sós és édes válogatás, bejgli."
  },
  brand: { name: "Desszert-Szalon", tag: "Dabas · Szent István út 60." },
  hero: {
    kicker: "Dabas · Szent István út 60.",
    title: "Egy kis *ízelítő* a munkáinkból!",
    text: "Dínós, autós, cicás vagy klasszikus – a tortát a te ötletedből készítjük. A pultban szeletek, pohárkrémek, sós és édes aprósüti, ünnepekre mentes válogatás is.",
    btn: "Tortát rendelek",
    btn2: "Melyik süti vagy?",
    stat: "266 Google-értékelés · 4,7 ★ · 4 200 követő",
    panels: [
      { src: "assets/kepek/trabant-torta.jpg", t: "Boldog szülinapot, Trabantos!" },
      { src: "assets/kepek/csokis-szelet.jpg", t: "Ma ez a kedvenc." },
      { src: "assets/kepek/dino-torta.jpg", t: "Rawr!" }
    ]
  },
  cakes: {
    kicker: "Torták a műhelyből",
    title: "Te mondod, *mi megsütjük*",
    items: [
      { src: "assets/kepek/dino-torta.jpg", t: "Dínós torta" },
      { src: "assets/kepek/nimrod-torta.jpg", t: "Névre szóló torta" },
      { src: "assets/kepek/bmw-torta.jpg", t: "Autós torta" },
      { src: "assets/kepek/cica-torta.jpg", t: "Cicás csokitorta" },
      { src: "assets/kepek/szulinapi-torta.jpg", t: "Szülinapi torta" },
      { src: "assets/kepek/rozsaszin-torta.jpg", t: "Rózsaszín habos" },
      { src: "assets/kepek/tiramisu-torta.jpg", t: "Tiramisu torta" },
      { src: "assets/kepek/narancsos-torta.jpg", t: "Narancsos torta" }
    ]
  },
  quiz: {
    kicker: "Melyik süti vagy?",
    title: "Három kérdés, *egy* süti",
    text: "Válaszolj gyorsan – megmondjuk, melyik sütinkkel kezdd legközelebb.",
    qs: [
      { q: "Mikor esik jól a süti?", a: ["Reggel, kávé mellé", "Délután, nyugiban"] },
      { q: "Csoki vagy gyümölcs?", a: ["Csoki, minél több", "Gyümölcs, friss"] },
      { q: "Egyedül vagy társaságban?", a: ["Egyedül, magamnak", "Viszek a többieknek is"] }
    ],
    results: [
      { n: "Bejgli-szeletek", d: "Kávé mellé, reggel – diós vagy mákos, ünnepekkor kötelező.", src: "assets/kepek/bejgli.jpg" },
      { n: "Keksz a búra alól", d: "Egy marék a kávé mellé, és vihetsz a kollégáknak is.", src: "assets/kepek/keksz.jpg" },
      { n: "Narancsos-habos szelet", d: "Reggelre könnyű, gyümölcsös indítás.", src: "assets/kepek/narancs-habos.jpg" },
      { n: "Mentes sütidoboz", d: "Vegyes doboz, hogy mindenkinek jusson.", src: "assets/kepek/mentes-doboz.jpg" },
      { n: "Csokis szelet", d: "Délután, egyedül, csak te meg a csoki.", src: "assets/kepek/csokis-szelet.jpg" },
      { n: "Cicás csokitorta", d: "Csoki és társaság: ez egy egész tortát kíván.", src: "assets/kepek/cica-torta.jpg" },
      { n: "Málnás szelet", d: "Délutáni, gyümölcsös, krémes – csak a tiéd.", src: "assets/kepek/malnas-szelet.jpg" },
      { n: "Pohárdesszertek", d: "Gyümölcsös pohárkrémek – mindenkinek egy.", src: "assets/kepek/poharas-1.jpg" }
    ]
  },
  offer: {
    kicker: "Karácsonyi kínálatunk",
    title: "Sós, édes, *mentes*",
    text: "A Desszert-Szalon és a Palermo Cukrászda közös ünnepi kínálata. Rendelésed írd meg előre!",
    salty: [
      { n: "Pogácsa (sajtos, burgonyás, tökmagos, tepertős)", p: "6 600 Ft/kg" },
      { n: "3 féle hasé (sajtos, mustáros, húsos, káposztás)", p: "7 000 Ft/kg" },
      { n: "Leveles sósok", p: "6 600 Ft/kg" },
      { n: "Omlós sós kréker", p: "6 600 Ft/kg" },
      { n: "Vajas omlós", p: "7 000 Ft/kg" },
      { n: "Nagyi sajtosa (csípős, csemege)", p: "6 500 Ft/kg" }
    ],
    sweet: [
      { n: "Kosárka (diós, mákos, kókuszos)", p: "6 600 Ft/kg" },
      { n: "Hókifli (szilvalekváros, omlós diós)", p: "6 600 Ft/kg" },
      { n: "Isler, linzer", p: "6 000 Ft/kg" },
      { n: "Mézes puszedli", p: "6 000 Ft/kg" },
      { n: "Mézes kalács", p: "8 000 Ft/kg" },
      { n: "Zserbó-válogatás", p: "700 Ft/db" },
      { n: "Ünnepi gyümölcskenyér", p: "2 100 Ft" },
      { n: "Bejgli – diós / mákos", p: "3 800 Ft / 3 600 Ft" }
    ],
    free: [
      { n: "Zserbó, hatlapos, puding kocka, isler, linzer, kókuszgolyó, Raffaello golyó, hólabda", p: "520 Ft/db" },
      { n: "10 db-os sütemény-válogatás", p: "4 500 Ft" },
      { n: "Burgonyás pogácsa és sajtos omlós rúd", p: "9 500 Ft/kg" }
    ]
  },
  hours: {
    kicker: "Ünnepi nyitvatartás",
    list: [
      { d: "Dec. 24.", h: "12:00-ig nyitva" },
      { d: "Dec. 25–26.", h: "Zárva" },
      { d: "Dec. 27–31.", h: "Nyitva" },
      { d: "Dec. 31.", h: "12:00-ig nyitva" },
      { d: "Jan. 1.", h: "Zárva" },
      { d: "Jan. 2.", h: "8:00-tól nyitva" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Írd meg, *mit kérsz*",
    address: "2370 Dabas, Szent István út 60.",
    phone: "06 30 829 5909",
    email: "desszert.szalonkft@gmail.com",
    hours: "Hétköznapi nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/dessertszalon/",
    mapq: "Desszert-Szalon, Dabas, Szent István út 60"
  },
  footer: { text: "Torták, sütemények és ünnepi válogatás Dabason." }
};
