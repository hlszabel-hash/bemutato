/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Torták", href: "#tortak" },
    { label: "Hány szelet?", href: "#szelet" },
    { label: "Vendégeink", href: "#velemenyek" },
    { label: "Rendelés", href: "#rendeles" },
    { label: "Kuckó", href: "#kucko" }
  ],
  meta: {
    title: "Sütikuckó – torták, esküvői torták, sütemények Kecskeméten",
    description: "Kecskeméti cukrászda és tortaműhely a Katonatelepen: esküvői és születésnapi torták, egyedi formatorták, szeletes sütemények, aprósütemény. Rendelés telefonon vagy az oldalon."
  },
  brand: { name: "Sütikuckó", tag: "Cukrászda · Kecskemét" },
  hero: {
    kicker: "Cukrászda és tortaműhely · Kecskemét",
    title: "Torták, amikre *évekig* emlékeznek",
    text: "Esküvői torták élő virággal, mesés születésnapi formatorták és friss szeletes sütemények – kézzel, a kecskeméti Sütikuckóból.",
    btn: "Tortát rendelek",
    btn2: "Nézze meg a tortákat",
    img: "assets/tortak/eskuvoi-emeletes.jpg",
    alt: "Négyszintes, fehér krémes esküvői torta levendulával és fenyőággal",
    rating: "4,7",
    ratingText: "192 Google-értékelés"
  },
  offer: {
    kicker: "Torták",
    title: "Minden alkalomra *saját* torta",
    intro: "Az ünnepi tortákat rendelésre, egyedileg készítjük – az ízeket, a méretet és a díszítést együtt beszéljük meg.",
    items: [
      { title: "Esküvői torták", text: "Emeletes torták, akár minden szint más ízzel, élő virággal díszítve – kiszállítással.", img: "assets/tortak/eskuvoi-emeletes.jpg", alt: "Emeletes esküvői torta" },
      { title: "Formatorták gyerekeknek", text: "Lovagvár, tűzoltóautó, kedvenc mesehős – amit a gyerek kitalál.", img: "assets/tortak/var-torta.jpg", alt: "Lovagvár formájú születésnapi torta sárkánnyal és lovagokkal" },
      { title: "Születésnapi és ünnepi torták", text: "Virággal, csokoládé-díszekkel, felirattal – felnőtteknek is.", img: "assets/tortak/csokolade-diszes.jpg", alt: "Két torta csokoládé díszekkel" },
      { title: "Szeletes sütemények", text: "Friss szeletek a kuckóban: gyümölcsös, krémes, csokoládés.", img: "assets/tortak/afonyas-szelet.jpg", alt: "Áfonyás-krémes tortaszelet" }
    ]
  },
  sizes: {
    kicker: "Hány szelet kell?",
    title: "Segítünk *kiszámolni*",
    intro: "Kattintson a vendégek számára – megmutatjuk, milyen tortával érdemes számolni. Tájékoztató, a végleges méretet együtt beszéljük meg.",
    rows: [
      { n: "8–10 fő", t: "Kisebb kerek torta (kb. 20 cm)", d: "Családi szülinap, névnap" },
      { n: "12–16 fő", t: "Nagyobb kerek torta (kb. 24–26 cm)", d: "Gyerekzsúr, baráti ünnep" },
      { n: "20–30 fő", t: "Kétszintes torta", d: "Keresztelő, kerek évforduló" },
      { n: "40–80 fő", t: "Három-négy szintes torta", d: "Esküvő, nagy családi ünnep" },
      { n: "80 fő fölött", t: "Emeletes torta + kínáló szeletek", d: "Nagy esküvő, céges rendezvény" }
    ]
  },
  reviews: {
    kicker: "Vendégeink",
    title: "Akik már *rendeltek*",
    items: [
      { q: "A 4 szintes esküvői tortánkban minden szint más ízű volt, és mind nagyon finom lett. Időben érkeztek, a díszítés gyönyörűre sikerült.", a: "Laura, Google-vélemény" },
      { q: "2018 óta rendelünk tőlük, mióta az esküvőnk volt – minden szülinapra. Még nem csalódtunk.", a: "Csaba, Google-vélemény" },
      { q: "Csodálatos esküvői tortákat készítettek nekünk, kinézetre gyönyörű, ízre nagyon finom. Az aprósütik is…", a: "Dorottya, Google-vélemény" }
    ]
  },
  about: {
    kicker: "A kuckó",
    title: "Kis cukrászda, *nagy* ünnepekhez",
    text: "A Sütikuckó Kecskeméten, a Katonatelepen várja a vendégeket friss süteményekkel. A torták rendelésre, kézzel készülnek – az egyszerű születésnapitól a négyszintes esküvői tortáig.",
    text2: "Sok család évek óta minden ünnepére tőlünk rendel. Ünnepek és Valentin-nap előtt érdemes időben szólni – az oldalon ezt bármikor megteheti.",
    img: "assets/tortak/bejarat.jpg",
    alt: "A Sütikuckó bejárata fa ajtóval és cégtáblával",
    facts: [
      { n: "4,7 ★", t: "192 Google-értékelés" },
      { n: "7 600", t: "követő a Facebookon" },
      { n: "Kiszállítás", t: "esküvőkre is" }
    ]
  },
  gallery: {
    kicker: "Képek",
    title: "A kuckóból *frissen*",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Még több torta a Facebook-oldalunkon →",
    images: [
      { src: "assets/tortak/eskuvoi-emeletes.jpg", alt: "Négyszintes esküvői torta" },
      { src: "assets/tortak/var-torta.jpg", alt: "Lovagvár torta" },
      { src: "assets/tortak/viragos-torta.jpg", alt: "Fehér torta rózsaszín virágokkal és tortadísszel" },
      { src: "assets/tortak/barackos-szelet.jpg", alt: "Barackos-krémes szelet csokoládés piskótával" },
      { src: "assets/tortak/tuzoltoautos-torta.jpg", alt: "Csokoládés torta tűzoltóautóval és eperrel" },
      { src: "assets/tortak/csokolade-diszes.jpg", alt: "Torták csokoládé díszekkel" },
      { src: "assets/tortak/afonyas-szelet.jpg", alt: "Áfonyás tortaszelet" },
      { src: "assets/tortak/bejarat.jpg", alt: "A Sütikuckó bejárata" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Így rendelhet *tortát*",
    steps: [
      { title: "Megírja", text: "Mikorra, hány főre, milyen alkalomra – és ha van ötlete a díszítésre." },
      { title: "Egyeztetünk", text: "Visszahívjuk, és megbeszéljük az ízeket, a méretet, az árat." },
      { title: "Elkészítjük", text: "Kézzel, frissen, a megbeszélt napra." },
      { title: "Átveszi", text: "A kuckóban – esküvői tortát ki is szállítunk." }
    ],
    tip: "Tipp: esküvői tortát 2–3 hónappal, születésnapi tortát 1–2 héttel előre érdemes rendelni."
  },
  visit: {
    kicker: "Kuckó",
    title: "Kecskeméten, a Katonatelepen *várjuk*",
    text: "Friss szeletek, sütemények és kávé – a tortákat itt is átveheti.",
    address: "6000 Kecskemét, Aranyeső utca 8.",
    hours: ["Nyitvatartás: a Facebook-oldalunkon", "Tortarendelés: telefonon, e-mailben vagy az oldalon"],
    mapq: "Sütikuckó, Kecskemét, Aranyeső utca 8."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *tortát*",
    text: "Írja meg röviden, mit szeretne, és hamarosan visszajelzünk.",
    phone: "+36 30 382 9649",
    email: "sutikucko44@gmail.com",
    facebook: "https://www.facebook.com/sutikucko"
  },
  footer: { text: "Torták, esküvői torták és sütemények Kecskeméten." }
};
