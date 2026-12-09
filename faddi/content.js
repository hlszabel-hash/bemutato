/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "A pultban", href: "#pult" },
    { label: "Ünnepi nyitvatartás", href: "#unnep" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Faddi Cukrászda – Kiskunhalas, Szász Károly utca",
    description: "Családi cukrászda Kiskunhalason: helyben sütött sütemények, torták, házi teasütemény és fagylalt. Rendelés az üzletben, telefonon vagy az oldalon."
  },
  brand: { name: "Faddi Cukrászda", tag: "Kiskunhalas · Szász Károly u. 36." },
  hero: {
    kicker: "Laci és Irénke cukrászdája",
    title: "Házias ízek a *sárga házban*",
    text: "Helyben sütött sütemények, torták és fagylalt Kiskunhalason – leülhet a piros napernyők alá, vagy dobozba csomagoljuk.",
    btn: "Tortát rendelek",
    btn2: "Mi van ma a pultban?",
    img: "assets/kepek/sarga-haz-terasz.jpg",
    alt: "A Faddi Cukrászda sárga háza, piros napernyők alatti terasz és virágok",
    rating: "4,3",
    ratingText: "77 Google-értékelés"
  },
  today: {
    open: "Kedd–vasárnap 8:00–17:00",
    closed: "Hétfőn zárva"
  },
  counter: {
    kicker: "A pultban",
    title: "Ma is *frissen* sütöttük",
    intro: "Minden süteményünk itt, a cukrászda műhelyében készül – a kardinálistól a linzerig.",
    items: [
      { title: "Krémes szeletek", label: "Kardinális · vanília", text: "Habos-piskótás kardinális, krémesek és minyonok a hűtőpultban.", img: "assets/kepek/kardinalis-szelet.jpg", alt: "Kardinális szelet vaníliakrémmel a márványpulton" },
      { title: "Torták", label: "Egészben vagy szeletre", text: "Csokoládés, gyümölcsös, ünnepi torták – szeletre a pultból, egészben rendelésre.", img: "assets/kepek/vitrin-tortak.jpg", alt: "Torták és szeletek a vitrinben" },
      { title: "Házi teasütemény", label: "Tálcán, csomagolva", text: "Csíkozott linzer, csokis-kakaós aprósütemény – vendégvárónak, ajándékba, karácsonyra.", img: "assets/kepek/teasutemeny-talcak.jpg", alt: "Csomagolt házi teasütemény tálcákon" },
      { title: "Fagylalt", label: "Nyáron, tölcsérben", text: "Vendégeink szerint a város egyik legjobb fagyija – minden nap érdemes betérni egy gombócra.", img: "assets/kepek/fagylalt-tolcser.jpg", alt: "Kétgombócos fagylalt tölcsérben" }
    ]
  },
  holiday: {
    kicker: "Ünnepi nyitvatartás",
    title: "Karácsony és *újév*",
    intro: "Rendeléseiket leadhatják üzletünkben, telefonon vagy itt az oldalon. Kellemes ünnepeket kívánunk minden kedves vásárlónknak!",
    days: [
      { d: "Dec. 23.", w: "szerda", h: "8–17" },
      { d: "Dec. 24.", w: "csütörtök", h: "8–13" },
      { d: "Dec. 25.", w: "péntek", h: "8–11" },
      { d: "Dec. 26.", w: "szombat", h: "Zárva" },
      { d: "Dec. 27.", w: "vasárnap", h: "Zárva" },
      { d: "Dec. 28.", w: "hétfő", h: "Zárva" },
      { d: "Dec. 29.", w: "kedd", h: "8–17" },
      { d: "Dec. 30.", w: "szerda", h: "8–17" },
      { d: "Dec. 31.", w: "csütörtök", h: "8–13" },
      { d: "Jan. 1.", w: "péntek", h: "Zárva" },
      { d: "Jan. 2.", w: "szombat", h: "8–17" },
      { d: "Jan. 3.", w: "vasárnap", h: "8–17" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "Egy *család* cukrászdája",
    text: "A Faddi Cukrászdát Faddi László és felesége, Irénke viszi. Nálunk nem gyárból jön a sütemény: mindent helyben sütünk, a régi, házias receptek szerint.",
    text2: "A sárga házhoz sokan évek óta visszajárnak – egy szelet kardinálisra a teraszon, egy tálca teasüteményre vendégvárónak, vagy a születésnapi tortáért.",
    img: "assets/kepek/vitrin-kremesek.jpg",
    alt: "Csokoládés krémesek és habos sütemények a vitrinben",
    quotes: [
      { q: "Helyben sütött sütemények, torták, fagylaltok, amik nagyon ízletesek. A kiszolgálás gyors és nagyon udvarias.", who: "Sándor Z., Google" },
      { q: "Kiskunhalason itt tudsz a legjobb házias ízvilággal rendelkező süteményeket fogyasztani. A kiszolgálás első osztályú.", who: "János L., Google" },
      { q: "Ezért a fagyiért minden nap be tudnék menni! Köszönet Laci és Irénke!", who: "Ilona V., Google" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Tortát, *tálcát* rendelne?",
    text: "Írja meg, mire és mikorra kéri – visszahívjuk, és megbeszéljük a részleteket. Telefonon is szívesen fogadjuk a rendelést.",
    tip: "Ünnepi tálcát és tortát érdemes pár nappal előre kérni."
  },
  gallery: {
    kicker: "Képek",
    title: "Egy kis *ízelítő*",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Friss képek a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/sarga-haz-terasz.jpg", alt: "A cukrászda terasza a sárga ház előtt" },
      { src: "assets/kepek/kardinalis-szelet.jpg", alt: "Kardinális szelet" },
      { src: "assets/kepek/linzer-talcak.jpg", alt: "Csíkozott linzer tálcákon" },
      { src: "assets/kepek/vitrin-kremesek.jpg", alt: "Krémesek a vitrinben" },
      { src: "assets/kepek/csokis-teasutemeny.jpg", alt: "Csokoládés teasütemény tálcákon" },
      { src: "assets/kepek/vitrin-tortak.jpg", alt: "Torták a vitrinben" },
      { src: "assets/kepek/fagylalt-tolcser.jpg", alt: "Fagylalt tölcsérben" },
      { src: "assets/kepek/teasutemeny-talcak.jpg", alt: "Házi teasütemény" }
    ]
  },
  contact: {
    address: "6400 Kiskunhalas, Szász Károly u. 36.",
    phone: "(06 77) 428 679",
    email: "faddilaszlo@gmail.com",
    facebook: "https://www.facebook.com/faddicukraszda",
    mapq: "Faddi Cukrászda, Kiskunhalas, Szász Károly u. 36"
  },
  footer: { text: "Helyben sütött sütemények, torták és fagylalt Kiskunhalason." }
};
