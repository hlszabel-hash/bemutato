/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kalendárium", href: "#kalendarium" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Ünnepek", href: "#unnep" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Csabi Cukrászda – Csongrád, Szentháromság tér",
    description: "Sütemények, torták, bejgli, szaloncukor és kávé Csongrád főterén. Adventi kalendárium, ünnepi nyitvatartás, tortarendelés."
  },
  brand: { name: "Csabi Cukrászda", tag: "Csongrád · Szentháromság tér 8." },
  hero: {
    kicker: "Csongrád főterén",
    title: "Hétről hétre *más* a vitrin",
    text: "Krémes, torta, frappé, saját szaloncukor és bejgli – a Szentháromság téren, a boltíves ablakok mögött. Csongrádon itt a legjobb a sütemény, mondják a vendégeink.",
    btn: "Tortát rendelek",
    btn2: "Mai meglepetés",
    img: { src: "assets/kepek/homlokzat.jpg", alt: "A Csabi Cukrászda boltíves bejárata a Szentháromság téren" },
    stat: "4,5 ★ · 292 Google-vélemény · 4500 követő"
  },
  advent: {
    kicker: "Adventi kalendárium",
    title: "Minden napra jut egy *kis meglepetés*",
    text: "December 1-től 24-ig minden nap kinyílik egy ablak. Ami ma rejtőzik mögötte, az csak ma érvényes – a pultnál.",
    future: "Holnap derül ki!",
    unknown: "A mai meglepetést a pultnál áruljuk el.",
    days: [
      "10% kedvezmény az adventi naptárra",
      "Délelőtt minden kávé mellé ajándék pogácsa jár",
      "Minden lekvárra 10% kedvezmény",
      "Minden ízesített latte sima áráért",
      "Minden Mikulás-csokoládéra 10% kedvezmény",
      "Az első 10 gyermek vásárlót csokinyalókával ajándékozzuk meg",
      "A ma leadott rendelésekre 5% kedvezmény",
      "Az ízesített forrócsoki sima áráért",
      "",
      "Minden forrócsokihoz ajándék pillecukor",
      "10% kedvezmény minden lekvárra",
      "Minden kávéhoz ajándék sajtosrúd",
      "Ajándék forralt bor minden vásárlónak",
      "4+1 krémes akció a készlet erejéig",
      "2+1 forrócsoki akció",
      "", "", "", "", "", "", "", "", ""
    ]
  },
  vitrin: {
    kicker: "A vitrin",
    title: "Amit ma *kínálunk*",
    text: "Hagyományos és új sütemények, torták szeletre és egészben, kávékülönlegességek. Retró süti-hétvégéken az asztalon kis kártya meséli el a sütik eredetét.",
    items: [
      { src: "assets/kepek/kremes.jpg", t: "Karamellás krémes" },
      { src: "assets/kepek/tortavitrin.jpg", t: "Tortavitrin" },
      { src: "assets/kepek/frappe.jpg", t: "Frappé és jeges kávé" },
      { src: "assets/kepek/latte.jpg", t: "Latte, linzer mellé" },
      { src: "assets/kepek/tablas-csokik.jpg", t: "Kézműves táblás csokik" },
      { src: "assets/kepek/marcipan-malac.jpg", t: "Marcipán szerencsemalac" }
    ]
  },
  candy: {
    kicker: "Saját szaloncukor",
    title: "Az év *szaloncukra*: karamellás Lotus",
    text: "A szaloncukor-falunkon több tucat saját ízből válogathat, kimérve. Idén a karamellizált fehércsokoládéval bevont Lotus-kekszes karamellás lett a kedvenc.",
    images: [
      { src: "assets/kepek/szaloncukor-fal.jpg", alt: "Szaloncukor-fal sokféle ízzel, krétatáblás feliratokkal" },
      { src: "assets/kepek/ev-szaloncukra.jpg", alt: "Az év szaloncukra 2025 tábla aranyszínű szaloncukrokkal" }
    ]
  },
  bejgli: {
    kicker: "Karácsonyra",
    title: "Diós és mákos *bejgli*",
    text: "Vékony tészta, sok töltelék – ahogy kell. Rendelje meg előre, és december 23-án délelőtt átveheti.",
    images: [
      { src: "assets/kepek/dios-bejgli.jpg", alt: "Szeletelt diós bejgli" },
      { src: "assets/kepek/makos-bejgli.jpg", alt: "Szeletelt mákos bejgli" },
      { src: "assets/kepek/bejgli-csomag.jpg", alt: "Kockás masnis díszcsomagolású bejgli" }
    ]
  },
  holiday: {
    kicker: "Ünnepi nyitvatartás",
    title: "Decemberben *így* vagyunk nyitva",
    normal: [ { d: "Hétfőtől szombatig", h: "8:30–18:00" }, { d: "Vasárnap", h: "10:00–18:00" } ],
    special: [
      { d: "December 23.", h: "9:00–12:00" },
      { d: "December 24–26.", h: "zárva" },
      { d: "December 27–30.", h: "10:00–17:00" },
      { d: "December 31.", h: "9:00–12:00" },
      { d: "Január 1–17.", h: "zárva" },
      { d: "Újranyitás: január 18.", h: "8:30" }
    ]
  },
  reviews: {
    items: [
      { q: "Csongrádon itt a legjobb a sütemény. A kávé is jó. Bő választék.", who: "Szabolcs, Google" },
      { q: "Nagyon köszönjük a 10. házassági évfordulónkra elkészített tortát, valami mennyei finom lett!", who: "Marianna, Google" },
      { q: "Retro süti hétvége volt, az asztalokon kis ismertetők a sütik eredetéről. Tetszik, hogy nagyon változatos hétről hétre a kínálat.", who: "Rozália, Google" }
    ]
  },
  order: {
    kicker: "Tortarendelés",
    title: "Évforduló, szülinap, *ünnep*?",
    text: "Írja meg, mire és mikorra kéri – visszahívjuk, és megbeszéljük az ízeket, a méretet és a díszítést.",
    tip: "Hétvégére szóló tortát legkésőbb csütörtökig kérjük."
  },
  contact: {
    address: "6640 Csongrád, Szentháromság tér 8.",
    phone: "06 30 435 8701",
    email: "csabicukraszda1@gmail.com",
    facebook: "https://www.facebook.com/csabicukraszda/",
    mapq: "Csabi Cukrászda, Csongrád, Szentháromság tér 8"
  },
  footer: { text: "Cukrászda és kávézó Csongrád főterén." }
};
