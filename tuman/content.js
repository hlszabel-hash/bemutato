/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Konyhák", href: "#munkak" },
    { label: "Szolgáltatások", href: "#szolgaltatasok" },
    { label: "Menete", href: "#menete" },
    { label: "Kapcsolat", href: "#felmeres" }
  ],
  meta: {
    title: "Tuman Zsolt asztalos – egyedi konyhabútor Kerekegyháza, Kecskemét",
    description: "Egyedi konyhabútorok és beépített bútorok tervezése, gyártása és beszerelése Kerekegyházáról, Kecskemét és Budapest térségében. Díjtalan helyszíni felmérés és árajánlat."
  },
  hero: {
    title: "Konyha, ami *pontosan a falai közé készül.*",
    text: "Egyedi konyhabútorokat és beépített bútorokat tervezek, gyártok és szerelek be Kerekegyházáról – Kecskemét és Budapest térségében. A helyszíni felmérés, a tanácsadás és az árajánlat díjtalan.",
    btn: "Díjtalan felmérést kérek",
    btn2: "Hívás",
    img: "https://images.unsplash.com/photo-1512916194211-3f2b7f5f7de3?w=1400&q=80",
    alt: "Fa frontos konyha világos munkalappal",
    img2: "assets/k5.webp",
    alt2: "Fehér magasfényű konyha fekete munkalappal és félszigettel – saját munka"
  },
  fronts: {
    title: "Frontok, amikből választhat",
    items: ["Modern", "Magasfényű", "Festett", "Antikolt", "Tömörfa tölgy", "Tömörfa bükk"]
  },
  gallery: {
    title: "Elkészült konyhák",
    text: "Minden konyha más alaprajzra, más igényekre készült. Kattintson a képekre a nagyobb nézethez.",
    images: [
      { src: "assets/k1.webp", alt: "Sötét frontos konyha szigettel és bárszékekkel, boltíves átjáróval" },
      { src: "assets/k9.webp", alt: "Fehér magasfényű konyha piros metrócsempével és sötét munkalappal" },
      { src: "assets/k3.webp", alt: "Sötét keretes frontú sarokkonyha üvegbetétes felsőszekrényekkel" },
      { src: "assets/k6.webp", alt: "Fehér konyha félszigettel, beépített sütővel és páraelszívóval" },
      { src: "assets/k10.webp", alt: "Cseresznye színű, kazettás frontú U alakú konyha" },
      { src: "assets/k2.webp", alt: "Krémszínű felsőszekrények fa hatású alsókkal, beépített gépekkel" },
      { src: "assets/k7.webp", alt: "U alakú fehér konyha sötét munkalappal és nyitott polcokkal" },
      { src: "assets/k4.webp", alt: "Sötét frontú konyha mozaikcsempével, másik nézetből" },
      { src: "assets/k8.webp", alt: "Fehér frontú konyha két ablakkal és magas szekrénysorral" },
      { src: "assets/k5.webp", alt: "Fehér magasfényű konyha fekete munkalappal és félszigettel" }
    ]
  },
  services: {
    title: "Nem csak konyhát",
    items: [
      { title: "Egyedi konyhabútor", text: "Modern, magasfényű, festett, antikolt vagy tömörfa frontokkal – a helyiség méretére és az Ön főzési szokásaira szabva." },
      { title: "Beépített szekrények, gardróbok", text: "Tolóajtós gardróbok és beépített szekrények, amelyek a sarkokat és a ferde falakat is kihasználják." },
      { title: "Hálószoba és nappali", text: "Hálószoba- és nappalibútorok egyedi méretben, a konyhához illő anyagokból is." },
      { title: "Iroda és üzlet", text: "Irodabútorok, irodaberendezés és üzletberendezés." },
      { title: "Gépek és mosogatók", text: "Beépíthető konyhagépek, Blanco és gránit mosogatók beszerzése – nem kell külön utánajárnia." }
    ]
  },
  process: {
    title: "Így készül el a konyhája",
    items: [
      { title: "Felmérés", text: "Kimegyek a helyszínre, felmérem a helyiséget, és átbeszéljük, mire van szüksége. Díjtalan." },
      { title: "Terv", text: "Közösen kiválasztjuk az elrendezést, a frontot és a gépeket, majd árajánlatot kap." },
      { title: "Gyártás", text: "A bútor a műhelyben készül el, a felmért méretekre." },
      { title: "Beépítés", text: "Házhoz szállítom és beszerelem, Pest és Bács-Kiskun megyében is." }
    ]
  },
  area: {
    title: "Ahol dolgozom",
    text: "Kerekegyházáról indulok: a felmérést, a szállítást és a beszerelést ezen a környéken vállalom.",
    items: ["Kerekegyháza", "Kecskemét és környéke", "Bács-Kiskun megye", "Pest megye", "Budapest térsége"]
  },
  about: {
    title: "Egy kézben, az elejétől a végéig",
    text: "Tuman Zsolt vagyok, bútorkészítő asztalos. A munka a felméréstől a beszerelésig nálam marad: aki felméri a konyháját, az is gyártja és szereli be. Így nincs elveszett információ, és mindig tudja, kit kell hívnia."
  },
  quote: {
    title: "Kérjen díjtalan felmérést",
    text: "Írja meg röviden, milyen bútorra gondol és hol lakik – visszahívom, és egyeztetünk egy időpontot.",
    btn: "Üzenet küldése"
  },
  contact: {
    title: "Elérhetőség",
    phone: "+36 30 257 8247",
    email: "tumanzsolt_butor@freemail.hu",
    address: "6041 Kerekegyháza, Béke tér 7.",
    route: "Útvonaltervezés",
    note: "Felmérés és árajánlat díjtalanul, előre egyeztetett időpontban."
  },
  footer: { text: "Tuman Zsolt bútorkészítő asztalos – egyedi konyhabútorok, Kerekegyháza" }
};
