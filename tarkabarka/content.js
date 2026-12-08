/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Órák", href: "#orak" },
    { label: "Szabad időpontok", href: "#idopontok" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Képek", href: "#kepek" },
    { label: "Jelentkezés", href: "#jelentkezes" }
  ],
  meta: {
    title: "Tarka-Barka Lovasudvar – lovasoktatás Budapest X. kerületben",
    description: "Lovasoktatás kezdőtől haladóig a Rákos-patak partján, Budapest X. kerületben. Gyerek lovasórák, lovas fotózás, programok. Jelentkezés telefonon, Messengeren vagy az oldalon."
  },
  brand: { name: "Tarka-Barka Lovasudvar", tag: "Lovarda · Budapest X. kerület" },
  hero: {
    kicker: "Lovasoktatás · Budapest X. kerület",
    title: "Lovaglás a Rákos-patak partján, *Budapesten*",
    text: "Kezdőtől a haladó és idomító órákig – nyugodt lovakkal, türelmes oktatókkal, egész évben. Gyerekeket és felnőtteket is várunk.",
    btn: "Jelentkezem lovasórára",
    btn2: "Képek a lovardából",
    img: "assets/hero-lo-a-karamnal.jpg",
    alt: "Pej ló kinéz a havas karám mögül, takaróban",
    img2: "assets/hero-poni.jpg",
    alt2: "Póni közelről a szénában",
    rating: "4,7",
    ratingText: "több mint 250 Google-értékelés alapján"
  },
  offer: {
    kicker: "Óráink",
    title: "Melyik óra illik *Önhöz*?",
    intro: "Három kinti pálya, körkarám és fedeles pálya – így egész évben, időjárástól függetlenül lehet lovagolni.",
    items: [
      { title: "Lovasoktatás", text: "Kezdő szinttől a haladó és idomító órákig, egyéni foglalkozásokkal.", img: "assets/kepek/lovasoktatas-palyan.jpg", alt: "Lovasóra a kinti pályán" },
      { title: "Gyerekeknek", text: "Első lépések a lovak körül: ápolás, vezetés, lovaglás – biztonságosan.", img: "assets/kepek/gyerekek-a-lonal.jpg", alt: "Gyerekek egy ló mellett a fedeles pályán" },
      { title: "Lovas fotózás", text: "Emlékezetes képek nyugodt, fotózáshoz szokott lovainkkal – évszakonként új háttérrel.", img: "assets/kepek/feher-lo-havas.jpg", alt: "Fehér ló a havas erdőszélen a gazdájával" },
      { title: "Programok", text: "Ünnepi és szezonális programok, közös délutánok a lovardában kicsiknek és nagyoknak.", img: "assets/kepek/programok-szenabala.jpg", alt: "Gyerekek a szénabálánál a lovardában" }
    ]
  },
  slots: {
    kicker: "Szabad időpontok",
    title: "Ezen a héten *még* van hely",
    intro: "A szabad lovasóra-időpontokat eddig hosszú Facebook-posztokban soroltuk fel – itt egy pillantással látszik, melyik nap van még hely. Kattintson egy időpontra, és az űrlap kitöltődik.",
    note: "Minta – a valódi időpontokat a lovarda hetente frissíti az admin felületen.",
    days: [
      { day: "Hétfő", times: "15:30, 16:00, 17:30" },
      { day: "Kedd", times: "16:30, 17:00" },
      { day: "Szerda", times: "15:00, 18:00" },
      { day: "Csütörtök", times: "16:00, 16:30, 17:00" },
      { day: "Péntek", times: "15:30" },
      { day: "Szombat", times: "9:00, 9:30, 10:00, 11:30" },
      { day: "Vasárnap", times: "10:00, 10:30" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "Lovarda a *város* szélén",
    text: "A Tarka-Barka Lovasudvar Budapest X. kerületében, a Rákos-patak partján található. Kezdő szinttől egészen a haladó és idomító órákig vállaljuk lovasaink edzését.",
    text2: "Oktatóink, Ádám és Vivien, rövid, 25 perces órákkal is segítik a kezdést. A szabad időpontokat hetente frissítjük – érdemes előre jelentkezni.",
    img: "assets/lovas-a-lovaval.jpg",
    alt: "Lovas sötét pej lovával, takaróban, az őszi lovardában",
    facts: [
      { n: "3 + 1", t: "kinti pálya és fedeles" },
      { n: "25 perc", t: "rövid órák kezdőknek" },
      { n: "4,7 ★", t: "Google-értékelés" },
      { n: "Egész", t: "évben lovagolhat" }
    ]
  },
  gallery: {
    kicker: "Képek",
    title: "Egy nap a *lovardában*",
    intro: "Lovaink, a pályák és a mindennapok a Tarka-Barkában. Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/idomitas.jpg", alt: "Lovas idomítás közben a homokos pályán" },
      { src: "assets/kepek/nyelvet-ojto-lo.jpg", alt: "Nyelvét kiöltő fehér ló takaróban" },
      { src: "assets/kepek/felnyergelt-poni.jpg", alt: "Felnyergelt póni rózsaszín nyeregalátéttel" },
      { src: "assets/kepek/lovak-sorban.jpg", alt: "Lovak és lovasok sorban a lovardában" },
      { src: "assets/kepek/szurke-lo-gazdival.jpg", alt: "Szürke ló a gazdájával az őszi lovardában" },
      { src: "assets/kepek/lo-alkonyatkor.jpg", alt: "Ló sziluettje alkonyatkor a havas karámban" },
      { src: "assets/kepek/feher-lo-fotozas.jpg", alt: "Fehér ló lovas fotózáson" },
      { src: "assets/kepek/fedett-palya.jpg", alt: "A fedett pálya pónival" },
      { src: "assets/kepek/lovaglas-kint.jpg", alt: "Lovaglás a kinti pályán" },
      { src: "assets/kepek/lovak-takaroban.jpg", alt: "Lovak takaróban az erdő szélén" },
      { src: "assets/kepek/lovak-az-erdo-szelen.jpg", alt: "Két ló a gazdáival az erdő szélén" }
    ]
  },
  order: {
    kicker: "Jelentkezés",
    title: "Így kezdhet *nálunk*",
    intro: "Telefonon, Messengeren vagy az alábbi űrlapon jelentkezhet.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg, ki lovagolna, hány éves és lovagolt-e már." },
      { title: "Időpontot egyeztetünk", text: "A heti szabad időpontok közül kiválasztjuk a megfelelőt." },
      { title: "Első óra", text: "Megismerkedés a lóval, ápolás, majd az első lépések a nyeregben." },
      { title: "Rendszeres órák", text: "Saját tempóban haladunk, kezdőtől akár az idomításig." }
    ],
    tip: "Tipp: a heti szabad időpontok gyorsan betelnek – érdemes néhány nappal előre jelentkezni."
  },
  visit: {
    kicker: "Lovarda",
    title: "A Rákos-patak partján *várjuk*",
    text: "Budapest X. kerületében, a Hortobágyi utcában. Érkezés előtt kérjük, egyeztessen időpontot.",
    address: "1106 Budapest, Hortobágyi u. 10.",
    hours: ["Órák: előre egyeztetett időpontban", "A heti szabad időpontokat a Facebookon is közzétesszük"],
    mapq: "Tarka-Barka Lovasudvar, Budapest, Hortobágyi utca 10."
  },
  contact: {
    kicker: "Jelentkezés",
    title: "Jelentkezzen *lovasórára*",
    text: "Írja meg röviden, ki szeretne lovagolni, és hamarosan visszajelzünk egy szabad időponttal.",
    phone: "+36 30 598 5129",
    email: "tarkabarkalovasudvar@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=61576596764637"
  },
  footer: { text: "Lovarda a Rákos-patak partján, Budapest X. kerületben." }
};
