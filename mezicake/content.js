/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Torták", href: "#tortak" },
    { label: "Makaronbox", href: "#makaron" },
    { label: "Desszertasztal", href: "#asztal" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Mézicake Desszertműhely – egyedi torták, makaron, desszertasztal · Hatvan",
    description: "Egyedi és tükörglazúros torták, makaron díszdobozban, desszertasztal esküvőre és rendezvényre Hatvanban, a Várkonyi Sándor utcában."
  },
  brand: { name: "MéziCake", tag: "Desszertműhely · Hatvan" },
  hero: {
    kicker: "Hatvan, Várkonyi Sándor u. 23.",
    title: "Nem csak szép, *finom* is",
    text: "Tükörglazúros torták, makarondíszek, figurás születésnapi torták és desszertasztalok esküvőre – minőségi alapanyagokból, kézzel díszítve. Mondd el, mit ünnepelsz, és megtervezzük.",
    btn: "Tortát kérek",
    btn2: "Makaronboxot töltök",
    stat: "63 Google-vélemény · ★ 5,0 a Facebookon",
    image: { src: "assets/kepek/sarga-tukorglazur.jpg", alt: "Sárga tükörglazúros torta makaronnal" }
  },
  cakes: {
    kicker: "Torták",
    title: "Minden torta *egyedi*",
    text: "Születésnapra, évfordulóra, ballagásra, esküvőre. Hozz ötletet – vagy bízd ránk.",
    items: [
      { src: "assets/kepek/menta-torta.jpg", t: "Menta tükörglazúr, arany levéllel" },
      { src: "assets/kepek/lila-tukorglazur.jpg", t: "Lila tükörglazúr, csokidíszekkel" },
      { src: "assets/kepek/csokis-makaron-torta.jpg", t: "Csokis torta makaronnal" },
      { src: "assets/kepek/kek-emeletes.jpg", t: "Kék fodros emeletes torta" },
      { src: "assets/kepek/dancing-queen-torta.jpg", t: "„Dancing Queen” 17. szülinapra" },
      { src: "assets/kepek/minecraft-torta.jpg", t: "Minecraft-torta" },
      { src: "assets/kepek/horgasz-torta.jpg", t: "Horgásztorta" },
      { src: "assets/kepek/rozsaszin-szulinapi.jpg", t: "Rózsaszín születésnapi torta" }
    ]
  },
  macaron: {
    kicker: "Makaronbox",
    title: "Töltsd meg a *saját dobozod*",
    text: "Válassz dobozméretet, majd kattints az ízekre – így tölt fel a doboz. Ajándéknak, köszönetnek, vendégvárónak.",
    sizes: [6, 12, 24],
    flavors: [
      { n: "Málna", c: "#e85b7a" },
      { n: "Pisztácia", c: "#9fc46b" },
      { n: "Citrom", c: "#f2d65b" },
      { n: "Csokoládé", c: "#6b4130" },
      { n: "Levendula", c: "#b9a2d8" },
      { n: "Sós karamell", c: "#d39a5b" },
      { n: "Vanília", c: "#f4ead4" },
      { n: "Kék áfonya", c: "#5fa8c9" }
    ]
  },
  table: {
    kicker: "Desszertasztal",
    title: "Esküvőre, keresztelőre, *céges* ünnepre",
    text: "Makarontorony, mini desszertek, sütik és torta egy asztalon, egy stílusban. Megtervezzük a színeket és a mennyiséget a vendégek számához.",
    image: { src: "assets/kepek/desszertasztal.jpg", alt: "Desszertasztal makarontoronnyal" },
    side: [
      { src: "assets/kepek/dobozok.jpg", alt: "Fekete-fehér ajándékdobozok" },
      { src: "assets/kepek/mango-desszertek.jpg", alt: "Mangó formájú desszertek" },
      { src: "assets/kepek/gyumolcs-desszertek.jpg", alt: "Gyümölcs formájú desszertek dobozban" }
    ]
  },
  reviews: [
    { q: "Imádjuk! Akármikor bármilyet tudnék enni! Köszönjük, hogy vagytok Hatvannak!", a: "Google-vélemény" },
    { q: "Nem csak szép, finom is. Érződik a minőségi alapanyagok használata, minden falat…", a: "Google-vélemény" },
    { q: "Gyönyörű sütik, nagyon finomak, kedves kiszolgálás.", a: "Google-vélemény" }
  ],
  contact: {
    kicker: "Rendelés",
    title: "Mesélj az *ünnepről*",
    address: "3000 Hatvan, Várkonyi Sándor u. 23.",
    phone: "06 70 515 7732",
    email: "",
    hours: "Sze–P 14:00–18:00 · Szo–V 10:00–14:00 · H–K zárva",
    facebook: "https://www.facebook.com/profile.php?id=61587762839079",
    mapq: "Mézicake Desszertműhely, Hatvan, Várkonyi Sándor u. 23"
  },
  footer: { text: "Egyedi torták, makaron és desszertasztal Hatvanban." }
};
