/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Mi van a pultban?", href: "#pult" },
    { label: "Tortarendelés", href: "#torta" },
    { label: "A ház", href: "#haz" },
    { label: "Kapcsolat", href: "#rendeles" }
  ],
  meta: {
    title: "Nasi-Cuki – házi sütemények és egyedi torták · Hajdúböszörmény",
    description: "Nasi-Cuki Hajdúböszörményben, a Hadházi úton: házi és hagyományos sütemények, azonnal vihető és egyedi torták, pogácsa, béles, fagylalt."
  },
  brand: { name: "Nasi-Cuki", tag: "Hajdúböszörmény · Hadházi u. 35/A" },
  hero: {
    kicker: "Friss hír a Hadházi útról",
    title: "Sütis pultunk *feltöltve.*",
    text: "Házi és hagyományos sütemények, krémes, dobos, puncs, és mindig van néhány azonnal vihető torta is. Ha valami különlegeset szeretne, azt is megsütjük.",
    btn: "Tortát rendelek",
    btn2: "Mi van ma a pultban?",
    stat: "232 Google-értékelés · 4,7 ★ · 5 300 követő",
    band: [
      { src: "assets/kepek/kremes.jpg", alt: "Krémes szelet" },
      { src: "assets/kepek/csokis-szelet.jpg", alt: "Csokis szelet" },
      { src: "assets/kepek/masnis-torta.jpg", alt: "Masnis ünnepi torta" },
      { src: "assets/kepek/puncs-kocka.jpg", alt: "Fehér mázas kocka" },
      { src: "assets/kepek/csigak.jpg", alt: "Kakaós csigák tálcán" },
      { src: "assets/kepek/eper-afonya-torta.jpg", alt: "Eper-áfonyás torta" },
      { src: "assets/kepek/dios-minyon.jpg", alt: "Diós minyonok" },
      { src: "assets/kepek/kalacsok.jpg", alt: "Kalácsok fóliában" }
    ]
  },
  pult: {
    kicker: "Mi van a pultban?",
    title: "Válasszon *polcot*",
    text: "A pult minden nap változik – ez egy pillanatkép a legutóbbi posztjainkból. Ami „azonnal vihető”, azért nem kell előre szólni.",
    tabs: ["Szeletes", "Egész torta", "Kalács, aprósüti", "Pult"],
    items: [
      { tab: 0, src: "assets/kepek/kremes.jpg", t: "Krémes", n: "A klasszikus, magas vaníliakrémmel" },
      { tab: 0, src: "assets/kepek/csokis-szelet.jpg", t: "Csokis szelet", n: "Fényes csokimázzal, piros díszcukorral" },
      { tab: 0, src: "assets/kepek/puncs-kocka.jpg", t: "Fehér kocka", n: "Mázas, puha piskóta" },
      { tab: 0, src: "assets/kepek/csokis-hengerek.jpg", t: "Csokis henger", n: "Csokiba mártva, gyerekkedvenc" },
      { tab: 0, src: "assets/kepek/sajttorta.jpg", t: "Habos szelet", n: "Könnyű krém, házi piskóta" },
      { tab: 0, src: "assets/kepek/tiramisu.jpg", t: "Tiramisu", n: "Kakaóval, habpöttyökkel" },
      { tab: 1, src: "assets/kepek/masnis-torta.jpg", t: "Ünnepi torta masnival", n: "Azonnal vihető" },
      { tab: 1, src: "assets/kepek/gyumolcsos-torta.jpg", t: "Gyümölcsös torta", n: "Szőlővel, naranccsal" },
      { tab: 1, src: "assets/kepek/narancsos-torta.jpg", t: "Narancsos torta", n: "Azonnal vihető" },
      { tab: 1, src: "assets/kepek/dios-torta.jpg", t: "Diós torta", n: "Csokirácsos tetővel" },
      { tab: 1, src: "assets/kepek/csokitorta.jpg", t: "Csokoládétorta", n: "Csokidíszekkel" },
      { tab: 1, src: "assets/kepek/eper-afonya-torta.jpg", t: "Eper-áfonya torta", n: "Habcsókkal" },
      { tab: 2, src: "assets/kepek/kalacsok.jpg", t: "Kalács", n: "Fóliázva, hazavihető" },
      { tab: 2, src: "assets/kepek/csigak.jpg", t: "Kakaós csiga", n: "Tálcányi, reggelre" },
      { tab: 2, src: "assets/kepek/dios-minyon.jpg", t: "Diós minyon", n: "Csokis tetővel" },
      { tab: 2, src: "assets/kepek/dobozos-sutik.jpg", t: "Sütis doboz", n: "Vendégvárónak, ajándéknak" },
      { tab: 3, src: "assets/kepek/vitrin-1.jpg", t: "Hosszú szeletek", n: "Oreós, csokis, gyümölcsös" },
      { tab: 3, src: "assets/kepek/vitrin-2.jpg", t: "Teljes vitrin", n: "Választék délelőtt a legnagyobb" },
      { tab: 3, src: "assets/kepek/pult.jpg", t: "A pult", n: "Sütemény, fagyi, kávé" }
    ]
  },
  torta: {
    kicker: "Tortarendelés",
    title: "Egyedi igény? *Szóljon.*",
    text: "Születésnap, évforduló, céges ünnep – kézműves tortát készítünk, a díszítést megbeszéljük.",
    steps: [
      { t: "Írja meg", n: "Hány főre, mikorra, milyen ízben – fotó is jöhet ötletnek." },
      { t: "Egyeztetünk", n: "Visszajelzünk az árral és a díszítéssel." },
      { t: "Átveszi", n: "A Hadházi úton, a megbeszélt napon." }
    ],
    image: { src: "assets/kepek/eperhabos-torta.jpg", alt: "Eperrel és habbal díszített torta" }
  },
  haz: {
    kicker: "A ház",
    title: "A piros tetős *cukiház*",
    text: "A Hadházi úton, udvarral, terasszal. A pultban sütemény és fagylalt, a fagyasztóban pogácsa, sós rágcsa és béles – hazavinni, kisütni.",
    image: { src: "assets/kepek/uzlet.jpg", alt: "A Nasi-Cuki épülete a Hadházi úton" },
    quotes: [
      "„Hatalmas választék szeletes süteményekből, de általában kész torták is vásárolhatók.”",
      "„A rendelésre készített torták fantasztikusak, kézművesek.”",
      "„Mindig friss áru van, igazi házias ízek, cukrászdai minőséggel.”"
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Rendelés, *kérdés*",
    address: "4220 Hajdúböszörmény, Hadházi u. 35/A",
    phone: "06 20 353 5912",
    email: "nasicuki@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/nasicuki/",
    mapq: "Nasi Cuki, Hajdúböszörmény, Hadházi u. 35/A"
  },
  footer: { text: "Házi és hagyományos sütemények, egyedi torták Hajdúböszörményben." }
};
