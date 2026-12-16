/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Mikor jössz?", href: "#napszak" },
    { label: "Mézeskalács", href: "#mezi" },
    { label: "Sütik", href: "#sutik" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "ÉdesCake Macaronozó – reggeli, makaron, mézeskalács, Paks",
    description: "Pici kuckó franciás hangulattal Pakson: reggelik, makaron, kézzel díszített mézeskalács, torták és finom kávé. Rendelj online!"
  },
  brand: { name: "ÉdesCake", tag: "Macaronozó · Paks" },
  hero: {
    kicker: "Paks, Villany u. 2/B",
    title: "Pici kuckó, *franciás* hangulattal",
    text: "Ahol mindig süti illat terjeng és finom kávé vár: reggeli, makaron, kézzel díszített mézeskalács és torta – szeretettel, minden nap.",
    btn: "Mikor jössz?",
    btn2: "Rendelek",
    image: { src: "assets/kepek/uzlet-bejarat.jpg", alt: "Az ÉdesCake bejárata ünnepi díszben" },
    stat: "115 Google-vélemény · 3000 követő"
  },
  day: {
    kicker: "Mikor jössz?",
    title: "Minden napszaknak *megvan* a maga sütije",
    text: "Válaszd ki, mikor jönnél, és megmutatjuk, mi vár.",
    slots: [
      { t: "Reggel", h: "8:00", title: "Reggeli, ahogy szereted", text: "Avokádós pirítós, bagel, tojásos tál, granola friss gyümölccsel – és mellé egy jó kávé.", imgs: ["assets/kepek/avokados-piritos.jpg", "assets/kepek/granola.jpg", "assets/kepek/bagel.jpg"] },
      { t: "Délben", h: "12:00", title: "Könnyű ebéd, sós falatok", text: "Friss saláták, pogácsa, tojásos tál – gyors, de házias.", imgs: ["assets/kepek/tojasos-salata.jpg", "assets/kepek/pogacsa.jpg", "assets/kepek/reggeli-tal.jpg"] },
      { t: "Délután", h: "16:00", title: "Kávé és makaron", text: "Latte, jeges kávé, forró csoki pillecukorral – mellé makaron vagy egy szelet torta.", imgs: ["assets/kepek/makron.jpg", "assets/kepek/jeges-kave.jpg", "assets/kepek/forro-csoki.jpg"] },
      { t: "Hétvégén", h: "10:00", title: "Gofri, pite, workshop", text: "Gyümölcsös gofri, házi pite – és alkalmanként workshopok, ahol együtt készítünk ünnepi díszt vagy mézeskalácsot.", imgs: ["assets/kepek/gofri.jpg", "assets/kepek/szives-pite.jpg", "assets/kepek/latte-osz.jpg"] }
    ]
  },
  cookies: {
    kicker: "Mézeskalács",
    title: "Kézzel festett *kis mesék*",
    text: "Rókák, sünik, baglyok és madárijesztők – minden mézeskalács kézzel díszítve. Ajándéknak, ültetőkártyának, céges csomagba is rendelhető.",
    images: [
      { src: "assets/kepek/mezi-roka.jpg", alt: "Erdei állatos mézeskalácsok" },
      { src: "assets/kepek/mezi-kockak.jpg", alt: "Mintás mézeskalács-kockák" },
      { src: "assets/kepek/mezi-erdei.jpg", alt: "Rókás, mókusos mézeskalácsok" },
      { src: "assets/kepek/mezi-madarijeszto.jpg", alt: "Madárijesztős mézeskalácsok" }
    ]
  },
  sweets: {
    kicker: "Sütik és torták",
    title: "A pultból, *egész* tortában is",
    items: [
      { src: "assets/kepek/csokis-szelet.jpg", t: "Csokoládés szelet" },
      { src: "assets/kepek/sajttorta.jpg", t: "Sajttorta" },
      { src: "assets/kepek/makos-torta.jpg", t: "Mákos-vaníliás torta" },
      { src: "assets/kepek/pite-szelet.jpg", t: "Gyümölcsös pite" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Torta, mézi, *makaron*",
    text: "Írd meg, mit szeretnél és mikorra – visszajelzünk. Céges ajándékcsomagot és ültetőkártyának szánt mézeskalácsot is vállalunk."
  },
  contact: {
    address: "7030 Paks, Villany u. 2/B",
    phone: "06 20 511 5902",
    email: "edescake19@gmail.com",
    hours: "Nyitvatartás: a Google-adatlap szerint",
    facebook: "https://www.facebook.com/edescakemacaronozo",
    mapq: "ÉdesCake Macaronozó, Paks, Villany u. 2/B"
  },
  footer: { text: "Pici kuckó franciás hangulattal, Pakson." }
};
