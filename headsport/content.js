/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja.
   ÁRAK: a régi oldalon egyetlen kölcsönzési ár sem szerepelt, ezért a kölcsönzési és szerviz-árak MINTAÁRAK
   (győri piaci szint, 2026/27). Valós ár: teniszhúrozás 2 000 Ft (headsport.hu). */
window.SE_DEFAULTS = {
  menu: [
    { label: "Árak", href: "#arak" },
    { label: "Felszerelés", href: "#felszereles" },
    { label: "Szerviz", href: "#szerviz" },
    { label: "Ajánlatkérés", href: "#ajanlat" },
    { label: "Hol vagyunk", href: "#elerhetoseg" }
  ],
  meta: {
    title: "Sí- és snowboardkölcsönző és szerviz Győrben – Tessedik Sámuel u. 2. | Síelj",
    description: "Síléc, sícipő, snowboard, snowblade, bukósisak és Thule tetőbox kölcsönzés Győrben, gépi sí- és snowboardszerviz Wintersteiger géppel. Ingyenes parkolás, SZÉP-kártya. Kérj ajánlatot online!"
  },
  notice: "Téli szezon: H–P 14–18 · Szo 10–13 · V 10–12. Májustól októberig zárva – akkor is hívhatsz: 20/978-7657.",
  hero: {
    kicker: "Győr · Régi Pápai út – Tessedik utca sarok",
    title: "Sí- és snowboard­kölcsönző *és szerviz* Győrben",
    text: "Léc, bakancs, deszka, sisak, tetőbox – egy helyen, a Holt-Marcal mellett. Megmondod a magasságod, a súlyod és a cipőméreted, mi összerakjuk és beállítjuk a felszerelést, mire beérsz.",
    btn: "Kérek ajánlatot",
    btn2: "Árak és csomagok",
    facts: [
      { t: "Ingyenes parkolás" },
      { t: "SZÉP-kártya elfogadóhely" },
      { t: "Wintersteiger gépi szerviz" }
    ],
    photo: { src: "assets/foto/lecfal.webp", t: "Sílécek a kölcsönzőben – Head, Atomic, Fischer, Elan" },
    tag: { l1: "Kölcsönző", l2: "& Szerviz", l3: "Győr · Tessedik u. 2." }
  },
  calc: {
    kicker: "Csomag-összerakó",
    title: "Mennyi lesz a síelés felszerelése?",
    text: "Válaszd ki, hányan mentek, mennyi napra, és mit kértek. Az összeget azonnal látod, egy gombbal pedig átküldheted nekünk ajánlatkérésként.",
    note: "Mintaárak a bemutatóhoz – az élesítéskor a kölcsönző saját árlistája kerül ide."
  },
  prices: {
    kicker: "Árlista",
    title: "Napidíj, hétvége, egy hét",
    text: "A szett mindig a teljes felszerelést jelenti: léc + bot + sícipő, illetve deszka + snowboardcipő. A kötést a súlyodhoz és tudásodhoz állítjuk be.",
    packs: [
      { id: "si", n: "Sí-szett", d: "léc + bot + sícipő", a: [5000, 9000, 22000], k: [3500, 6000, 15000] },
      { id: "premium", n: "Prémium sí-szett", d: "Atomic, Fischer, Head, Elan prémium léc + cipő", a: [7500, 13500, 33000], k: [0, 0, 0] },
      { id: "board", n: "Snowboard-szett", d: "deszka + snowboardcipő", a: [5500, 10000, 24000], k: [4000, 7000, 17000] },
      { id: "blade", n: "Snowblade-szett", d: "rövidléc + sícipő", a: [4500, 8000, 19000], k: [0, 0, 0] }
    ],
    extras: [
      { id: "sisak", n: "Bukósisak", d: "felnőtt és gyerek méretben", p: [1000, 1800, 4500] },
      { id: "lec", n: "Csak léc + bot", d: "ha saját cipőd van", p: [3500, 6000, 15000] },
      { id: "cipo", n: "Csak sícipő", d: "ha saját léced van", p: [2000, 3500, 9000] },
      { id: "box", n: "Thule tetőbox", d: "a lécek az autó tetején utaznak", p: [2000, 3500, 12000] },
      { id: "tarto", n: "Mágneses léctartó", d: "tetőbox helyett, gyorsan fel- és leszerelhető", p: [1000, 1800, 5000] }
    ]
  },
  gear: {
    kicker: "Mit kölcsönözhetsz?",
    title: "Minden, ami a hegyen kell",
    items: [
      { lv: "blue", n: "Sílécek", d: "Kezdőtől a prémiumig: Head, Atomic, Fischer, Elan. Hosszt a magasságodhoz és a tudásodhoz választunk.", src: "assets/foto/kolcsonzo-terem.webp" },
      { lv: "red", n: "Sícipők", d: "Több száz pár a polcon, gyerek mérettől a nagy méretekig. Felpróbálod, és addig keresünk, amíg nem kényelmes.", src: "assets/foto/bakancspolc.webp" },
      { lv: "black", n: "Snowboard", d: "Deszkák kötéssel és snowboardcipővel, kezdőknek és haladóknak, gyerek méretben is.", src: "assets/foto/snowboardok.webp" },
      { lv: "blue", n: "Snowblade", d: "A rövidléc: könnyű, fordulékony, a pályán gyorsan rá lehet érezni.", src: "assets/foto/lecek-bakancsok.webp" },
      { lv: "red", n: "Bukósisak", d: "Felnőtt és gyerek sisakok: Casco, Atomic, Uvex, Head, Stuf.", src: "" },
      { lv: "black", n: "Tetőbox és léctartó", d: "Thule tetőbox és mágneses léctartó – hogy a lécek ne az utastérben utazzanak.", src: "" }
    ]
  },
  service: {
    kicker: "Szerviz",
    title: "Gépi sí- és snowboardszerviz, rövid határidővel",
    text: "Wintersteiger és Reichmann csiszológépeken dolgozunk: egyenes talp, éles él, friss viasz. Rövid határidővel dolgozunk – hogy mikorra lesz kész, megmondjuk, amikor behozod.",
    photos: [
      { src: "assets/foto/wintersteiger.webp", t: "Wintersteiger trim disc 71 élező- és csiszológép" },
      { src: "assets/foto/reichmann.webp", t: "Reichmann talpcsiszoló gép" }
    ],
    items: [
      { n: "Alap szerviz", d: "élezés + viaszolás", p: "6 000 Ft" },
      { n: "Teljes gépi szerviz", d: "talpcsiszolás, talpjavítás, élezés, viasz", p: "9 500 Ft" },
      { n: "Snowboard teljes szerviz", d: "talp, él, viasz", p: "10 000 Ft" },
      { n: "Kötésbeállítás", d: "súlyhoz, tudáshoz, cipőhöz (DIN)", p: "2 500 Ft" },
      { n: "Viaszolás", d: "meleg viasz, gépi lehúzás", p: "2 500 Ft" }
    ],
    tennis: {
      title: "Tenisz, squash, tollaslabda",
      text: "Húrozás Babolat Sensor Dual gépen, +1 munkanap: 2 000 Ft. Grommet-csere, nyélcsere, nyélvastagítás, súlyozás – kérdezz bátran."
    },
    steps: [
      { n: "Behozod", d: "nyitvatartásban, előre szólni nem kötelező" },
      { n: "Megnézzük", d: "megmondjuk, mi kell neki és mennyi lesz" },
      { n: "Elviszed", d: "rövid határidővel, felkészítve" }
    ]
  },
  trade: {
    kicker: "Adás-vétel",
    title: "Kinőtte a gyerek? Hozd be!",
    text: "Új és használt sífelszerelést, korcsolyát, snowboardot is veszünk és árulunk, bizományban is. Új léceket, cipőket, sisakokat, szemüvegeket (Bollé, Uvex, Salomon), kesztyűt, sapkát és síruhát a Síelj üzletben és webshopban találsz.",
    btn: "Síelj webshop",
    url: "https://sielj.hu/",
    src: "assets/foto/regi-lecek.webp",
    alt: "Régi fa sílécek a kölcsönző falán"
  },
  faq: {
    kicker: "Gyakori kérdések",
    title: "Mielőtt jönnél",
    items: [
      { q: "Kell előre foglalni?", a: "Nem kötelező, de az ünnepek előtti hetekben és a téli szünetben érdemes: írd meg az ajánlatkérőben, mikor jönnél, és megmondjuk, mi van készleten a dátumodra." },
      { q: "Mit kell tudnunk a méretezéshez?", a: "Mindenkiről a magasságot, a testsúlyt, a cipőméretet és hogy kezdő, haladó vagy profi. Ebből választjuk a léchosszt és állítjuk be a kötést." },
      { q: "Hogyan fizethetek?", a: "Készpénzzel, és SZÉP-kártyával is – egészségpénztári kártyát is elfogadunk." },
      { q: "Nyáron is nyitva vagytok?", a: "A kölcsönző májustól októberig zárva tart, de ilyenkor is hívhatsz a 20/978-7657-es számon." }
    ]
  },
  contact: {
    kicker: "Ajánlatkérés",
    title: "Írd meg, mikor mentek és hányan",
    text: "Visszahívunk vagy válaszolunk e-mailben, és megmondjuk, mi van készleten a dátumodra. Ez még nem kötelező foglalás.",
    address: "9024 Győr, Tessedik Sámuel u. 2.",
    place: "a Régi Pápai út és a Tessedik utca sarkán, a Holt-Marcal mellett",
    phone: "+36 96 412 328",
    mobile: "+36 20 978 7657",
    email: "info@sielj.hu",
    parking: "Ingyenes parkolás az üzlet előtt",
    hours: [
      { d: "Hétfő–péntek", h: "14:00–18:00" },
      { d: "Szombat", h: "10:00–13:00" },
      { d: "Vasárnap", h: "10:00–12:00" }
    ],
    season: "Május–október: zárva (telefonon elérhetők vagyunk)",
    mapq: "Győr, Tessedik Sámuel utca 2"
  },
  footer: {
    text: "Sí-, snowboard-, snowblade- és tetőbox-kölcsönzés, gépi sí- és snowboardszerviz, húrozás Győrben.",
    company: "Üzemeltető: Ten Sport Kereskedelmi és Szolgáltató Bt. · Cg. 08-06-010870 · Adószám: 21442733-2-08"
  }
};
