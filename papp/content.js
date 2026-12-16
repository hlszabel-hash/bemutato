/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Ünnepi kínálat", href: "#unnep" },
    { label: "Bejgli-mérleg", href: "#merleg" },
    { label: "Torták", href: "#tortak" },
    { label: "Cukrászda", href: "#cukraszda" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Papp Cukrászda – anno 1981 · bejgli, torták, sütemények, Makó",
    description: "Makói családi cukrászda 1981 óta: kézműves bejgli, linzer, krémes, mentes sütemények és alkalmi torták. Rendelés online is."
  },
  brand: { name: "Papp", tag: "Cukrászda · anno 1981" },
  hero: {
    since: "anno 1981",
    title: "Makó *édes* oldala",
    text: "Családi cukrászda a Kálvin utcában: kézzel tekert bejgli, vajas linzer, krémes, mentes sütemények és alkalmi torták – több mint negyven éve.",
    btn: "Ünnepi kínálat",
    btn2: "Tortát rendelek",
    images: [
      { src: "assets/kepek/bejgli-deszkan.jpg", alt: "Diós és mákos bejgli fadeszkán" },
      { src: "assets/kepek/rozsas-torta.jpg", alt: "Kétemeletes rózsás torta makaronnal" },
      { src: "assets/kepek/linzer-box.jpg", alt: "Linzer box vegyes linzerekkel" }
    ],
    stat: "4,7 ★ · 325 Google-vélemény · 5000 követő"
  },
  xmas: {
    kicker: "Karácsonyi kínálat",
    title: "Az ünnepi *asztalra*",
    text: "Előrendelésre és a vitrinből. Az árak darabra, illetve a jelölt tömegre értendők.",
    groups: [
      { name: "Bejgli", items: [
        { n: "Diós bejgli", p: "3800 Ft / 500 g" },
        { n: "Mákos bejgli", p: "3800 Ft / 500 g" },
        { n: "Gesztenyés bejgli", p: "3800 Ft / 500 g" },
        { n: "Pisztáciás bejgli", p: "5500 Ft / 500 g" }
      ] },
      { name: "Sütemények és sós", items: [
        { n: "Zserbó", p: "750 Ft" },
        { n: "Krémes", p: "750 Ft" },
        { n: "Sós sajtos rúd", p: "5990 Ft / kg" },
        { n: "Sós box (1 kg – mini sajtroló, juhtúrós sajtos kocka)", p: "6990 Ft" },
        { n: "Somlói galuska", p: "1890 Ft" },
        { n: "Meggy-marcipán étcsoki mousse", p: "1890 Ft" }
      ] },
      { name: "Mentes", items: [
        { n: "Mini ischler", p: "470 Ft" },
        { n: "Mini zserbós ischler", p: "470 Ft" },
        { n: "Mini linzer", p: "470 Ft" },
        { n: "Mini mák-szilva linzer", p: "470 Ft" },
        { n: "Mini pisztácia-málna linzer", p: "470 Ft" },
        { n: "Linzer box (15 db vegyesen)", p: "7000 Ft" },
        { n: "Almás pite box (6 db mini)", p: "4350 Ft" }
      ] }
    ],
    images: [
      { src: "assets/kepek/bejgli-duo.jpg", alt: "Diós és mákos bejgli szalaggal" },
      { src: "assets/kepek/ajandekdoboz.jpg", alt: "Ajándékdoboz bonbonokkal" },
      { src: "assets/kepek/sos-box.jpg", alt: "Sós box sajtos rudakkal" },
      { src: "assets/kepek/almas-pite.jpg", alt: "Almás pite ünnepi tányéron" },
      { src: "assets/kepek/linzer.jpg", alt: "Linzerek dobozban" },
      { src: "assets/kepek/kremes.jpg", alt: "Krémes egy csésze tea mellett" }
    ]
  },
  scale: {
    kicker: "Bejgli-mérleg",
    title: "Mennyi bejgli *kell*?",
    text: "Válassza ki az ízt, tegye fel a mérlegre, és mi kiírjuk az árat. Egy 500 grammos bejgli kb. 12–14 szelet.",
    flavors: [
      { n: "Diós", p: 3800 },
      { n: "Mákos", p: 3800 },
      { n: "Gesztenyés", p: 3800 },
      { n: "Pisztáciás", p: 5500 }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Születésnapra, *esküvőre*",
    text: "Alkalmi és emeletes tortákat egyedi kérés szerint készítünk. Írja meg, mit szeretne – visszahívjuk az ötletekkel.",
    items: [
      { src: "assets/kepek/eskuvoi-torta.jpg", t: "Háromemeletes esküvői torta élő virággal" },
      { src: "assets/kepek/drip-torta.jpg", t: "Kétemeletes csokoládé drip torta" },
      { src: "assets/kepek/rozsas-torta.jpg", t: "Rózsás torta makaronnal" },
      { src: "assets/kepek/tukortortak.jpg", t: "Tükörglazúros gyümölcstorták" },
      { src: "assets/kepek/tortaszeletek.jpg", t: "Tortaszeletek a vitrinből" }
    ]
  },
  shop: {
    kicker: "A cukrászda",
    title: "Kálvin utca, *Makó*",
    text: "1981 óta süt nálunk a család. Ugorjon be egy szeletre és egy kávéra – a vitrin minden nap friss süteményekkel vár.",
    images: [
      { src: "assets/kepek/cukraszda-belso.jpg", alt: "A cukrászda belső tere" },
      { src: "assets/kepek/vitrin.jpg", alt: "Süteményes vitrin" },
      { src: "assets/kepek/habos-szelet.jpg", alt: "Habos szelet" },
      { src: "assets/kepek/almas-szelet.jpg", alt: "Almás szelet" },
      { src: "assets/kepek/poharkrem.jpg", alt: "Karamellás pohárkrém" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írja meg, *összekészítjük*",
    text: "Ünnepi előrendelés, torta vagy céges ajándékdoboz – írja meg, és visszahívjuk a részletekkel.",
    tip: "Ünnepek előtt a rendelési határidőt a Facebook-oldalunkon is jelezzük."
  },
  contact: {
    address: "6900 Makó, Kálvin u. 8–12.",
    phone: "06 30 307 2201",
    email: "",
    hours: "Nyitvatartás: a Google-adatlap szerint",
    facebook: "https://www.facebook.com/pappcukraszda",
    mapq: "Papp Cukrászda, Makó, Kálvin u. 8"
  },
  footer: { text: "Családi cukrászda Makón, anno 1981." }
};
