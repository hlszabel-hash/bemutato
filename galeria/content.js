/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Tárlat", href: "#tarlat" },
    { label: "Karácsony", href: "#karacsony" },
    { label: "Műhely", href: "#muhely" },
    { label: "A terem", href: "#terem" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Galéria Cukrászda – családi cukrászda és fagyizó, Baja, Eötvös utca",
    description: "Sütemények, torták, bejgli és fagyi a bajai Galéria Cukrászdában – festmények között, az Eötvös utcában. Rendelés és szaloncukor-műhely."
  },
  brand: { name: "Galéria", tag: "Cukrászda · Baja" },
  hero: {
    kicker: "Családi cukrászda és fagyizó · Eötvös József utca 6.",
    title: "Sütemények, *képek* között",
    text: "Nálunk a falon festmények lógnak, a vitrinben pedig a mi tárlatunk: krémes, pisztáciás-meggyes, dobos és a karácsonyi bejgli. Üljön be egy kávéra – vagy rendelje meg előre.",
    btn: "Rendelés",
    btn2: "Nézze meg a tárlatot",
    img: { src: "assets/kepek/belso-festmenyek.jpg", alt: "A Galéria Cukrászda belső terme festményekkel és fotelekkel" },
    label: { t: "A terem, reggel nyolckor", m: "Fotel, festmény, frissen főzött kávé", n: "Kat. 001" },
    rating: "4,7 ★ · 330 Google-vélemény"
  },
  exhibit: {
    kicker: "Állandó tárlat",
    title: "A vitrin *művei*",
    text: "Kattintson egy képre: a címkén látja, miből készült. Az aktuális kínálat napról napra változik.",
    items: [
      { src: "assets/kepek/pisztacias-meggyes.jpg", t: "Pisztáciás-meggyes szelet", m: "Pisztáciakrém, meggyzselé, babapiskóta", n: "Kat. 014" },
      { src: "assets/kepek/kremes-szelet.jpg", t: "Karamellás krémes", m: "Vajas tészta, vaníliakrém, karamell, pisztácia", n: "Kat. 022" },
      { src: "assets/kepek/dobos-reteg.jpg", t: "Dobos, közelről", m: "Hat lap, csokoládékrém, roppanós karamell", n: "Kat. 031" },
      { src: "assets/kepek/kave-tartlet.jpg", t: "Tartlet és cappuccino", m: "Vajas linzer, karamellkrém – növényi tejjel is", n: "Kat. 045" },
      { src: "assets/kepek/makos-csigak.jpg", t: "Mákos csigák", m: "Kelt tészta, mák, porcukor", n: "Kat. 052" },
      { src: "assets/kepek/fagyi-kehely.jpg", t: "Kézműves fagyi", m: "Nyáron a teraszon, egész évben a pultban", n: "Kat. 060" }
    ]
  },
  xmas: {
    kicker: "Időszaki kiállítás",
    title: "Karácsonyi *tárlat*",
    text: "Diós és mákos bejgli, szaloncukor, ajándékdoboz masnival. A bejglit érdemes előre lefoglalni – az utolsó napokra mindig elfogy.",
    deadline: "2026-12-21",
    deadlineText: "Bejgli-rendelés leadása eddig:",
    images: [
      { src: "assets/kepek/bejgli-kosar.jpg", alt: "Galéria címkés bejglik kosárban, masnival" },
      { src: "assets/kepek/bejgli-sutes.jpg", alt: "Frissen sült, márványos tetejű bejglik a tepsiben" },
      { src: "assets/kepek/ajandekdoboz.jpg", alt: "Galéria ajándékdoboz kockás masnival" },
      { src: "assets/kepek/bejgli-vitrin.jpg", alt: "Becsomagolt bejgli a vitrin előtt" }
    ]
  },
  workshop: {
    kicker: "Műhely",
    title: "Szaloncukrot *készítünk* – együtt",
    text: "Advent idején a teremben szaloncukor-workshopot tartunk: mi adjuk a csokit, a tölteléket és a csomagolót, a vendégek pedig hazaviszik, amit készítettek. Csoportoknak, osztályoknak, baráti társaságoknak is.",
    steps: ["Töltelék és bevonó", "Díszítés kézzel", "Csomagolás, masni", "Hazavisszük"],
    images: [
      { src: "assets/kepek/workshop-teritek.jpg", alt: "Megterített asztal a szaloncukor-workshophoz, formák és szalvéták" },
      { src: "assets/kepek/workshop-diszites.jpg", alt: "Kézzel díszített szaloncukrok tálcán" },
      { src: "assets/kepek/workshop-asztal.jpg", alt: "Workshop közben: tálak, csokoládé és díszítés" }
    ]
  },
  room: {
    kicker: "A terem",
    title: "Baja belvárosában, az *Eötvös utcában*",
    text: "Bent fotelek és festmények, a kirakatban grafikák, kint terasz a sétálóutcán. Sörre, limonádéra, kávéra is beülhet – nem csak süteményre.",
    images: [
      { src: "assets/kepek/cegtabla.jpg", alt: "A Galéria Cukrászda cégtáblája a homlokzaton" },
      { src: "assets/kepek/galeria-sarok.jpg", alt: "Festőállvány és régi hintaszék a terem sarkában" },
      { src: "assets/kepek/kirakat-grafikak.jpg", alt: "Grafikák csipeszen a kirakatban" },
      { src: "assets/kepek/terasz.jpg", alt: "A cukrászda terasza az Eötvös utcában" }
    ]
  },
  reviews: {
    items: [
      { q: "Minden alkalommal, ha Baján járunk, eljövünk ebbe a cukrászdába. Nagyon kedves a kiszolgálás, és isteni finom süteményeket és kávékat kínálnak.", who: "Andrea, Google" },
      { q: "Külön pozitívum, hogy lehet növényi tejjel kérni a kávékat.", who: "Google-vélemény" },
      { q: "Sütemények finomak!", who: "Ágnes, Google" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Tortát, bejglit, *süteménytálat*",
    text: "Írja meg, mit és mikorra szeretne – visszajelzünk, és egyeztetjük az átvételt.",
    tip: "Tortát legalább 3 nappal előbb kérjük."
  },
  contact: {
    address: "6500 Baja, Eötvös József u. 6.",
    phone: "06 70 241 2767",
    email: "galeriacukraszdabaja@gmail.com",
    hours: "Minden nap reggel 8-tól",
    facebook: "https://www.facebook.com/profile.php?id=100046316813683",
    instagram: "https://www.instagram.com/galeriacukraszdabaja/",
    mapq: "Galéria Cukrászda, Baja, Eötvös József u. 6"
  },
  footer: { text: "Családi cukrászda és fagyizó Baja belvárosában." }
};
