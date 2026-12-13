/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Esküvőre", href: "#eskuvo" },
    { label: "Tortakönyv", href: "#tortakonyv" },
    { label: "Nyitvatartás", href: "#nyitva" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Torta Sarok – esküvői és születésnapi torták, Kecskemét-Hetényegyháza",
    description: "Emeletes esküvői torták, első szülinapi és gyerektorták, lagzis sós és édes sütemények Kecskemét-Hetényegyházán."
  },
  brand: { name: "Torta Sarok", tag: "Kecskemét-Hetényegyháza" },
  hero: {
    kicker: "Tortaműhely Hetényegyházán",
    title: "Torták a nagy *napokra*",
    text: "Emeletes esküvői torták, első születésnapi és mesés gyerektorták, lagzis sós és édes sütemények – minden elképzelést megvalósítunk.",
    btn: "Tortát rendelek",
    btn2: "Tortakönyv",
    tiers: [
      { src: "assets/kepek/oziskas-torta-reszlet.jpg", alt: "Őzikés torta cukorvirágokkal, közelről" },
      { src: "assets/kepek/eskuvoi-torta-viragos.jpg", alt: "Háromemeletes fehér esküvői torta rózsaszín virágokkal" },
      { src: "assets/kepek/vitrin-sutemenyek.jpg", alt: "A Torta Sarok vitrinje süteményekkel, a polcon torták" }
    ],
    rating: "4,9 ★ a Google-ön · 12 ezer követő"
  },
  wedding: {
    kicker: "Esküvőre",
    title: "Emeletes torta *és* a lagzi süteményei",
    text: "Megtervezzük a tortát a ruhához, a virágokhoz és a helyszínhez – és ha kéri, a vendégeknek a sós és édes süteménytálakat is mi készítjük.",
    quote: "„Lagzinkra vittünk innen tortákat és nagy mennyiségben sós és édes süteményeket. Mindenkinek nagyon ízlett.”",
    images: [
      { src: "assets/kepek/eskuvoi-torta-viragos.jpg", alt: "Fehér emeletes torta rózsaszín virágokkal és páfránnyal" },
      { src: "assets/kepek/eskuvoi-torta-nyirfas.jpg", alt: "Nyírfakéreg-mintás esküvői torta virágokkal" },
      { src: "assets/kepek/eskuvoi-torta-letisztult.jpg", alt: "Letisztult fehér esküvői torta jegyespár-figurával" },
      { src: "assets/kepek/eskuvoi-torta-piros-rozsas.jpg", alt: "Esküvői torta rózsákkal és zöld levelekkel" },
      { src: "assets/kepek/eskuvoi-torta-pudros.jpg", alt: "Púderrózsaszín, ezüst alsó emeletes torta virágokkal" },
      { src: "assets/kepek/eskuvoi-torta-csipkes.jpg", alt: "Fehér esküvői torta virágfüzérrel és sziluett-figurával" }
    ]
  },
  book: {
    kicker: "Tortakönyv",
    title: "Lapozzon a *tortáink* között",
    cats: ["Összes", "Esküvő", "Első szülinap", "Gyerektorta"],
    items: [
      { src: "assets/kepek/eskuvoi-torta-pudros.jpg", cat: "Esküvő", name: "Púderrózsaszín emeletes torta" },
      { src: "assets/kepek/elso-szulinapi-macis-torta.jpg", cat: "Első szülinap", name: "Macis első szülinapi torta masnival" },
      { src: "assets/kepek/oziskes-emeletes-torta.jpg", cat: "Első szülinap", name: "Őzikés kétemeletes torta" },
      { src: "assets/kepek/balerinas-koronas-torta.jpg", cat: "Gyerektorta", name: "Balerinás torta koronával" },
      { src: "assets/kepek/varazslos-bagolyos-torta.jpg", cat: "Gyerektorta", name: "Varázslós torta baglyocskával" },
      { src: "assets/kepek/eskuvoi-torta-nyirfas.jpg", cat: "Esküvő", name: "Nyírfakéreg-mintás esküvői torta" },
      { src: "assets/kepek/eskuvoi-torta-letisztult.jpg", cat: "Esküvő", name: "Letisztult fehér esküvői torta" }
    ]
  },
  reviews: {
    items: [
      { q: "Fiam első szülinapjára rendeltünk tőlük 2 db tortát, amik isteni finomak és nem mellesleg gyönyörűek voltak! Minden elképzelésemet megvalósították!", who: "Google-vélemény" },
      { q: "Nagyon szépen köszönjük, hogy a kisfiunk első születésnapjára ennyire csodálatos és finom tortát készítettek! Legközelebb is csak a Torta Sarok!", who: "Google-vélemény" },
      { q: "Mindenkinek nagyon ízlett, emellett nagyon kedvesek és segítőkészek voltak. Csak ajánlani tudom!", who: "Google-vélemény" }
    ]
  },
  hours: {
    kicker: "Nyitvatartás és átvétel",
    title: "Szerdától *szombatig*",
    text: "A műhelyben hétfőn és kedden sütünk, ezért az üzlet szerdától szombatig, 9 és 15 óra között van nyitva. A megrendelt tortákat ilyenkor lehet átvenni.",
    days: [
      { d: "Hétfő", h: "zárva" }, { d: "Kedd", h: "zárva" }, { d: "Szerda", h: "9:00–15:00" }, { d: "Csütörtök", h: "9:00–15:00" },
      { d: "Péntek", h: "9:00–15:00" }, { d: "Szombat", h: "9:00–15:00" }, { d: "Vasárnap", h: "zárva" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Meséljen a *tortáról*",
    text: "Írja meg az alkalmat, a létszámot és az elképzelését – visszahívjuk, és együtt megtervezzük.",
    tip: "Esküvői tortát érdemes 2–3 hónappal előbb egyeztetni."
  },
  contact: {
    address: "6044 Kecskemét-Hetényegyháza, Kossuth Lajos u. 84.",
    phone: "06 30 582 5489",
    email: "info@tortasarok.hu",
    facebook: "https://www.facebook.com/profile.php?id=100064170091612",
    instagram: "https://www.instagram.com/tortasarok/",
    mapq: "Torta Sarok, Kecskemét, Kossuth Lajos u. 84"
  },
  footer: { text: "Esküvői, születésnapi és alkalmi torták – Hetényegyházáról." }
};
