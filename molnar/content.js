/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Rólunk", href: "#rolunk" },
    { label: "Szolgáltatások", href: "#szolgaltatasok" },
    { label: "Képek", href: "#munkak" },
    { label: "Bemutató sírkert", href: "#bemutato" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Molnár Kőfaragó – sírkövek, síremlékek Keszthelyen 1951 óta",
    description: "Harmadik generációs keszthelyi kőfaragó család. Gránit és márvány síremlékek, urnasírok, betűvésés, sírkőtisztítás. Közel 100 kész síremlék a bemutató sírkertben, ingyenes kiszállás és árajánlat."
  },
  brand: { name: "Molnár Kőfaragó", tag: "Keszthely, 1951 óta" },
  hero: {
    title: "Ami megmarad belőlünk, kőbe faragva",
    text: "Három generáció óta készítünk síremlékeket Keszthelyen. Nyugodtan, sietség nélkül segítünk kiválasztani azt, ami méltó az emlékhez.",
    btn: "Ingyenes felmérést kérek",
    btn2: "Bemutató sírkert",
    img: "https://images.unsplash.com/photo-1759051919007-ca871613d215?w=1800&q=80",
    alt: "Fákkal szegélyezett, csendes sétány egy temetőben"
  },
  story: {
    title: "Egy család mestersége",
    text: "A vállalkozást a nagyapa alapította 1951-ben. Azóta apáról fiúra száll a tudás: ma ifj. Molnár József és édesapja, id. Molnár József dolgozik együtt a keszthelyi műhelyben. Az évtizedes kézműves tapasztalat mellett korszerű, precíziós gépekkel dolgozunk, így az egyedi kérések sem jelentenek akadályt.",
    img: "assets/molnar-jozsef-ifj-id.jpg",
    alt: "Id. és ifj. Molnár József a műhelyben, mögöttük az 1951-es alapítást jelző tábla",
    gens: [
      { year: "1951", title: "Az alapítás", text: "A nagyapa megnyitja a keszthelyi kőfaragó műhelyt." },
      { year: "1982", title: "A második generáció", text: "A következő nemzedék viszi tovább a mesterséget." },
      { year: "2015", title: "Apa és fia együtt", text: "Ifj. Molnár József édesapjával közösen vezeti a vállalkozást." }
    ]
  },
  services: {
    title: "Amiben segítünk",
    intro: "A tervezéstől a helyszíni összeállításig minden munkát magunk végzünk.",
    items: [
      { title: "Egyedi síremlékek", text: "Gránit és márvány síremlékek, garnitúrák egyéni kívánság szerint." },
      { title: "Urnasírok és urnatáblák", text: "Urnasírok, urnatáblák és kiegészítő táblák." },
      { title: "Betűvésés", text: "Több száz betűtípus, kereszt, szimbólum és virágminta közül választhat." },
      { title: "Fénykép gránitban", text: "Fényképek lézeres gravírozása közvetlenül a gránit felületére." },
      { title: "Névtábla cseréje", text: "Régi sírkövek névtábláját akár két órán belül kicseréljük." },
      { title: "Sírkőtisztítás", text: "Elhanyagolt, megkopott síremlékek gondos tisztítása." },
      { title: "Szállítás és összeállítás", text: "A kész síremléket a temetőbe szállítjuk és a helyszínen összeállítjuk." },
      { title: "Gránit és márvány cégtáblák", text: "Tartós, elegáns táblák üzletek, irodák és intézmények számára." }
    ]
  },
  materials: {
    title: "Kőfajták",
    text: "Gránitjaink a világ számos tájáról érkeznek, Indiától Brazílián át Skandináviáig. A mintákat személyesen is megmutatjuk, és segítünk eldönteni, melyik illik leginkább a sírhelyhez és az elképzeléshez.",
    images: [
      { src: "assets/granit-minta-1.jpg", alt: "Gránitminták: Multicolor rosso, Nero assoluto, Rosa Porrino, Kashmir white és további fajták" },
      { src: "assets/granit-minta-2.jpg", alt: "Gránitminták: Labrador Blue Pearl, Baltic Braun, Bethel White, Imperial white és további fajták" }
    ]
  },
  gift: {
    title: "Figyelmesség a megrendeléshez",
    text: "Síremlék-megrendelés mellé ajándékként betűvésést, kavicsos járdát vagy gravírozott fényképet adunk. Kérdezzen rá bátran a felméréskor."
  },
  process: {
    title: "Hogyan zajlik?",
    steps: [
      { title: "Megkeres minket", text: "Telefonon, e-mailben vagy az alábbi űrlapon – akkor, amikor Önnek alkalmas." },
      { title: "Kiszállunk, felmérünk", text: "A helyszíni felmérés és az árajánlat díjtalan." },
      { title: "Közösen választunk", text: "A bemutató sírkertben vagy fényképes katalógusunkból, szakmai tanácsadással." },
      { title: "Elkészítjük", text: "Faragás, csiszolás és betűvésés a keszthelyi műhelyben." },
      { title: "Helyére kerül", text: "Kiszállítjuk és a temetőben gondosan összeállítjuk." }
    ]
  },
  gallery: {
    title: "Pillanatok a kő világából",
    images: [
      { src: "https://images.unsplash.com/photo-1703258574645-060c9a9cf918?w=1000&q=80", alt: "Kőfaragó mester vésővel és kalapáccsal dolgozik egy kőlapon" },
      { src: "https://images.unsplash.com/photo-1774872160295-a2c5a5123ea2?w=1000&q=80", alt: "Vésett betűk csiszolt gránit felületen" },
      { src: "https://images.unsplash.com/photo-1762423780730-982ac29da564?w=1000&q=80", alt: "Kőkereszt őszi temetőben, lehullott levelekkel" },
      { src: "https://images.unsplash.com/photo-1776270126832-8a9fc6562b80?w=1000&q=80", alt: "Virágcsokor egy vörös gránit síremléken" },
      { src: "https://images.unsplash.com/photo-1793485643051-c78d28a40282?w=1000&q=80", alt: "Kesztyűs kéz véső fölött, fekete-fehér fotó" },
      { src: "https://images.unsplash.com/photo-1774872160313-2e9727d59eb3?w=1000&q=80", alt: "Világos szürke gránit emlékmű vésett felirattal" }
    ]
  },
  visit: {
    title: "Látogasson el a bemutató sírkertbe",
    text: "Közel száz kész síremlék áll kiállítva, sok közülük raktárról azonnal elérhető. Érdemes személyesen megnézni a kövek színét és felületét.",
    address: "8360 Keszthely, Pázmány Péter u. 4.",
    workshop: "Műhely: Keszthely, Rákóczi u. 6.",
    hours: ["Hétfő–péntek: 8:00–18:00", "Szombat: 8:00–12:00", "Hétvégén is, előre egyeztetett időpontban"],
    access: "Ha mozgásában korlátozott, szívesen elhozzuk a bemutató telepre – elég egy telefonhívás.",
    mapq: "8360 Keszthely, Pázmány Péter u. 4."
  },
  contact: {
    title: "Kérjen ingyenes felmérést",
    text: "Írja meg röviden, miben segíthetünk – például melyik temetőről van szó, vagy milyen síremléket képzelt el. Hamarosan visszahívjuk.",
    phones: [
      { name: "Ifj. Molnár József", phone: "+36 30 683 3182" },
      { name: "Id. Molnár József", phone: "+36 30 647 1714" },
      { name: "Vezetékes", phone: "+36 83 310 417" }
    ],
    email: "j.molnar.zala@gmail.com",
    email2: "molnar.sirko@gmail.com"
  },
  footer: { text: "Családi kőfaragó vállalkozás Keszthelyen, 1951 óta." }
};
