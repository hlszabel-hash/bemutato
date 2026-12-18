/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Árlap", href: "#arlap" },
    { label: "Ország tortái", href: "#orszag" },
    { label: "Torták", href: "#tortak" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Esztrol Süteménybolt – sütemények, torták, bejgli · Zalaegerszeg",
    description: "Esztrol Süteménybolt Zalaegerszegen, az Erdész utcában: zala kocka, zserbó, Magyarország tortái szeletben, bejgli, egyedi torták. Rendelés és árlap."
  },
  brand: { name: "Esztrol", tag: "süteménybolt · Zalaegerszeg" },
  hero: {
    kicker: "Zalaegerszeg · Erdész utca 86.",
    title: "Zala kocka, zserbó és az *ország tortái* – szeletben",
    text: "Klasszikus sütemények házias és normál méretben, Magyarország tortái szeletre, bejgli és teasütemény az ünnepekre. Állítsd össze a tálcát az árlapból, mi bekészítjük.",
    btn: "Összeállítom a tálcát",
    btn2: "Ünnepi nyitvatartás",
    image: { src: "assets/kepek/zserbo.jpg", alt: "Zserbó szeletek a tálcán" },
    tag: "Zala kocka · 820 Ft",
    stat: "417 Google-vélemény · 98% ajánlja · 5 400 követő"
  },
  menuList: {
    kicker: "Árlap",
    title: "Tedd a *tálcára*",
    text: "A „+” gombbal tedd a tálcára, amit kérsz – alul látod az összeget, egy gombbal beírjuk a rendelésbe. Az árak normál szeletre értendők (1 normál = 2 házias). Házias méretből legalább 6 db rendelhető.",
    groups: [
      { t: "Klasszikusok", items: [
        { n: "Zala kocka", p: 820 }, { n: "Zserbó", p: 880 }, { n: "Gyümölcsös krémtúró", p: 860 }, { n: "Oroszkrém", p: 860 },
        { n: "Tiramisu", p: 860 }, { n: "Puncs szelet (csokis)", p: 720 }, { n: "Hatlapos", p: 690 }, { n: "Lajcsi szelet", p: 690 }, { n: "Mézes", p: 690 }, { n: "Mimóza", p: 690 } ] },
      { t: "Torták és roládok szeletre", items: [
        { n: "Őrség zöld aranya", p: 1300 }, { n: "Somlói revolúció", p: 1150 }, { n: "Szabolcsi almás mák", p: 1150 }, { n: "Szentivánéji álom (cukormentes)", p: 1350 },
        { n: "Cukormázas torta (EX-Dobos)", p: 900 }, { n: "Csoki rolád", p: 740 }, { n: "Piskóta rolád", p: 580 }, { n: "Gesztenyés puding", p: 940 } ] },
      { t: "Mini sütik (házias)", items: [
        { n: "Mini Marlenka", p: 450 }, { n: "Fondános puncs szelet", p: 500 }, { n: "Hólabda", p: 550 }, { n: "Kosárka", p: 550 },
        { n: "Mini málnás sajttorta", p: 500 }, { n: "Mini képviselőfánk", p: 500 }, { n: "Mini Sacher torta", p: 500 } ] },
      { t: "Ünnepre", items: [
        { n: "Bejgli 50 dkg (diós, mákos, gesztenyés)", p: 3900 }, { n: "Vegyes teasütemény 50 dkg", p: 3400 }, { n: "Moszkauer 25 dkg", p: 2200 }, { n: "Piskóta rolád, egész szál", p: 9000 } ] }
    ]
  },
  country: {
    kicker: "Magyarország tortái",
    title: "Az ország tortái – *nálunk szeletben*",
    text: "Nem kell elutazni értük: a díjnyertes tortákat szeletre is megkapod a pultunkban.",
    years: [
      { y: "2012", n: "Szabolcsi almás mák", d: "Mák és alma – Szabolcs ízei egy szeletben." },
      { y: "2014", n: "Somlói revolúció", d: "A somlói galuska tortává alakulva." },
      { y: "2016", n: "Őrség zöld aranya", d: "Tökmagos, a nyugati végek tortája – szomszédunk, az Őrség." },
      { y: "2020", n: "Szentivánéji álom", d: "Az év cukormentes tortája, cukor nélkül is ünnepi." }
    ]
  },
  cakes: {
    kicker: "Torták",
    title: "Űrhajó, hármas íz, *80 centi*",
    text: "Születésnapra egyedi, tematikus tortát is készítünk – az ünnepi időszakban (december végén) ilyet nem vállalunk, utána szívesen.",
    items: [
      { src: "assets/kepek/urhajos-torta.jpg", t: "Űrhajós szülinapi torta bolygókkal" },
      { src: "assets/kepek/harom-izu-torta.jpg", t: "1 torta, 3 íz, 80 cm finomság" },
      { src: "assets/kepek/piskota-rolad.jpg", t: "Piskóta rolád" },
      { src: "assets/kepek/szellemes-suti.jpg", t: "Szellemes halloweeni sütik" }
    ]
  },
  evening: {
    kicker: "Adventi esték",
    title: "17 és 18 óra között *50%*",
    text: "Az adventi estékhez mi is hozzájárulunk egy kis kedvességgel: a kijelölt napokon 17.00 és 18.00 óra között süteményeink 50% kedvezménnyel kaphatók. Figyeljétek a Facebook-oldalunkat! Az ajánlat csak személyes vásárlásra érvényes, előrendelést erre nem tudunk fogadni.",
    image: { src: "assets/kepek/unnepi-nyitvatartas.jpg", alt: "Ünnepi nyitvatartás plakát" },
    hours: [
      { d: "Dec. 22–23.", h: "10–18" }, { d: "Dec. 24.", h: "10–13" }, { d: "Dec. 25–29.", h: "Zárva" },
      { d: "Dec. 30.", h: "10–18" }, { d: "Dec. 31.", h: "10–13" }, { d: "Jan. 1–6.", h: "Zárva" }, { d: "Jan. 7-től", h: "10–18" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Kérj *tálcát*, tortát",
    address: "8900 Zalaegerszeg, Erdész utca 86.",
    phone: "06 30 512 5108",
    phone2: "06 92 321 056",
    email: "esztrolsutemenybolt@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/Esztrol",
    mapq: "Esztrol Süteménybolt, Zalaegerszeg, Erdész u. 86"
  },
  footer: { text: "Süteménybolt Zalaegerszegen: klasszikus sütemények, Magyarország tortái szeletben, bejgli és egyedi torták." }
};
