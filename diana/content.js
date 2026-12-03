/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Szobák", href: "#szobak" },
    { label: "Vendéglő", href: "#vendeglo" },
    { label: "Környék", href: "#kornyek" },
    { label: "Elérhetőség", href: "#kapcsolat" }
  ],
  meta: {
    title: "Diána Panzió és Vendéglő – családi szállás a soproni Lővérekben",
    description: "Családias panzió és vendéglő Sopronban, a Lővérek zöldjében: 8 klimatizált szoba reggelivel, saját étterem, zárt parkoló, ingyenes WiFi, gyerekbarát szolgáltatások. Kérjen ajánlatot!"
  },
  hero: {
    title: "Pihenés a Lővérek fái alatt, *Sopron szélén*",
    text: "Családi panzió és vendéglő a város zöld pihenőövezetében. Nyolc klimatizált szoba, bőséges reggeli, saját étterem és zárt parkoló – kiindulópontnak a belvároshoz, a kilátókhoz és Ausztriához.",
    btn: "Foglalást kérek",
    btn2: "Szobák és árak",
    img: "https://images.unsplash.com/photo-1690276589937-27c31873c48a?w=1600&q=80",
    alt: "Sopron látképe a magasból, háztetőkkel és tornyokkal",
    note: "Recepció: 8:00–21:00"
  },
  about: {
    title: "Kicsi ház, *személyes vendéglátás*",
    text: "A Diána családi vállalkozásként működik Sopron pihenőövezetében, a Lővérekben, szállodák és a szanatórium szomszédságában. Egyszerre legfeljebb nagyjából húsz vendéget fogadunk, így mindenkire jut idő és figyelem.\nKülönösen szeretjük a családokat: van játszótér, gyerekágy és etetőszék, a szülők pedig a fedett teraszon is kikapcsolódhatnak.",
    img: "assets/recepcio.jpg",
    alt: "A panzió recepciója fa pulttal és virágokkal",
    points: [
      "8 szoba, kb. 20 férőhely",
      "Klimatizált szobák és étterem",
      "Reggeli a szobaárban",
      "Ingyenes zárt parkoló és WiFi"
    ]
  },
  rooms: {
    title: "Szobák",
    intro: "Hat kétágyas, pótágyazható és két négyágyas szoba. Mindegyikben saját fürdőszoba, TV, telefon, hűtő, hajszárító és széf. Az árak szobára és éjszakára értendők, a reggelit tartalmazzák.",
    items: [
      { name: "Classic", beds: "kétágyas szoba", img: "assets/szoba1.jpg", alt: "Kétágyas szoba ülősarokkal és nagy ablakkal",
        prices: ["1 fő – 17 000 Ft", "2 fő – 23 000 Ft", "3 fő – 29 000 Ft"] },
      { name: "Superior", beds: "3–4 ágyas szoba", img: "assets/szoba2.jpg", alt: "Tágas, világos szoba étkezőasztallal és franciaággyal",
        prices: ["1 fő – 18 000 Ft", "2 fő – 24 000 Ft", "3 fő – 31 000 Ft", "4 fő – 36 000 Ft"] },
      { name: "Family", beds: "4–5 ágyas szoba", img: "assets/szoba3.jpg", alt: "Családi szoba két egybenyíló helyiséggel",
        prices: ["2 fő – 29 000 Ft", "3 fő – 36 000 Ft", "4 fő – 43 000 Ft", "5 fő – 49 000 Ft"] }
    ],
    notes: [
      "3 éjszakától szobánként 1000 Ft-tal kedvezőbb az ár.",
      "Egy gyermek 3 éves korig ingyenes, további egy gyermek 12 éves korig 1000 Ft/éj kedvezménnyel (a szülőkkel egy szobában).",
      "Kiemelt időszakokban (pl. húsvét, pünkösd, augusztus 20., szilveszter) az árak 10–15%-kal magasabbak.",
      "Csoportoknak több éjszakára 7000 Ft/fő/éj.",
      "Idegenforgalmi adó: 800 Ft/fő/éj (18 év felett).",
      "Kisállat díj ellenében hozható: 7000 Ft/nap."
    ],
    valid: "Az árak 2026. november 2-től érvényesek."
  },
  restaurant: {
    title: "Vendéglő a ház földszintjén",
    text: "A reggelit svédasztalos vagy villásreggeli formában a saját, klimatizált éttermünkben szolgáljuk fel. Nem kell autóba ülni egy jó vacsoráért sem: a vendéglő ugyanabban a házban várja a szállóvendégeket.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
    alt: "Megterített étterem asztal meleg fényben"
  },
  amenities: {
    title: "Ami a házban vár",
    items: [
      { title: "Zárt parkoló", text: "Ingyenes, kapuval zárható parkoló a panzió udvarán." },
      { title: "Gyerekeknek", text: "Játszótér fajátékokkal, gyerekágy, etetőszék, pelenkázó és gyermekfürdető." },
      { title: "Fedett terasz", text: "Pingpongasztal és darts esős napokra és esti beszélgetésekhez." },
      { title: "Kerékpár", text: "Biciklivel indulhat a Lővérek és a környék felfedezésére." },
      { title: "Kisállat", text: "Négylábú családtagját is hozhatja, díj ellenében." },
      { title: "WiFi és klíma", text: "Ingyenes internet az egész házban, klimatizált szobák és étterem." }
    ]
  },
  area: {
    title: "Merre induljon innen?",
    text: "A Lővérek erdei sétaútjai a ház közelében kezdődnek, a belváros és a határ is könnyen elérhető. Szívesen adunk programötletet.",
    img: "https://images.unsplash.com/photo-1791546337104-26240c29dbc4?w=1600&q=80",
    alt: "Erdei ösvény reggeli napfényben",
    items: [
      { title: "Lővérek", text: "Erdei séták és túrák rögtön a szomszédban." },
      { title: "Kisvasút és kilátók", text: "Kirándulás a Soproni-hegység kilátóihoz." },
      { title: "Sopron belváros", text: "Történelmi óváros a Tűztoronnyal." },
      { title: "Ausztria", text: "Egynapos kirándulások a határ túloldalára." },
      { title: "Síelés Semmeringen", text: "Télen a közeli osztrák sípályák is elérhetők." }
    ]
  },
  gallery: {
    title: "Képek a házból",
    images: [
      { src: "assets/szoba1.jpg", alt: "Classic kétágyas szoba" },
      { src: "assets/szoba2.jpg", alt: "Superior szoba ülősarokkal" },
      { src: "assets/recepcio.jpg", alt: "Recepció és lépcsőház" },
      { src: "assets/jatszoter.jpg", alt: "Játszótér a kertben, mellette kerékpárok" },
      { src: "assets/parkolo.jpg", alt: "A panzió zárt parkolója" }
    ]
  },
  booking: {
    title: "Foglalási kérés",
    text: "Írja meg, mikor érkezne, hány éjszakára és hányan lennének – a választ e-mailben vagy telefonon küldjük a szabad szobákkal és a pontos árral.",
    steps: [
      "Elküldi az érkezés és távozás dátumát, a létszámot.",
      "Visszajelzünk a szabad szobákkal és az árral.",
      "Ön megerősíti, és a szoba az Öné."
    ],
    btn: "Foglalási kérés küldése"
  },
  contact: {
    title: "Elérhetőség",
    route: "Útvonaltervezés",
    phone: "+36 99 329 013",
    phone2: "+36 30 217 8373",
    email: "dianasopron@gmail.com",
    address: "9400 Sopron, Lővér krt. 64.",
    hours: ["Recepció: 8:00–21:00", "Nyári szezonban: 8:00–21:30"]
  },
  footer: { text: "Diána Panzió és Vendéglő – családi szállás Sopronban, a Lővérekben." }
};
