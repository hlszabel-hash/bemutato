/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Alkalmak", href: "#alkalmak" },
    { label: "A virágkötő", href: "#rolam" },
    { label: "Munkáim", href: "#munkaim" },
    { label: "Rendelés", href: "#rendeles" },
    { label: "Üzlet", href: "#uzlet" }
  ],
  meta: {
    title: "Flower Chef – virágüzlet Szegeden: csokrok, esküvői virág, koszorúk",
    description: "Kis szériában, megrendelésre készülő csokrok, esküvői virágdekoráció, adventi koszorúk és asztaldíszek Szegeden. Kiszállítás az ország egész területére."
  },
  brand: { name: "Flower Chef", tag: "Virágüzlet · Szeged" },
  hero: {
    kicker: "Virágüzlet · Szeged, Csongrádi sugárút",
    title: "Virág, amiből *nincs* még egy ugyanilyen",
    text: "Csokrok, esküvői virágok, koszorúk és asztaldíszek – kis szériában, megrendelésre, minden darab egyedi. Kiszállítás az ország egész területére.",
    btn: "Virágot rendelek",
    btn2: "Nézze meg a munkáimat",
    img: "assets/hero-szines-csokor.jpg",
    alt: "Színes, dús csokor rózsákkal, kálával és hortenziával",
    img2: "assets/hero-rozsak.jpg",
    alt2: "Barackszínű rózsák közelről",
    rating: "4,9",
    ratingText: "Google-értékelés · 100% ajánlja a Facebookon"
  },
  offer: {
    kicker: "Mire keres virágot?",
    title: "Válassza ki az *alkalmat*",
    intro: "Írja meg, kinek és milyen alkalomra kéri – a színeket, a virágokat és a stílust együtt választjuk ki.",
    items: [
      { title: "Valentin-nap", occ: "Valentin-nap", text: "Rózsa, tulipán vagy valami egészen más – február 14-re érdemes időben szólni, a kiszállítást is megoldom.", img: "assets/viragok/piros-tulipan.jpg", alt: "Piros tulipánok csokorban" },
      { title: "Csokrok", occ: "Csokor", text: "Születésnapra, évfordulóra, csak úgy – szezonális virágokból, egyedi kötéssel.", img: "assets/viragok/csokor.jpg", alt: "Színes csokor narancssárga gerberával és sárga rózsákkal" },
      { title: "Esküvői virág", occ: "Esküvői virág", text: "Menyasszonyi csokor, vőfélykitűző, asztaldísz – az elképzelés szerint.", img: "assets/viragok/eskuvoi-csokor.jpg", alt: "Fehér rózsás, eukaliptuszos menyasszonyi csokor" },
      { title: "Advent, ünnepek", occ: "Koszorú, asztaldísz", text: "Adventi koszorúk és ünnepi asztaldíszek, szabad eladásra és rendelésre.", img: "assets/viragok/adventi-koszoru.jpg", alt: "Adventi koszorú gyertyákkal, bársonyszalaggal és termésekkel" },
      { title: "Cserepes és ajándék", occ: "Egyéb", text: "Orchideák, cserepes növények és apró ajándékok az üzletben.", img: "assets/viragok/cserepes-orchideak.jpg", alt: "Fehér orchideák kaspóban az üzletben" }
    ]
  },
  about: {
    kicker: "A virágkötő",
    title: "Minden csokrot *kézzel*, egyedileg kötök",
    text: "Sötét Norbert vagyok, a Flower Chef virágüzlet vezetője Szegeden, a Csongrádi sugárúton. Termékeim kis szériában, megrendelésre készülnek, így minden alkotásom a maga nemében egyszeri.",
    text2: "Esküvőkre a teljes virágdekorációt elkészítem – a menyasszonyi csokortól az asztaldíszekig –, ünnepekre pedig koszorúkat és asztaldíszeket kötök. Kiszállítást az ország egész területére vállalok.",
    img: "assets/norbi-a-mukodben.jpg",
    alt: "Sötét Norbert virágkötő egy ünnepi asztaldísszel az üzletben",
    facts: [
      { n: "4,9 ★", t: "Google-értékelés" },
      { n: "Egyedi", t: "kis szériás darabok" },
      { n: "Országos", t: "kiszállítás" }
    ]
  },
  gallery: {
    kicker: "Munkáim",
    title: "Frissen *kötve*",
    intro: "Csokrok, esküvői virágok, koszorúk és az üzlet hangulata. Kattintson egy képre a nagyításhoz.",
    more: "Még több virág a Facebook-oldalamon →",
    images: [
      { src: "assets/viragok/oszi-viragdoboz.jpg", alt: "Őszi színű virágdoboz krizantémmal és rózsákkal" },
      { src: "assets/viragok/vofely-kituzo.jpg", alt: "Vőfélykitűző feltűzése esküvőn" },
      { src: "assets/viragok/barackszinu-rozsak.jpg", alt: "Barackszínű bokorrózsák" },
      { src: "assets/viragok/feher-orchideas-csokor.jpg", alt: "Fehér orchideás és krizantémos csokor" },
      { src: "assets/viragok/irisz.jpg", alt: "Lila íriszek az üzletben" },
      { src: "assets/viragok/arany-adventi-koszoru.jpg", alt: "Arany csillagos adventi koszorú" },
      { src: "assets/viragok/leucadendron.jpg", alt: "Piros leucadendron közelről" },
      { src: "assets/viragok/lila-tulipanos-csokor.jpg", alt: "Lila tulipános csokor csomagolásban" },
      { src: "assets/viragok/krizantem.jpg", alt: "Rozsdaszínű krizantémok" },
      { src: "assets/viragok/feher-asztaldisz.jpg", alt: "Fehér gyertyás asztaldísz tobozokkal és gyapottal" },
      { src: "assets/viragok/rozsaszin-tulipan.jpg", alt: "Rózsaszín tulipánok vázában" },
      { src: "assets/viragok/hortenzia.jpg", alt: "Mályvaszínű hortenzia" },
      { src: "assets/viragok/bordo-liziantusz.jpg", alt: "Bordó liziantuszok" },
      { src: "assets/viragok/oszi-csokor-felulrol.jpg", alt: "Őszi csokor felülről" },
      { src: "assets/viragok/kala.jpg", alt: "Pink kálák" },
      { src: "assets/viragok/uzlet-belso.jpg", alt: "A virágüzlet belső tere vázákkal és dekorációval" },
      { src: "assets/viragok/fenyos-asztaldisz.jpg", alt: "Fenyős asztaldísz fehér bogyókkal" },
      { src: "assets/viragok/bordo-gyertyas-koszoru.jpg", alt: "Bordó gyertyás adventi koszorú" },
      { src: "assets/viragok/piros-tulipan.jpg", alt: "Piros tulipánok" },
      { src: "assets/viragok/vazak-tulipannal.jpg", alt: "Vázák tulipánnal és hortenziával" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Így rendelhet *virágot*",
    intro: "Telefonon, Messengeren, az alábbi űrlapon vagy személyesen az üzletben.",
    steps: [
      { title: "Megkeres", text: "Írja meg, mire és mikorra kéri a virágot, és mennyit szánna rá." },
      { title: "Egyeztetünk", text: "Megbeszéljük a színeket, a virágokat és a stílust." },
      { title: "Elkészítem", text: "A csokrot vagy dekorációt kézzel, frissen kötöm meg." },
      { title: "Átveszi vagy kiszállítom", text: "Átveheti az üzletben, vagy kiszállítom – akár az ország bármely pontjára." }
    ],
    tip: "Tipp: esküvői virágdekorációnál érdemes 1–2 hónappal korábban egyeztetni."
  },
  visit: {
    kicker: "Üzlet",
    title: "A Csongrádi sugárúton *várom*",
    text: "Ugorjon be válogatni, vagy beszéljük meg személyesen a rendelést.",
    address: "6723 Szeged, Csongrádi sgrt. 33. fsz. 2.",
    hours: ["Hétfő: 14:00–19:00", "Kedd: 11:00–18:30", "Szerda–csütörtök: 11:00–19:00", "Péntek: 13:00–19:00", "Szombat: 9:00–15:00", "Vasárnap: 9:00–13:00"],
    mapq: "Flower Chef virágüzlet, Szeged, Csongrádi sugárút 33."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *virágot*",
    text: "Írja meg röviden, milyen virágot szeretne, és hamarosan visszajelzek.",
    phone: "+36 70 616 8237",
    email: "sotetnorbert1990@gmail.com",
    facebook: "https://www.facebook.com/flowerchefszeged"
  },
  footer: { text: "Virágüzlet Szegeden – csokrok, esküvői virág, koszorúk." }
};
