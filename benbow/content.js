/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Előtte–utána", href: "#elotte-utana" },
    { label: "Kezelések", href: "#kezelesek" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Időpont", href: "#idopont" },
    { label: "Hol vagyunk", href: "#szalon" }
  ],
  meta: {
    title: "Benbow kutyakozmetika – Kiskunfélegyháza",
    description: "Kutyakozmetika Kiskunfélegyházán, a Bajcsy-Zsilinszky utcában: fürdetés, nyírás, szőrformázás kicsiknek és nagyoknak. Nézze meg az előtte–utána képeket, és kérjen időpontot az oldalon."
  },
  brand: { name: "Benbow", tag: "Kutyakozmetika · Kiskunfélegyháza" },
  hero: {
    kicker: "Kutyakozmetika · Kiskunfélegyháza",
    title: "A szépség *nem méret* kérdése",
    text: "Fürdetés, nyírás és szőrformázás kicsiknek és nagyoknak – modern, nyugodt szalonban, a Bajcsy-Zsilinszky utcában.",
    btn: "Időpontot kérek",
    btn2: "Előtte–utána képek",
    img: "assets/hero-maltipoo.jpg",
    alt: "Frissen nyírt krémszínű maltipoo a kozmetikai asztalon",
    img2: "assets/hero-cavalier.jpg",
    alt2: "Cavalier king charles spániel a kozmetika után",
    rating: "4,9",
    ratingText: "Google-értékelés · 50 vélemény"
  },
  offer: {
    kicker: "Szolgáltatások",
    title: "Minden, amire a *kutyájának* szüksége van",
    intro: "Kistestű és nagytestű kutyákat is várunk – a frizurát mindig a gazdival beszéljük meg.",
    items: [
      { title: "Teljes kozmetika", text: "Fürdetés, szárítás, kifésülés és nyírás – fajtatiszta és keverék kutyáknak.", img: "assets/kutyik/shihtzu.jpg", alt: "Shih tzu frissen kozmetikázva" },
      { title: "Nagytestű kutyák", text: "Szamojéd, spicc, retriever: alapos fürdetés, szárítás és aljszőrzet-kifésülés.", img: "assets/kutyik/szamojed.jpg", alt: "Hófehér szamojéd a kozmetika után" },
      { title: "Fajtára szabott forma", text: "Maltipoo, bichon, cavapoo – a fajtának vagy a gazdi kérésének megfelelő frizura.", img: "assets/kutyik/cavapoo.jpg", alt: "Krémszínű cavapoo kék masnival" },
      { title: "Karom, fül, kölyök első kozmetika", text: "Karomvágás, fültisztítás, és óvatos első alkalom a kölyköknek.", img: "assets/kutyik/malta.jpg", alt: "Fehér máltai selyemkutya fekszik az asztalon" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "Kiskunfélegyházi kutyakozmetika, *szeretettel*",
    text: "A Benbow kutyakozmetika Kiskunfélegyházán, a Bajcsy-Zsilinszky Endre utcában várja a kutyusokat és gazdijaikat. Kicsiket és nagyokat egyaránt – mert a szépség nem méret kérdése.",
    text2: "A munkánkat a legjobban az előtte–utána képek mutatják. Fontos nekünk, hogy a kutya nyugodtan, jó élménnyel és szépen menjen haza.",
    img: "assets/kutyik/szamojed.jpg",
    alt: "Szamojéd a Benbow szalonjában",
    facts: [
      { n: "4,9 ★", t: "Google-értékelés" },
      { n: "50", t: "vélemény a Google-ben" },
      { n: "Kicsik", t: "és nagyok is" }
    ]
  },
  gallery: {
    kicker: "Előtte–utána",
    title: "Így mennek *haza*",
    intro: "Néhány vendégünk a kezelés előtt és után. Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalunkon →",
    images: [
      { src: "assets/elotte-utana/maltipoo.jpg", alt: "Maltipoo előtte és utána" },
      { src: "assets/elotte-utana/cavalier.jpg", alt: "Cavalier king charles spániel előtte és utána" },
      { src: "assets/elotte-utana/szamojed.jpg", alt: "Szamojéd előtte és utána" },
      { src: "assets/elotte-utana/shihtzu.jpg", alt: "Shih tzu előtte és utána" },
      { src: "assets/elotte-utana/spicc.jpg", alt: "Spicc előtte és utána" },
      { src: "assets/elotte-utana/bichon.jpg", alt: "Bichon előtte és utána" },
      { src: "assets/elotte-utana/fekete.jpg", alt: "Fekete göndör szőrű kutya előtte és utána" },
      { src: "assets/elotte-utana/malta.jpg", alt: "Máltai selyemkutya előtte és utána" },
      { src: "assets/elotte-utana/cavapoo.jpg", alt: "Cavapoo előtte és utána" }
    ]
  },
  order: {
    kicker: "Időpontkérés",
    title: "Így kérhet *időpontot*",
    intro: "Telefonon, e-mailben vagy az alábbi űrlapon kérhet időpontot.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg a kutya fajtáját, korát és hogy milyen kezelést kér." },
      { title: "Időpontot egyeztetünk", text: "Visszajelzünk egy szabad időponttal." },
      { title: "Kozmetika", text: "Nyugodt környezetben, türelemmel kezeljük a kutyát." },
      { title: "Hazaviheti", text: "Szólunk, amikor elkészült a kutyus." }
    ],
    tip: "Tipp: a göndör szőrű fajtáknál (maltipoo, bichon, uszkár) 4–6 hetente érdemes jönni, így nem csomósodik a bunda."
  },
  visit: {
    kicker: "Szalon",
    title: "Kiskunfélegyházán *várjuk*",
    text: "Kérjük, érkezés előtt egyeztessen időpontot.",
    address: "6100 Kiskunfélegyháza, Bajcsy-Zsilinszky Endre u. 47.",
    hours: ["Kezelés: előre egyeztetett időpontban", "Időpontkérés telefonon, e-mailben vagy az oldalon"],
    mapq: "Benbow kutyakozmetika, Kiskunfélegyháza, Bajcsy-Zsilinszky Endre utca 47."
  },
  contact: {
    kicker: "Időpontkérés",
    title: "Kérjen *időpontot*",
    text: "Írja meg röviden a kutya adatait, és hamarosan visszajelzünk egy szabad időponttal.",
    phone: "+36 70 543 7354",
    email: "sbenc0909@gmail.com",
    messenger: "",
    facebook: "https://www.facebook.com/profile.php?id=61579780671923"
  },
  footer: { text: "Kutyakozmetika Kiskunfélegyházán – kicsiknek és nagyoknak." }
};
