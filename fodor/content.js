/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kínálat", href: "#kinalat" },
    { label: "Cukrászdáink", href: "#cukraszdaink" },
    { label: "Torta rendelés", href: "#rendeles" },
    { label: "Képek", href: "#kepek" }
  ],
  meta: {
    title: "Fodor Cukrászda – Kecskemét, Szabadság tér",
    description: "A Fodor Cukrászda Kecskemét belvárosában: sütemények, torták, hagyományos főzött fagylalt, kávé. Három helyen a városban. Tortarendelés telefonon vagy az oldalon."
  },
  brand: { name: "Fodor Cukrászda", tag: "Kecskemét" },
  hero: {
    kicker: "Kecskemét · Szabadság tér",
    title: "Sütemény és kávé a *Szabadság téren*",
    text: "Klasszikus belvárosi cukrászda márványasztalokkal, terasszal a tér fái alatt. Friss sütemények, ünnepi torták és hagyományos, főzött fagylalt.",
    btn: "Tortát rendelek",
    btn2: "Cukrászdáink",
    img: "assets/kepek/homlokzat.jpg",
    alt: "A Fodor Cukrászda sárga, díszes homlokzata a Szabadság téren",
    img2: "assets/kepek/szelet-es-kave.jpg",
    alt2: "Csokoládés tortaszelet és tejeskávé a márványasztalon",
    rating: "4,2",
    ratingText: "568 Google-értékelés"
  },
  offer: {
    kicker: "Kínálat",
    title: "A vitrinből, *frissen*",
    intro: "Naponta készülő sütemények, torták rendelésre és nyáron főzött fagylalt.",
    items: [
      { title: "Sütemények", text: "Krémesek, szeletek, minyonok és klasszikus tortaszeletek – helyben vagy elvitelre.", img: "assets/kepek/vitrin.jpg", alt: "Süteményes vitrin" },
      { title: "Torták rendelésre", text: "Születésnapra, névnapra, családi ünnepre – az ízt és a méretet együtt beszéljük meg.", img: "assets/kepek/szelet-es-kave.jpg", alt: "Tortaszelet kávéval" },
      { title: "Főzött fagylalt", text: "Hagyományos, főzött technológiával készülő fagylalt – kehelyben vagy tölcsérben.", img: "assets/kepek/fagyi-tolcser.jpg", alt: "Fagylalt tölcsérben" },
      { title: "Kávé és teázás", text: "Kávé, forró csoki, tea a márványasztaloknál vagy a teraszon.", img: "assets/kepek/kavehazi-terem.jpg", alt: "A kávéházi terem márványpadlóval és piros székekkel" }
    ]
  },
  shops: {
    kicker: "Cukrászdáink",
    title: "Háromszor *Kecskeméten*",
    intro: "Válassza ki, melyik Fodor cukrászdába indulna – megmutatjuk az utat.",
    items: [
      { name: "Szabadság tér", note: "A fő cukrászda, terasszal", address: "6000 Kecskemét, Szabadság tér 1/2.", phone: "+36 76 497 545", hours: "Nyitás: 10:00", mapq: "Fodor Cukrászda, Kecskemét, Szabadság tér 1/2" },
      { name: "Széchenyi tér", note: "Cukrászat a Széchenyi téren", address: "6000 Kecskemét, Széchenyi tér 14.", phone: "+36 76 476 370", hours: "Nyitás: 10:00", mapq: "Fodor Cukrászat, Kecskemét, Széchenyi tér 14" },
      { name: "Március 15. utca", note: "Kávézó és cukrászat", address: "6000 Kecskemét, Március 15. u. 1.", phone: "+36 30 263 0933", hours: "Nyitás: 11:00", mapq: "Fodor Cukrászat, Kecskemét, Március 15. utca 1" }
    ]
  },
  about: {
    kicker: "A ház",
    title: "Kecskemét *szívében*",
    text: "A Szabadság téri cukrászda a belváros egyik legszebb épületében működik: magas ablakok, márványpadló, régi idők hangulata – és a tér fái alatt nyáron terasz.",
    text2: "Sokan évtizedek óta ide járnak egy szelet süteményre, egy gombóc fagyira vagy egy kávéra a városnézés közben.",
    img: "assets/kepek/epulet-a-parkbol.jpg",
    alt: "A cukrászda épülete a Szabadság tér fái között",
    facts: [
      { n: "568", t: "Google-értékelés" },
      { n: "3", t: "cukrászda a városban" },
      { n: "3 800", t: "követő a Facebookon" }
    ]
  },
  gallery: {
    kicker: "Képek",
    title: "Egy délután a *Fodorban*",
    intro: "Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalunkon →",
    images: [
      { src: "assets/kepek/homlokzat.jpg", alt: "A cukrászda bejárata" },
      { src: "assets/kepek/kavehazi-terem.jpg", alt: "Kávéházi terem" },
      { src: "assets/kepek/szelet-es-kave.jpg", alt: "Tortaszelet és kávé" },
      { src: "assets/kepek/fagylalt-es-sutemeny.jpg", alt: "Fagylaltkehely és porcukros sütemény" },
      { src: "assets/kepek/pult.jpg", alt: "A pult és a fagylaltos vitrin" },
      { src: "assets/kepek/bejarat.jpg", alt: "A bejárat belülről" },
      { src: "assets/kepek/epulet-szemben.jpg", alt: "Az épület szemből" },
      { src: "assets/kepek/vitrin.jpg", alt: "Sütemények a vitrinben" }
    ]
  },
  order: {
    kicker: "Torta rendelés",
    title: "Így rendelhet *tortát*",
    steps: [
      { title: "Megírja", text: "Mikorra, hány főre és milyen tortát szeretne." },
      { title: "Visszahívjuk", text: "Egyeztetjük az ízt, a díszítést és az árat." },
      { title: "Átveszi", text: "A megbeszélt napon, a választott cukrászdában." }
    ],
    tip: "Tipp: hétvégi és ünnepi tortát érdemes 3–5 nappal előre megrendelni."
  },
  contact: {
    kicker: "Torta rendelés",
    title: "Rendeljen *tortát*",
    text: "Írja meg röviden, mit szeretne, és hamarosan visszajelzünk.",
    phone: "+36 76 497 545",
    email: "fodor.cuki@t-online.hu",
    facebook: "https://www.facebook.com/FodorCukraszda"
  },
  footer: { text: "Sütemények, torták és főzött fagylalt Kecskemét belvárosában." }
};
