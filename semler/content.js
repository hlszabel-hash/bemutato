/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Vitrin", href: "#vitrin" },
    { label: "Szülinapi torta", href: "#szulinap" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Rendelés", href: "#kapcsolat" }
  ],
  meta: {
    title: "Semler Cuki – cukrászda Dunaharasztin, Magyar u. 26.",
    description: "Unikornisos, szivárványos és egyedi születésnapi torták, házi jellegű sütemények, sajttorták Dunaharasztin. Rendelés előre."
  },
  hero: {
    kicker: "Dunaharaszti · Magyar utca 26.",
    title: "Szivárvány, unikornis, *boldog* szülinap.",
    text: "Egyedi gyerektorták és házi jellegű sütemények – a vitrinből szeletre, vagy rendelésre egészben.",
    btn: "Tortát tervezek",
    btn2: "Mi van a vitrinben?"
  },
  shelf: {
    kicker: "A vitrin",
    title: "Ma a *pultban*",
    text: "Szeletre, dobozba, elvitelre. A kínálat naponta változik – a Facebookon mindig megírjuk, mi friss.",
    items: [
      { src: "assets/kepek/vitrin1.jpg", t: "Torták szeletre" },
      { src: "assets/kepek/vitrin2.jpg", t: "Sajttorták, gyümölcsös szeletek" },
      { src: "assets/kepek/vitrin3.jpg", t: "Krémesek, rétegesek" },
      { src: "assets/kepek/vitrin4.jpg", t: "Házi jellegű sütemények" }
    ]
  },
  bday: {
    kicker: "Szülinapi torta-tervező",
    title: "Hány *éves* lesz?",
    text: "Válaszd ki a témát és az életkort – megmutatjuk, milyen lesz. A végleges díszítést mindig egyeztetjük.",
    note: "A demóban a szám csak rajzolt előnézet – a valódi tortán cukormáz-szám vagy gyertya kerül rá.",
    items: [
      { h: "Unikornis", p: "Szivárványos fondant, kis unikornis a tetején.", src: "assets/kepek/unikornis.jpg" },
      { h: "Szivárvány", p: "Rózsaszín alap, felhők és szivárvány – kicsiknek.", src: "assets/kepek/harmas.jpg" },
      { h: "Tehénfoltos", p: "Csokis-fehér foltok, egyedi felirattal.", src: "assets/kepek/tehenes.jpg" }
    ]
  },
  hours: {
    kicker: "Nyitvatartás",
    title: "Mikor jöhetsz *be*?",
    days: "Hétfő: zárva · Kedd–péntek: 11–18 · Szombat–vasárnap: 10–18"
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendelj *előre*!",
    text: "Szülinapi torta, ünnepi sütemény, sajttorta-válogatás – írd meg, mikorra és hány főre, és visszajelzünk.",
    address: "2330 Dunaharaszti, Magyar u. 26.",
    phone: "+36 20 337 4068",
    messenger: "https://m.me/semler.cuki",
    facebook: "https://www.facebook.com/semler.cuki",
    mapq: "Semler cukrászati üzlet, Dunaharaszti, Magyar u. 26"
  },
  footer: { text: "Egyedi gyerektorták és házi jellegű sütemények Dunaharasztin." }
};
