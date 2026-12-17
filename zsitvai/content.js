/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Vitrin", href: "#vitrin" },
    { label: "Kert vagy szalon", href: "#hely" },
    { label: "Ünnepre", href: "#unnep" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Zsitvai Cukrászda – 1969 óta Szekszárdon",
    description: "Családi cukrászda Szekszárdon 1969 óta: krémes, mézes, gyümölcstorták, kézműves fagylalt, ünnepi sütemények. Kerthelyiség és szalon a Mikes utcában."
  },
  brand: { name: "Zsitvai", tag: "Cukrászda · Szekszárd", since: "1969" },
  hero: {
    kicker: "Szekszárd, Mikes u. 8. · minden nap 8–18",
    title: "A kapun belül *1969 óta* ugyanaz az íz",
    text: "A borostyános kerti kapu alatt több mint ötven éve sütünk. Klasszikus krémes, mézes, gyümölcstorta, kézműves fagylalt – a szalonban vagy a kertben, kávé mellé.",
    btn: "Mi van a vitrinben?",
    btn2: "Kert vagy szalon?",
    stat: "830+ Google-vélemény · 7 300 követő",
    image: { src: "assets/kepek/kerti-kapu.jpg", alt: "A Zsitvai Cukrászda kerti kapuja „1969” felirattal" }
  },
  vitrin: {
    kicker: "A vitrinből",
    title: "Klasszikusok, *ahogy* emlékszel rájuk",
    text: "Magas, remegős krémes, puha mézes, roskadásig gyümölcsös torta – és nyáron kézműves fagylalt tölcsérben, kehelyben.",
    items: [
      { src: "assets/kepek/kremes.jpg", t: "Krémes", d: "a ház klasszikusa" },
      { src: "assets/kepek/mezes-szelet.jpg", t: "Mézes szelet", d: "puha lapok, csokimáz" },
      { src: "assets/kepek/gyumolcstorta.jpg", t: "Gyümölcstorta", d: "friss bogyós gyümölccsel" },
      { src: "assets/kepek/vitrin.jpg", t: "A vitrin", d: "naponta frissen" },
      { src: "assets/kepek/fagyikehely.jpg", t: "Fagylaltkehely", d: "tejszínhabbal" },
      { src: "assets/kepek/fagyi-tolcser.jpg", t: "Fagyi tölcsérben", d: "kézműves ízek" }
    ]
  },
  place: {
    kicker: "Hova ülj?",
    title: "Kert *vagy* szalon?",
    modes: [
      { k: "Kert", t: "Borostyán alatt, a kapun belül", d: "Nyáron a kerthelyiségben, kovácsoltvas asztaloknál, árnyékban – fagyival, jeges kávéval, egy szelet krémessel.", imgs: [ { src: "assets/kepek/kert.jpg", alt: "A kerthelyiség" }, { src: "assets/kepek/terasz.jpg", alt: "Terasz a kertben" }, { src: "assets/kepek/kave-szelet.jpg", alt: "Kávé és szelet a teraszon" } ] },
      { k: "Szalon", t: "Csillár, márványasztal, vitrin", d: "Télen a régi hangulatú szalonban: hajlított támlás székek, márványasztalok, csillár – és forró csoki az ablak mellett.", imgs: [ { src: "assets/kepek/szalon.jpg", alt: "A cukrászda szalonja" }, { src: "assets/kepek/szalon-ablak.jpg", alt: "Asztal az ablak mellett" }, { src: "assets/kepek/bejarat.jpg", alt: "A bejárat" } ] }
    ],
    quote: "Egy esős délelőtt érkeztünk ebbe a csodálatos cukrászdába. Kedves, gyors kiszolgálásban volt részünk, a sütemények nagyon finomak voltak.",
    quoteBy: "Google-vélemény"
  },
  xmas: {
    kicker: "Ünnepre",
    title: "Bejgli, mézes puszedli, *barackos táska*",
    text: "Ha nincs időtök sütni, mi készültünk: diós és mákos bejgli, puha mézes puszedli, kalács, táskák – a karácsonyi asztalra vagy ajándékba. Kérjétek előre!",
    images: [
      { src: "assets/kepek/bejgli-es-pogacsa.jpg", alt: "Bejgli, kalács és mézes" },
      { src: "assets/kepek/barackos-taska.jpg", alt: "Barackos táskák" }
    ]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Két helyen *várunk*",
    address: "7100 Szekszárd, Mikes u. 8.",
    phone: "06 74 319 869",
    address2: "7100 Szekszárd, Dienes Valéria u. 27.",
    phone2: "06 74 316 041",
    email: "",
    hours: "Minden nap 8:00–18:00",
    facebook: "https://www.facebook.com/zsitvai.cukraszda/",
    mapq: "Zsitvai Cukrászda, Szekszárd, Mikes u. 8"
  },
  footer: { text: "Családi cukrászda Szekszárdon, 1969 óta." }
};
