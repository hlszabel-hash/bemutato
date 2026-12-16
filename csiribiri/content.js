/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Formatorták", href: "#tortak" },
    { label: "Karácsony", href: "#karacsony" },
    { label: "Üzleteink", href: "#uzletek" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Csiribiri tortaműhely – egyedi alkalmi és formatorták, Pápa",
    description: "Egyedi alkalmi és formatorták, sütemények, karácsonyi dobozok és bejgli Pápán, a Jókai Mór utcában és a Gróf úton."
  },
  brand: { name: "Csiribiri", tag: "tortaműhely · Pápa" },
  hero: {
    kicker: "Egyedi alkalmi és formatorták, igény szerint",
    title: "Csiribiri, *csiribá* – és kész a torta!",
    text: "Bogrács, markoló, Mickey egér vagy háromemeletes virágos csoda: megsütjük, amit kitalál. Pápán két üzletben, 8600 követő kedvence.",
    btn: "Tortát kérek",
    btn2: "Karácsonyi rendelés",
    img: { src: "assets/kepek/viragos-emeletes.jpg", alt: "Háromemeletes zöld-arany torta élő virágokkal" },
    side: [
      { src: "assets/kepek/bogracs-torta.jpg", alt: "Bogrács formájú torta fakanállal" },
      { src: "assets/kepek/markolos-csokitorta.jpg", alt: "Csokitorta játék markolókkal" }
    ],
    stat: "4,7 ★ · 119 Google-vélemény"
  },
  cakes: {
    kicker: "Formatorták",
    title: "Mondja meg, *mi legyen* – mi megsütjük",
    text: "Válasszon alkalmat, és nézze meg, mit sütöttünk már. Minden torta egyedi: a forma, a szín, az íz és a felirat is.",
    cats: ["Mind", "Gyerekeknek", "Felnőtteknek", "Nagy napokra"],
    items: [
      { src: "assets/kepek/bogracs-torta.jpg", cat: "Felnőtteknek", name: "Bogrács-torta, fakanállal" },
      { src: "assets/kepek/markolos-csokitorta.jpg", cat: "Gyerekeknek", name: "Építkezős csokitorta markolókkal" },
      { src: "assets/kepek/elso-szulinap-mickey.jpg", cat: "Gyerekeknek", name: "Első szülinap, Mickey egérrel és lufival" },
      { src: "assets/kepek/viragos-emeletes.jpg", cat: "Nagy napokra", name: "Háromemeletes, élő virággal" },
      { src: "assets/kepek/gyumolcsos-torta.jpg", cat: "Felnőtteknek", name: "Csokitorta friss gyümölccsel és fügével" },
      { src: "assets/kepek/formatorta-kollazs.jpg", cat: "Nagy napokra", name: "Pillangó, körömlakk, vicces torták – válogatás" }
    ]
  },
  xmas: {
    kicker: "Karácsony",
    title: "Állítsa össze a *karácsonyi* csomagot",
    text: "Válassza ki, mit kér, és egy gombnyomással elküldi nekünk a rendelést. Rendelési határidő: december 17.",
    deadline: "2026-12-17",
    items: [
      { name: "Házi bejgli – diós", unit: "db", price: 4000 },
      { name: "Házi bejgli – mákos", unit: "db", price: 3900 },
      { name: "Házi bejgli – zserbós", unit: "db", price: 4300 },
      { name: "Házi bejgli – gesztenyés", unit: "db", price: 4300 },
      { name: "Édes tea doboz (49 db süti)", unit: "doboz", price: 10000 },
      { name: "Krémes süti doboz (20 kiskocka)", unit: "doboz", price: 8500 },
      { name: "Karácsonyi manó fatörzsön (12 szelet)", unit: "db", price: 11000 },
      { name: "Karácsonyi kuglóf (18 szelet)", unit: "db", price: 13000 },
      { name: "Sablé torta (10 szeletes)", unit: "db", price: 13000 },
      { name: "Gyümölcskenyér (macis / mézis)", unit: "db", price: 5000 },
      { name: "Habkarika (16 db / tálca)", unit: "tálca", price: 2000 },
      { name: "Belga csoki csomag", unit: "csomag", price: 1500 }
    ],
    images: [
      { src: "assets/kepek/karacsonyi-valogatas.jpg", alt: "Karácsonyi válogatás: sütidobozok, torták, koszorú" },
      { src: "assets/kepek/kiskocka-doboz.jpg", alt: "Krémes kiskocka-doboz: zserbó, puncs, hókocka" }
    ]
  },
  shops: {
    kicker: "Üzleteink",
    title: "Kétszer is *Pápán*",
    text: "A tortákat és a karácsonyi rendeléseket mindkét üzletben át lehet venni – írja meg, melyik az egyszerűbb.",
    items: [
      { name: "Jókai Mór utca 20.", note: "Teraszos cukrászda, vitrin, fagyi", src: "assets/kepek/jokai-utcai-bolt.jpg" },
      { name: "Gróf út 25.", note: "Második üzletünk – ünnepek alatt eltérő nyitvatartás", src: "assets/kepek/uzlet-vitrin.jpg" }
    ],
    holiday: "Ünnepi nyitvatartás: december 24–26. zárva, december 27-től nyitva. Az év végi zárásról a Facebookon szólunk."
  },
  reviews: {
    items: [
      { q: "Nagyon finom sütemények, jó kávé! Vettünk ilyen kis diós/mákos párnákat, az is nagyon finom volt! A kis hölgy, aki kiszolgált, nagyon kedves és mosolygós volt!", who: "Noémi, Google" },
      { q: "Jó értelemben véve a hagyományos vonalat képviseli a hely: jó alapanyagokból bevált termékek, ismerős kínálat.", who: "Gábor, Google" },
      { q: "Korrekt volt a reklamáció fogadása. Köszönjük szépen.", who: "Adrienn, Google" }
    ]
  },
  order: {
    kicker: "Tortarendelés",
    title: "Meséljen: *kinek*, mikorra, milyet?",
    text: "Írja meg az alkalmat, a szeletszámot és az ötletét (egy fotó is elég, a Messengeren elküldheti). Visszahívjuk, és megbeszéljük.",
    tip: "Formatortát legalább egy héttel előbb kérjük."
  },
  contact: {
    address: "8500 Pápa, Jókai Mór utca 20.",
    phone: "06 70 358 3788",
    email: "evagodor@gmail.com",
    hours: "Nyitás reggel 9-kor",
    facebook: "https://www.facebook.com/profile.php?id=100063576161245",
    mapq: "Csiribiri tortaműhely, Pápa, Jókai Mór utca 20"
  },
  footer: { text: "Egyedi alkalmi és formatorták, igény szerint – Pápáról." }
};
