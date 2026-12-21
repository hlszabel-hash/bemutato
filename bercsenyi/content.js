/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Rendelés lépésenként", href: "#varazslo" },
    { label: "Bejgli & aprósüti", href: "#unnep" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Torták", href: "#tortak" },
    { label: "Elérhetőség", href: "#kapcsolat" }
  ],
  meta: {
    title: "Bercsényi Cukrászda – Kapuvár, Bercsényi utca 6.",
    description: "Kézműves, házi jellegű aprósütemények, torták, egyedi formatorták és szeletes sütik Kapuváron. Bejgli 7 ízben, diabetikus és tejmentes változatban is."
  },
  hero: {
    kicker: "Kapuvár · Bercsényi u. 6.",
    title: "Nézz be a *vitrinbe!*",
    text: "Kézműves, házi jellegű aprósütemények, torták, egyedi formatorták és szelet sütik nagy választékban – rendelhetők és kaphatók!",
    btn: "Rendelek",
    btn2: "Mi van ma a pultban?",
    badge: "Bejgli 7 ízben – diabetikus és tejmentes is",
    shelves: [
      { src: "assets/kepek/vitrin1.jpg", t: "Felső polc" },
      { src: "assets/kepek/vitrin4.jpg", t: "Középső polc" },
      { src: "assets/kepek/vitrin6.jpg", t: "Alsó polc" }
    ]
  },
  wizard: {
    kicker: "Rendelés lépésenként",
    title: "Négy kattintás, és *kész* a rendelésed",
    text: "Válaszd ki, mit szeretnél, és mi összeállítjuk az üzenetet. Elküldés előtt még átírhatod.",
    what: ["Bejgli", "Torta", "Aprósüti", "Szelet sütik"],
    kinds: ["Hagyományos", "Diabetikus", "Tejmentes"],
    flavors: ["Diós", "Mákos", "Más ízben (megírom)"]
  },
  xmas: {
    kicker: "Ünnepi asztalra",
    title: "Bejgli, *aprósüti*, mézes",
    text: "Készülnek a bejglik, 7 ízben kaphatók – adalékanyag- és tartósítószer-mentesen! Diabetikus és tejmentes változatban is. Plusz aprósüti és torta is vár rád.",
    items: [
      { src: "assets/kepek/bejgli.jpg", t: "Frissen sült bejglik" },
      { src: "assets/kepek/aprosuti.jpg", t: "Aprósüti tálcán" }
    ],
    hours: [
      { d: "December 15–22.", h: "11:00–18:00" },
      { d: "December 23.", h: "11:00–20:00" },
      { d: "December 24–25–26.", h: "zárva" },
      { d: "December 27–31.", h: "11:00–16:00" }
    ],
    note: "December 23-án a torta- és sós aprósüti-rendelésekért 15 órától lehet jönni."
  },
  vitrin: {
    kicker: "Vitrin",
    title: "Ma is várunk *sok finomsággal!*",
    items: [
      { src: "assets/kepek/vitrin2.jpg", t: "Krémes szeletek" },
      { src: "assets/kepek/vitrin3.jpg", t: "Habos-gyümölcsös polc" },
      { src: "assets/kepek/vitrin5.jpg", t: "Torták szeletre" },
      { src: "assets/kepek/vitrin7.jpg", t: "Színes kockák" },
      { src: "assets/kepek/vitrin8.jpg", t: "Gyümölcsös sütik" },
      { src: "assets/kepek/vitrin9.jpg", t: "Hétvégi kínálat" },
      { src: "assets/kepek/vitrin10.jpg", t: "Réteges szeletek" }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Egyedi *formatorták*",
    text: "Születésnapra, keresztelőre, esküvőre – írd meg, hány főre és milyen alkalomra, és együtt kitaláljuk.",
    items: [
      { src: "assets/kepek/tortak.jpg", t: "Torták a műhelyből" },
      { src: "assets/kepek/torta-feher.jpg", t: "Fehér rózsás torta" },
      { src: "assets/kepek/torta-krem.jpg", t: "Krémrózsás ünnepi torta" }
    ]
  },
  contact: {
    kicker: "Elérhetőség",
    title: "Gyere és *válogass!*",
    address: "9330 Kapuvár, Bercsényi u. 6.",
    phone: "(30) 688 1226",
    hours: "Általában 11–18 óráig – az aktuális nyitvatartás a Facebookon",
    facebook: "https://www.facebook.com/p/Bercs%C3%A9nyi-Cukr%C3%A1szda-100063764911506/",
    instagram: "bercsenyi_cukraszda_kapuvar",
    mapq: "Bercsényi Cukrászda, Kapuvár, Bercsényi u. 6"
  },
  footer: { text: "Kézműves, házi jellegű sütemények Kapuváron." }
};
