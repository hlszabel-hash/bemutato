/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Napszakok", href: "#napszak" },
    { label: "Ünnepre", href: "#unnep" },
    { label: "Képek", href: "#kepek" },
    { label: "Nyitvatartás", href: "#kapcsolat" }
  ],
  meta: {
    title: "Tolnai Édesem – Cukrászda és Pékség, Tolna, Alkotmány u. 22.",
    description: "Helyben készített pékáru, cukrászsütemények, tojásos reggelik, bisztró ételek és kávé Tolnán – minden nap reggel 6-tól este 9-ig."
  },
  hero: {
    kicker: "Tolna · Alkotmány utca 22.",
    title: "Reggel *pékség*, délután *cukrászda*.",
    text: "Helyben készített pékáru, cukrászsütemények, tojásos reggelik, bisztró ételek és isteni kávé – hétköznap reggel 6-tól, hétvégén 7-től, este 9-ig.",
    btn: "Mi van most?",
    btn2: "Rendelek"
  },
  day: {
    kicker: "Napszak-választó",
    title: "Mikor *jössz*?",
    slots: [
      { k: "reggel", label: "Reggel", time: "6:00–10:00", h: "Friss pékáru és tojásos reggeli", p: "Kakaós csiga, croissant, pogácsa egyenesen a sütőből – mellé egy kávé, vagy ülj le egy tojásos reggelire.", src: "assets/kepek/kakaos-csiga.jpg" },
      { k: "del", label: "Délben", time: "11:00–15:00", h: "Bisztró ételek", p: "Gyors, meleg ebéd és szendvicsek – annak, aki munkából ugrik be.", src: "assets/kepek/croissant.jpg" },
      { k: "delutan", label: "Délután", time: "15:00–18:00", h: "Sütemény és kávé", p: "Rétes, krémesek, pohárdesszertek – a pult délután a legszínesebb.", src: "assets/kepek/retes.jpg" },
      { k: "este", label: "Este", time: "18:00–21:00", h: "Egy szelet hazafelé", p: "Este kilencig nyitva vagyunk: vacsora utáni desszert, vagy holnapi reggeli péksütemény.", src: "assets/kepek/epres-kehely.jpg" }
    ]
  },
  feast: {
    kicker: "Ünnepre",
    title: "Bejgli, süti box, *ajándékutalvány*",
    items: [
      { h: "Bejglik", p: "Klasszikus mákos és diós, és különleges ízek is – előrendelésre." },
      { h: "Süti boxok", p: "Válogatott aprósütemények dobozban – ajándéknak vagy az ünnepi asztalra." },
      { h: "Mézeskalács tészta", p: "Kész tészta otthoni sütéshez, díszítéshez." },
      { h: "Ajándékutalvány", p: "Ha nem tudod, mit szeret: egy reggeli, egy torta, egy kávé – ő választ." }
    ]
  },
  gallery: {
    kicker: "A pultból",
    title: "Így néz ki egy *nap* nálunk",
    items: [
      { src: "assets/kepek/pekaru-pult.jpg", t: "Péksütemények a pultban" },
      { src: "assets/kepek/pogacsa-espresso.jpg", t: "Pogácsa és presszókávé" },
      { src: "assets/kepek/retes.jpg", t: "Meggyes-mákos rétes" },
      { src: "assets/kepek/pohardesszert.jpg", t: "Pohárdesszert pisztáciával" },
      { src: "assets/kepek/sajtos-pogacsa.jpg", t: "Sajtos pogácsa kávéval" },
      { src: "assets/kepek/szelet-kave.jpg", t: "Szelet és kávé" }
    ]
  },
  contact: {
    kicker: "Nyitvatartás és rendelés",
    title: "Gyertek be, vagy *írjatok* nekünk!",
    text: "Tortát, bejglit, süti boxot előre is rendelhettek – írjátok meg, mit és mikorra kértek.",
    address: "7130 Tolna, Alkotmány utca 22.",
    phone: "+36 30 418 5748",
    email: "edesem.tolna@gmail.com",
    hours: "Hétfő–péntek 6:00–21:00 · szombat–vasárnap 7:00–21:00",
    facebook: "https://www.facebook.com/edesemcukraszdaespekseg/",
    mapq: "Édesem cukrászda és pékség, Tolna, Alkotmány u. 22"
  },
  footer: { text: "Helyben készített pékáru és cukrászsütemények Tolnán." }
};
