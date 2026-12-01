/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  meta: {
    title: "Belvárosi Kozmetika és Sminktetováló Szalon – Békéscsaba",
    description: "Kozmetikai kezelések, szempilla-építés, smink és púderes vagy szálas szemöldöktetoválás Békéscsaba belvárosában, 2001 óta a szakmában. Időpont: +36 30 456 5270."
  },
  menu: [
    { label: "Kezelések", href: "#kezelesek" },
    { label: "Sminktetoválás", href: "#sminktetovalas" },
    { label: "Árlista", href: "#arlista" },
    { label: "Munkáim", href: "#munkaim" },
    { label: "Időpont", href: "#idopont" }
  ],
  brand: { name: "Belvárosi Kozmetika", sub: "és Sminktetováló Szalon", logo: "assets/logo.svg" },
  hero: {
    kicker: "Kozmetika Békéscsaba belvárosában",
    title: "Bőrápolás, smink és sminktetoválás egy kézből",
    text: "Dr. Vigné Matvon Mária szalonjában a gépi arckezelésektől a szempilla-építésen át a tartós szemöldökig mindenre időt szánunk. Hétfőtől szombatig, előre egyeztetett időpontban.",
    btn: "Időpontot kérek",
    btn2: "Árlista",
    img: "assets/foto/szemoldok-tetovalas.jpg",
    alt: "Frissen elkészült, természetes hatású szemöldöktetoválás"
  },
  pmu: {
    title: "Sminktetoválás",
    text: "Púderes vagy szálas technikával készülő szemöldök, amely reggelente is a helyén van. Az alakról és az árnyalatról a kezelés előtt személyesen egyeztetünk.",
    price: "Púderes vagy szálas szemöldök: 68 000 Ft",
    btn: "Konzultációt kérek",
    img1: "assets/foto/puderes-szemoldok.jpg",
    alt1: "Vendég a púderes szemöldöktetoválás után",
    img2: "assets/foto/puderes-szemoldok.jpg",
    alt2: "Szemöldök közelről a tetoválás előtt és után",
    points: [
      { text: "Púderes, puha árnyalású szemöldök" },
      { text: "Szálas, élethű rajzolat" },
      { text: "Személyes egyeztetés a kezelés előtt" }
    ]
  },
  services: {
    title: "Kezelések",
    groups: [
      { title: "Arc és bőr", items: [
        { text: "Kozmetikai arckezelés: tini és nagykezelés" },
        { text: "Háttisztítás" },
        { text: "Tűs mezoterápia (dermapen) arcra, nyakra, dekoltázsra" },
        { text: "Bubble Pod oxigenizáló gépi kezelés" },
        { text: "Kollagénszálas ránctalanítás" },
        { text: "Elektroporáció, rádiófrekvenciás arcfeszesítés, bioáramos ránctalanítás" },
        { text: "Glikolsavas hámlasztás, gyémántfejes és hidroabráziós bőrcsiszolás" },
        { text: "Arc-, nyak- és dekoltázsmasszázs" }
      ] },
      { title: "Szempilla és szemöldök", items: [
        { text: "Szempilla-hosszabbítás 3D–6D" },
        { text: "Szempilla lifting" },
        { text: "Szempilla- és szemöldökfestés" },
        { text: "Gyantázás" }
      ] },
      { title: "Smink és egyéb", items: [
        { text: "Alkalmi és fotós smink" },
        { text: "Menyasszonyi smink" },
        { text: "Sminktanácsadás" },
        { text: "Füllyukasztás Studex System75 rendszerrel" },
        { text: "Bérletek és ajándékutalványok" }
      ] }
    ]
  },
  prices: {
    title: "Árlista",
    note: "Tájékoztató árak. Az aktuális árakról és a bérletekről érdeklődjön telefonon.",
    groups: [
      { title: "Arckezelések", items: [
        { name: "Tini kezelés", price: "16 000 Ft" },
        { name: "Nagykezelés", price: "18 000 Ft" },
        { name: "Háttisztítás", price: "20 000 Ft" },
        { name: "Tűs mezoterápia – arc", price: "20 000 Ft" },
        { name: "Tűs mezoterápia – arc, nyak, dekoltázs", price: "28 000 Ft" },
        { name: "Bubble Pod oxigenizáló kezelés", price: "18 000–23 000 Ft" },
        { name: "Kollagénszálas ránctalanítás", price: "23 000 Ft" },
        { name: "Rádiófrekvenciás arcfeszesítés", price: "16 000 Ft" },
        { name: "Glikolsavas hámlasztás", price: "10 000 Ft" }
      ] },
      { title: "Szempilla", items: [
        { name: "Szempilla lifting", price: "12 000 Ft" },
        { name: "Szempilla-építés 3D", price: "15 000 Ft" },
        { name: "Szempilla-építés 4D / 5D", price: "17 000 Ft" },
        { name: "Szempilla-építés 6D", price: "19 000 Ft" }
      ] },
      { title: "Smink", items: [
        { name: "Alkalmi smink", price: "10 000 Ft" },
        { name: "Menyasszonyi smink", price: "17 000 Ft" }
      ] },
      { title: "Sminktetoválás és egyéb", items: [
        { name: "Púderes vagy szálas szemöldöktetoválás", price: "68 000 Ft" },
        { name: "Füllyukasztás", price: "6 000–16 000 Ft" }
      ] }
    ]
  },
  about: {
    title: "Dr. Vigné Matvon Mária",
    text: "Első szakmáját az egészségügyben szerezte: gyógyszertári és gyógyszerkiadói szakasszisztensként dolgozott, mielőtt 2001-ben kozmetikus lett. Azóta folyamatosan tanul, így a hatóanyagos és gépi kezelésektől a szempilla-építésen át a sminktetoválásig széles kört kínál.",
    text2: "Azt vállalja, amihez szakmailag ért: ajakfeltöltést vagy botoxot tudatosan nem végez a szalonban."
  },
  gallery: {
    title: "Munkáim",
    images: [
      { src: "assets/foto/szempilla-epites.jpg", alt: "Szempilla-építés közelről" },
      { src: "assets/foto/alkalmi-smink.jpg", alt: "Alkalmi smink" },
      { src: "assets/foto/menyasszonyi-smink.jpg", alt: "Menyasszonyi smink és frizura" },
      { src: "assets/foto/szem-smink.jpg", alt: "Szemsmink részletek" },
      { src: "assets/foto/smink-portre.jpg", alt: "Nappali smink" },
      { src: "assets/foto/sminktetovalas-munkak.jpg", alt: "Válogatás a szalon sminktetoválás munkáiból" }
    ]
  },
  contact: {
    title: "Időpontkérés",
    text: "Írja meg, melyik kezelés érdekli és mikor érne rá – visszajelzünk az időponttal. Ha sürgős, hívjon bátran.",
    phone: "+36 30 456 5270",
    email: "matvonmarcsi@hotmail.com",
    address: "5600 Békéscsaba, Kossuth tér 1.",
    hours: "Hétfőtől szombatig, előre egyeztetett időpontban",
    facebook: "https://www.facebook.com/Belv%C3%A1rosi-Kozmetika-377356522419556/",
    route: "Útvonaltervezés",
    btn: "Kérés elküldése"
  }
};
