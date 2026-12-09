/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Lovaglás", href: "#lovaglas" },
    { label: "Melyik illik Önhöz?", href: "#valaszto" },
    { label: "Rólam", href: "#rolam" },
    { label: "Képek", href: "#kepek" },
    { label: "Jelentkezés", href: "#jelentkezes" }
  ],
  meta: {
    title: "Szabó Levente lovasedző – lovasoktatás és tereplovaglás Cegléden",
    description: "Lovasoktatás, tereplovaglás és lovak képzése Cegléden, Szabó Levente lovasedzővel. Jelentkezés telefonon, e-mailben vagy az oldalon."
  },
  brand: { name: "Szabó Levente", tag: "Lovasedző · Cegléd" },
  hero: {
    kicker: "Lovasedző · Cegléd",
    title: "Lovaglás a ceglédi *határban*",
    text: "Lovasoktatás kezdőknek és haladóknak, tereplovaglás a mezőkön és az erdőszélen, valamint lovak képzése – türelemmel, a ló és a lovas tempójában.",
    btn: "Jelentkezem lovasórára",
    btn2: "Képek",
    img: "assets/hero-pipacsmezo.jpg",
    alt: "Lovas vágtában a pipacsos mezőn",
    img2: "assets/hero-lo-legelon.jpg",
    alt2: "Sárga ló legel a füves karámban",
    rating: "4,7",
    ratingText: "136 Google-értékelés alapján"
  },
  offer: {
    kicker: "Kínálat",
    title: "Lovaglás *minden* szinten",
    intro: "Pálya, fedett pálya és a ceglédi határ – egész évben van hol lovagolni.",
    items: [
      { title: "Lovasoktatás", text: "Kezdő szinttől a haladóig, egyéni figyelemmel – az alapoktól a magabiztos lovaglásig.", img: "assets/kepek/palya.jpg", alt: "Lovaglás a homokos pályán" },
      { title: "Tereplovaglás", text: "Kilovaglás a mezőkön és az erdőszélen, a lovasok tudásához igazítva.", img: "assets/kepek/terep-erdoben.jpg", alt: "Tereplovaglás az erdei ösvényen" },
      { title: "Lovak képzése", text: "Fiatal lovak betanítása, problémás lovak átképzése – türelmes, következetes munkával.", img: "assets/kepek/fedett-palya.jpg", alt: "Felnyergelt ló a fedett pályán" },
      { title: "Lovas élmény", text: "Közös lovaglás barátokkal, családdal – alkalmanként vagy rendszeresen.", img: "assets/kepek/terep-mezon.jpg", alt: "Két lovas a nyári mezőn" }
    ]
  },
  about: {
    kicker: "Rólam",
    title: "Szabó Levente vagyok, *lovasedző*",
    text: "Cegléden, a Nagy Pál dűlőben tanítok lovagolni és képzek lovakat. Fontos számomra, hogy a ló és a lovas is biztonságban, jó hangulatban fejlődjön.",
    text2: "„Nemes jellem, irigység nélküli barátság, hiúság nélküli szépség. Szolgálatra kész, de mégsem szolga.” – így gondolok a lóra, és így is bánok vele.",
    img: "assets/lo-az-istallonal.jpg",
    alt: "Pej ló az istálló fa fala mellett",
    facts: [
      { n: "4,7 ★", t: "Google-értékelés" },
      { n: "136", t: "értékelés a Google-ben" },
      { n: "Terep", t: "és pálya is" }
    ]
  },
  gallery: {
    kicker: "Képek",
    title: "Lovaglás a *ceglédi* határban",
    intro: "Kilovaglások, pálya és lovaink. Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalamon →",
    images: [
      { src: "assets/hero-pipacsmezo.jpg", alt: "Vágta a pipacsos mezőn" },
      { src: "assets/kepek/terep-mezon.jpg", alt: "Két lovas a nyári mezőn" },
      { src: "assets/kepek/terep-erdoben.jpg", alt: "Tereplovaglás az erdőben" },
      { src: "assets/kepek/lovaglas-alkonyat.jpg", alt: "Lovaglás a füves pályán délután" },
      { src: "assets/hero-lo-legelon.jpg", alt: "Ló a legelőn" },
      { src: "assets/kepek/palya.jpg", alt: "A lovaspálya" },
      { src: "assets/kepek/fedett-palya.jpg", alt: "Ló a fedett pályán" },
      { src: "assets/lo-az-istallonal.jpg", alt: "Ló az istálló mellett" }
    ]
  },
  order: {
    kicker: "Jelentkezés",
    title: "Így kezdhet *nálam*",
    intro: "Telefonon, e-mailben vagy az alábbi űrlapon jelentkezhet.",
    steps: [
      { title: "Megkeres", text: "Írja meg, ki lovagolna, hány éves és lovagolt-e már – vagy mit szeretne a lovával." },
      { title: "Időpontot egyeztetünk", text: "Visszajelzek egy szabad időponttal." },
      { title: "Első alkalom", text: "Megismerkedés a lóval, felmérjük a tudást, és megbeszéljük a célokat." },
      { title: "Rendszeres edzés", text: "Saját tempóban haladunk, a pályától a terepig." }
    ],
    tip: "Tipp: tavasszal és nyáron gyorsan betelnek az időpontok – érdemes télen jelentkezni."
  },
  visit: {
    kicker: "Helyszín",
    title: "Cegléden, a Nagy Pál dűlőben *várom*",
    text: "Érkezés előtt kérem, egyeztessen időpontot.",
    address: "2700 Cegléd, Nagy Pál dűlő 13.",
    hours: ["Órák: előre egyeztetett időpontban", "Jelentkezés telefonon, e-mailben vagy az oldalon"],
    mapq: "Szabo Levente Horse Trainer Lovas Edző, Cegléd, Nagy Pál dűlő 13."
  },
  contact: {
    kicker: "Jelentkezés",
    title: "Jelentkezzen *lovasórára*",
    text: "Írja meg röviden, ki szeretne lovagolni, és hamarosan visszajelzek egy szabad időponttal.",
    phone: "+36 20 228 2213",
    email: "levente0311@gmail.com",
    facebook: "https://www.facebook.com/szaboleventehivatalosoldala"
  },
  footer: { text: "Lovasoktatás, tereplovaglás és lóképzés Cegléden." }
};
