/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kezelések", href: "#kezelesek" },
    { label: "A doktornő", href: "#rolam" },
    { label: "Időpontkérés menete", href: "#menete" },
    { label: "Árak", href: "#arak" },
    { label: "Kapcsolat", href: "#idopont" }
  ],
  meta: {
    title: "Dr. Gyócsi Katalin – fogorvos, szájsebész, Kaposvár",
    description: "Fogorvosi és szájsebészeti magánrendelés Kaposváron 1998 óta: implantátum, fogpótlás, esztétikus és konzerváló fogászat. Időpontkérés: +36 30 986 8125."
  },
  brand: { name: "Dr. Gyócsi Katalin", role: "fogorvos, szájsebész", logo: "assets/logo-monogram.svg" },
  hero: {
    kicker: "Magánrendelés Kaposváron, 1998 óta",
    title: "Nyugodt kezelés, szakorvosi kézből",
    text: "Fogbeültetés, fogpótlás, esztétikus és konzerváló fogászat egy rendelőben, az Irányi Dániel utcában. Előre egyeztetett időpontban, sorban állás nélkül.",
    btn: "Időpontot kérek",
    call: "Hívás",
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&q=80",
    alt: "Világos, modern fogorvosi kezelőszék"
  },
  hours: {
    title: "Rendelési idő",
    note: "Csak előzetes időpont-egyeztetéssel.",
    items: [
      { day: "Hétfő", from: "12:00", to: "18:00" },
      { day: "Kedd", from: "8:00", to: "12:00" },
      { day: "Szerda", from: "12:00", to: "18:00" },
      { day: "Csütörtök", from: "8:00", to: "12:00" },
      { day: "Péntek", from: "", to: "" }
    ]
  },
  services: {
    title: "Kezelések",
    intro: "Az alapellátástól a sebészi beavatkozásig – a kezelési tervet minden esetben személyes vizsgálat után beszéljük meg.",
    items: [
      { title: "Implantológia", text: "Hiányzó fog pótlása fogbeültetéssel, a sebészi és a protetikai rész egy kézben." },
      { title: "Protetika", text: "Koronák, kivehető és rejtett elhorgonyzású fogpótlások." },
      { title: "Szájsebészet", text: "Foghúzás, feltárásos foghúzás és gyökércsúcs-eltávolítás szájsebész szakorvostól." },
      { title: "Esztétikus fogászat", text: "Fogszínű, esztétikus tömések és a mosoly összhangjára figyelő megoldások." },
      { title: "Konzerváló fogászat", text: "Tömések és gyökérkezelés a saját fogak megtartásáért." },
      { title: "Fogfehérítés", text: "Otthon, éjszaka viselhető fehérítő sínnel." },
      { title: "Ultrahangos fogkőeltávolítás", text: "Kíméletes tisztítás, ami a fogíny egészségét is szolgálja." },
      { title: "Panoráma röntgen", text: "Átfogó felvétel a pontos diagnózishoz és a kezelés megtervezéséhez." },
      { title: "Góckutatás", text: "Rejtett fogászati gócok felderítése vizsgálattal és röntgenfelvétellel." },
      { title: "Barázdazárás", text: "A rágófelszín barázdáinak lezárása a fogszuvasodás megelőzésére." }
    ]
  },
  about: {
    title: "A doktornőről",
    text: "Dr. Gyócsi Katalin fog- és szájbetegségek, valamint szájsebészet szakorvosa. 1998 óta magánorvosként rendel Kaposváron. Munkájában az esztétikus és konzerváló fogászat mellett a fogpótlások és a fogbeültetés kapnak kiemelt szerepet.",
    img: "assets/foto/dr-gyocsi-katalin.jpg",
    alt: "Dr. Gyócsi Katalin portréja",
    steps: [
      { year: "1993", text: "Fogorvosi diploma, Pécsi Orvostudományi Egyetem" },
      { year: "1997", text: "Szakvizsga fog- és szájbetegségekből" },
      { year: "1998", text: "Saját magánrendelés Kaposváron" },
      { year: "2000", text: "Szakvizsga szájsebészetből" }
    ]
  },
  visit: {
    title: "Így kérhet időpontot",
    img: "https://images.unsplash.com/photo-1777331903190-341a3dd0441b?w=1200&q=80",
    alt: "Fogorvos beszélget a kezelőszékben ülő pácienssel",
    items: [
      { title: "Jelentkezés", text: "Hívja a rendelőt, vagy küldje el kérését az alábbi űrlapon." },
      { title: "Egyeztetés", text: "Visszajelzünk, és a rendelési időn belül közösen választunk időpontot." },
      { title: "Vizsgálat", text: "Az első alkalommal felmérjük az állapotot, és megbeszéljük a lehetőségeket." }
    ]
  },
  prices: {
    title: "Árak",
    intro: "Tájékoztató árak. A pontos költséget a vizsgálat után, a kezelési terv egyeztetésekor beszéljük meg.",
    groups: [
      { title: "Vizsgálat és megelőzés", items: [
        { name: "Szakorvosi vizsgálat, állapotfelmérés", price: "5 000 Ft" },
        { name: "Panoráma röntgen", price: "5 000 Ft" },
        { name: "Fogkőeltávolítás (ultrahangos)", price: "12 000 Ft" },
        { name: "Barázdazárás", price: "5 000 Ft" },
        { name: "Fogínyecsetelés, nyálkahártya-kezelés", price: "5 000 Ft" },
        { name: "Fogfehérítés (éjszakai)", price: "52 000 – 62 000 Ft" }
      ] },
      { title: "Tömés és gyökérkezelés", items: [
        { name: "Esztétikus (fogszínű) tömés", price: "20 000 – 25 000 Ft" },
        { name: "Ideiglenes tömés", price: "7 000 Ft" },
        { name: "Gyökércsatorna megnyitása (trepanálás)", price: "6 000 Ft" },
        { name: "Ideiglenes (gyógyszeres) gyökértömés", price: "9 000 Ft" },
        { name: "Gyökértömés", price: "15 000 Ft" }
      ] },
      { title: "Szájsebészet és implantáció", items: [
        { name: "Foghúzás", price: "10 000 Ft" },
        { name: "Feltárásos foghúzás", price: "20 000 Ft" },
        { name: "Gyökércsúcs-eltávolítás (resectio)", price: "30 000 Ft" },
        { name: "Fogbeültetés (implantátum)", price: "120 000 Ft-tól" }
      ] },
      { title: "Fogpótlás", items: [
        { name: "Porcelán korona", price: "36 000 Ft" },
        { name: "Fém korona", price: "30 000 Ft" },
        { name: "Ideiglenes akril korona", price: "12 000 Ft" },
        { name: "Csapos műcsonk", price: "15 000 Ft" },
        { name: "Kivehető műanyag lemezes fogpótlás", price: "140 000 Ft" },
        { name: "Kivehető fémlemezes fogpótlás", price: "160 000 Ft" },
        { name: "Rejtett elhorgonyzású pótlás", price: "egyedi ajánlat szerint" }
      ] }
    ]
  },
  contact: {
    title: "Időpontkérés",
    text: "Írja meg, milyen panasszal vagy kezeléssel kapcsolatban keres, és mikor érhető el. Sürgős esetben kérjük, telefonáljon.",
    phone: "+36 30 986 8125",
    phone2: "+36 82 410 406",
    email: "gykati1@yahoo.com",
    address: "7400 Kaposvár, Irányi Dániel u. 7.",
    route: "Útvonaltervezés",
    btn: "Kérés elküldése"
  },
  footer: { text: "Fogorvosi és szájsebészeti magánrendelés Kaposváron, 1998 óta." }
};
