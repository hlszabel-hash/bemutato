/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Csokrok", href: "#csokrok" },
    { label: "Ünnepi díszek", href: "#diszek" },
    { label: "Kertészet", href: "#kerteszet" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Szentmártoni Virágüzlet és Kertészet – Berettyóújfalu",
    description: "Szentmártoni Virágüzlet és Kertészet Berettyóújfaluban, a Puskin utcán, 1986 óta: csokrok, ünnepi asztaldíszek, adventi díszek, orchideák és cserepes növények."
  },
  brand: { name: "Szentmártoni Virágüzlet", tag: "és Kertészet · 1986 óta" },
  hero: {
    kicker: "Berettyóújfalu · Puskin u. 64.",
    title: "Virágüzlet és kertészet, *1986 óta*",
    text: "Családi vállalkozásként kötjük a csokrokat, neveljük a növényeket és készítjük az ünnepi díszeket – Berettyóújfalu-Szentmártonban.",
    btn: "Csokrot rendelek",
    btn2: "Nézd meg a csokrokat",
    stat: "170 Google-értékelés · 4,9 ★ · 10 000 követő",
    panes: [
      { src: "assets/kepek/csokor-rozsa-mix.jpg", alt: "Rózsaszín és fehér rózsacsokor" },
      { src: "assets/kepek/csokor-voros-rozsa.jpg", alt: "Vörös rózsacsokor" },
      { src: "assets/kepek/orchideak.jpg", alt: "Orchideák a kertészetben" },
      { src: "assets/kepek/csokor-liziantusz.jpg", alt: "Liziantuszos csokor" },
      { src: "assets/kepek/mikulasvirag.jpg", alt: "Mikulásvirágok" },
      { src: "assets/kepek/csokor-pink.jpg", alt: "Pink rózsacsokor" }
    ]
  },
  bouquets: {
    kicker: "Csokrok",
    title: "Legutóbb *kötöttük*",
    text: "Néhány csokor az elmúlt hetekből. A virág mindig a napi kínálatból készül – írd meg, kinek lesz és milyen hangulatban, a többit ránk bízhatod.",
    items: [
      { src: "assets/kepek/csokor-voros-rozsa.jpg", t: "Vörös rózsák gipszvirággal" },
      { src: "assets/kepek/csokor-rozsaszin.jpg", t: "Rózsaszín rózsák" },
      { src: "assets/kepek/csokor-pink.jpg", t: "Pink-fehér rózsacsokor" },
      { src: "assets/kepek/csokor-rozsa-mix.jpg", t: "Rózsa-mix, eukaliptusszal" },
      { src: "assets/kepek/csokor-liziantusz.jpg", t: "Fehér-lila liziantusz" },
      { src: "assets/kepek/csokor-feher-rozsaszin.jpg", t: "Fehér és púder rózsák" }
    ]
  },
  deco: {
    kicker: "Ünnepi díszek",
    title: "Az asztal *közepére*",
    text: "Adventi és karácsonyi asztaldíszek gyertyával, bögrés díszek ajándékba, mackós, mézeskalácsos, havas változatban – mindet itt, kézzel készítjük.",
    items: [
      { src: "assets/kepek/asztaldisz-gyertyak.jpg", t: "Hosszú asztaldísz gyertyákkal" },
      { src: "assets/kepek/gyertyas-disz.jpg", t: "Gyertyás díszek" },
      { src: "assets/kepek/mezeskalacs-bogre.jpg", t: "Mézeskalácsos bögrék" },
      { src: "assets/kepek/maci-disz.jpg", t: "Mackós díszek" },
      { src: "assets/kepek/bogre-disz-feher.jpg", t: "Havas bögre-dísz" },
      { src: "assets/kepek/asztaldisz-mackos.jpg", t: "Mackós asztaldísz" }
    ]
  },
  garden: {
    kicker: "Kertészet",
    title: "Ami *nálunk* nő",
    text: "Orchideák, anturiumok, mikulásvirág, amarillisz, broméliák, pozsgások és kaktuszok – cserépben, ajándékba vagy magadnak.",
    items: [
      { src: "assets/kepek/orchidea.jpg", t: "Orchidea" },
      { src: "assets/kepek/anturium.jpg", t: "Anturium" },
      { src: "assets/kepek/amarillisz.jpg", t: "Amarillisz" },
      { src: "assets/kepek/bromelia.jpg", t: "Bromélia" },
      { src: "assets/kepek/pozsgas.jpg", t: "Pozsgás" },
      { src: "assets/kepek/cymbidium.jpg", t: "Csónakorchidea" },
      { src: "assets/kepek/kaktuszok.jpg", t: "Virágzó kaktuszok" },
      { src: "assets/kepek/uzletbelso.jpg", t: "Az üzlet szökőkúttal" }
    ]
  },
  care: {
    title: "Hazavitted? Így marad szép",
    text: "Válaszd ki a növényt – megmutatjuk a legfontosabbat a gondozásáról.",
    list: [
      { n: "Orchidea", light: "Világos hely, de ne tűző napon.", water: "Hetente egyszer áztasd be 10 percre, aztán hagyd alaposan lecsepegni.", tip: "Elvirágzás után a szárat a második rügy fölött vágd vissza." },
      { n: "Anturium", light: "Világos, félárnyékos hely.", water: "Akkor öntözd, ha a föld felső 2 cm-e kiszáradt.", tip: "Szereti a párát: időnként permetezd meg a leveleit." },
      { n: "Mikulásvirág", light: "Világos, huzatmentes hely, 18–22 °C.", water: "Mérsékelten öntözd, ne álljon vízben.", tip: "Fázós: hazafelé csomagold be, a hidegtől lehullatja a leveleit." },
      { n: "Amarillisz", light: "Világos, meleg ablakpárkány.", water: "Amíg a szár meg nem indul, keveset kérjen.", tip: "Elnyílás után a virágszárat vágd le, a leveleket hagyd meg." },
      { n: "Pozsgás, kaktusz", light: "A lakás legnaposabb ablaka.", water: "Ritkán, de alaposan; télen havonta egyszer is elég.", tip: "Inkább kevesebb víz, mint több – a túlöntözés a fő ellenség." },
      { n: "Bromélia", light: "Világos hely, közvetlen nap nélkül.", water: "A levéltölcsérbe önts vizet, a földet tartsd enyhén nyirkosan.", tip: "Elvirágzás után oldalhajtásokat hoz – ezekből lesz az új növény." }
    ]
  },
  hours: {
    kicker: "Karácsonyi ünnepi nyitvatartás",
    title: "Mikor *jöhetsz*?",
    list: [
      { d: "Dec. 24. (csütörtök)", h: "8–12 óráig nyitva" },
      { d: "Dec. 25–26.", h: "Zárva" },
      { d: "Dec. 27. (vasárnap)", h: "Zárva" },
      { d: "Dec. 28–31.", h: "8–12 óráig nyitva" },
      { d: "Jan. 1–3.", h: "Zárva" }
    ],
    note: "A zárva tartott napokon is előre megbeszélt időpontban üzletünkben átveheted a rendelésed."
  },
  about: {
    kicker: "1986 óta",
    title: "Családi *vállalkozás*",
    text: "A szentmártoni virágüzlet és kertészet 1986 óta működik családi vállalkozásként. A csokrokat és a díszeket mi kötjük, a cserepes növényeket a kertészetünkben gondozzuk.",
    image: { src: "assets/kepek/uzlet.jpg", alt: "A Szentmártoni Virágüzlet épülete" }
  },
  contact: {
    kicker: "Rendelés",
    title: "Írd meg, *kinek* lesz",
    address: "4100 Berettyóújfalu, Puskin u. 64.",
    phone: "06 54 400 450",
    email: "sylvi14@freemail.hu",
    hours: "Hétköznapi nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/szentmarton",
    mapq: "Szentmártoni Virágüzlet, Berettyóújfalu, Puskin u. 64"
  },
  footer: { text: "Csokrok, ünnepi díszek és cserepes növények Berettyóújfaluban, 1986 óta." }
};
