/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "A vitrin", href: "#vitrin" },
    { label: "Sós kedvenc", href: "#sos" },
    { label: "Kávé & fagyi", href: "#kave" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Horváth Cukrászda – Maglód, Martinovics tér 7.",
    description: "Horváth Cukrászda Maglódon: sütemények, mentes szeletek, realisztikus desszertek, torták, fagylalt, kávé és töltött sajtos pogácsa."
  },
  hero: {
    kicker: "Martinovics tér 7.",
    big: "MAGLÓD",
    title: "Horváth *Cukrászda*",
    text: "Tele vitrin minden nap: klasszikus szeletek, mentes sütik, realisztikus gyümölcsdesszertek – és a töltött sajtos, amiből sosem elég.",
    btn: "Nézz be a vitrinbe",
    btn2: "Tortát rendelek"
  },
  case: {
    kicker: "A vitrin",
    title: "Kattints egy *sütire*!",
    text: "Így néz ki egy átlagos nap a pultban. Bökj rá a pontokra – a fotón látható árak tájékoztató jellegűek.",
    spots: [
      { x: 52, y: 10, n: "Realisztikus citrom", p: "1 300 Ft", d: "Citrom formájú desszert – kívül citrom, belül krém." },
      { x: 76, y: 12, n: "Snickers", p: "1 190 Ft", d: "Mogyorós-karamellás csokis kis torta." },
      { x: 10, y: 30, n: "Málnás csoki kaland", p: "1 320 Ft", d: "Tej-, cukor- és gluténmentes szelet." },
      { x: 26, y: 31, n: "Kókuszos epres mentes szelet", p: "1 320 Ft", d: "Mentes szelet kókusszal és eperrel." },
      { x: 61, y: 32, n: "Pisztáciás isler", p: "700 Ft", d: "Pisztáciás krémmel töltött isler." },
      { x: 88, y: 30, n: "Puncs szelet", p: "850 Ft", d: "A klasszikus rózsaszín puncs." },
      { x: 13, y: 51, n: "Eszterházy szelet", p: "1 290 Ft", d: "Diós piskóta, vajkrém, a jellegzetes fondant-minta." },
      { x: 33, y: 50, n: "Oreos szelet", p: "1 290 Ft", d: "Oreo keksszel, csokis-tejszínes krémmel." },
      { x: 51, y: 48, n: "Triple csoki", p: "1 190 Ft", d: "Háromféle csokoládékrém rétegesen." },
      { x: 13, y: 70, n: "Málna kocka", p: "750 Ft", d: "Málnazselés, krémes kocka." },
      { x: 42, y: 68, n: "Túró kocka", p: "750 Ft", d: "Túrókrém színes gyümölcsökkel." },
      { x: 56, y: 72, n: "Rákóczi túrós", p: "1 100 Ft", d: "Habos tetejű, lekváros túrós klasszikus." },
      { x: 72, y: 61, n: "Brüsszeli krémes", p: "990 Ft", d: "Leveles tészta, vaníliakrém, málna." },
      { x: 89, y: 62, n: "Francia krémes", p: "", d: "Leveles tészta, vaníliakrém, tejszínhab, karamellmáz." }
    ]
  },
  salty: {
    kicker: "Sós kedvenc",
    title: "A töltött *sajtos*",
    text: "Finom, lágy sajtkrémmel töltött képviselőfánk, a tetején füstölt reszelt sajttal. Pont egy falatnyi finomság, aminek egyszerűen lehetetlen ellenállni! Rendelni is tudtok belőle – hétvégén legtöbbször rendelés nélkül is megtaláljátok.",
    btn: "Kérek belőle"
  },
  coffee: {
    kicker: "Kávé & fagyi",
    title: "Ülj le *egy kicsit*",
    items: [
      { src: "assets/kepek/latte.jpg", t: "Latte art" },
      { src: "assets/kepek/latte-szelet.jpg", t: "Latte macchiato és szelet" },
      { src: "assets/kepek/fagyi.jpg", t: "Fagylaltok a pultban" },
      { src: "assets/kepek/malnas-szelet.jpg", t: "Málnás csokis szelet" },
      { src: "assets/kepek/tortahuto.jpg", t: "Egész torták a hűtőben" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Torta, sütemény, *sajtos* – rendelésre",
    text: "Írjátok meg, mit és mikorra kértek – visszahívunk vagy Messengeren válaszolunk.",
    address: "2234 Maglód, Martinovics tér 7.",
    phone: "+36 29 815 684",
    facebook: "https://www.facebook.com/people/Horv%C3%A1th-Cukr%C3%A1szda-Magl%C3%B3d/61582311847409/",
    mapq: "Horváth Cukrászda, Maglód, Martinovics tér 7"
  },
  footer: { text: "Sütemények, torták, fagylalt és kávé Maglódon, a Martinovics téren." }
};
