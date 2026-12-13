/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Tortáink", href: "#tortak" },
    { label: "Határidő", href: "#hatarido" },
    { label: "Üzlet", href: "#uzlet" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Kéri Kézműves Cukrászműhely – egyedi torták Kecskeméten, Jókai u. 28–30.",
    description: "Egyedi születésnapi és alkalmi torták, sütemények, pogácsa és poharas desszertek Kecskeméten. Tortarendelés az oldalon."
  },
  brand: { name: "Kéri Kézműves Cukrászműhely", tag: "Kecskemét · Anno 2021" },
  hero: {
    kicker: "Kézműves cukrászműhely Kecskeméten",
    title: "A tortát *úgy* készítjük, ahogy megálmodta",
    text: "Születésnapi, mesefigurás és alkalmi torták, friss sütemények, pogácsa és poharas desszertek – a Jókai utcai műhelyből.",
    btn: "Tortát rendelek",
    btn2: "Mikorra kell?",
    logo: "assets/logo-keri.jpg",
    rating: "4,7 ★ · 53 Google-vélemény",
    cakes: [
      { src: "assets/kepek/unikornis-torta.jpg", name: "Unikornisos csokoládétorta" },
      { src: "assets/kepek/meggyes-habos-torta.jpg", name: "Meggyes-habos torta" },
      { src: "assets/kepek/lol-torta.jpg", name: "Babaházas születésnapi torta" },
      { src: "assets/kepek/varazslos-torta.jpg", name: "Varázslós torta" },
      { src: "assets/kepek/spongyabob-torta.jpg", name: "Képes torta" }
    ]
  },
  counter: {
    kicker: "Ma a pultban",
    title: "Nem csak *torta*",
    items: [
      { t: "Szeletes sütemények", x: "Krémesek, házi szeletek – minden nap frissen.", img: "assets/kepek/szeletes-sutemeny.jpg", alt: "Szeletes sütemény tálcán" },
      { t: "Sütemények tálban", x: "Csokis-habos falatok, aprósütemény – vendégvárónak is.", img: "assets/kepek/sutemenyes-talak.jpg", alt: "Csokoládés habos sütemények és aprósütemény tálcákon" },
      { t: "Pogácsa és poharas desszert", x: "Vendégeink szerint „mennyeiek” – érdemes betérni értük egy kávé mellé." }
    ]
  },
  cakes: {
    kicker: "Tortáink",
    title: "Minden torta *egyedi*",
    intro: "Mondja el a témát, az ízeket és a létszámot – megtervezzük és elkészítjük. Néhány a legutóbbiak közül:",
    images: [
      { src: "assets/kepek/unikornis-torta.jpg", alt: "Unikornisos csokoládétorta szivárvánnyal" },
      { src: "assets/kepek/lol-torta.jpg", alt: "Rózsaszín babaházas születésnapi torta" },
      { src: "assets/kepek/beka-es-jegvarazs-tortak.jpg", alt: "Békás és jégvarázsos gyerektorta" },
      { src: "assets/kepek/meggyes-habos-torta.jpg", alt: "Meggyes-habos torta csokoládécsorgatással" },
      { src: "assets/kepek/varazslos-torta.jpg", alt: "Varázslós témájú születésnapi torta" },
      { src: "assets/kepek/spongyabob-torta.jpg", alt: "Képes torta tejszínhabos díszítéssel" }
    ]
  },
  deadline: {
    kicker: "Rendelési határidő",
    title: "Mikorra *kell* a torta?",
    intro: "Válassza ki az átvétel napját – megmutatjuk, legkésőbb mikor érdemes leadni a rendelést.",
    days: 3,
    note: "Egyedi, figurás tortához inkább egy héttel előbb szóljon."
  },
  reviews: {
    items: [
      { q: "Több tortát is csináltattunk, nagyon finomak és olyan kreáció volt, ahogy szerettük volna. Érdemes az üzletbe is betérni, a pogácsa és a poharas desszertek mennyeiek!", who: "Google-vélemény" },
      { q: "Rugalmas, kedves, és nagyon jó árú, illetve rendkívül finom sütiket, tortákat készítenek itt!", who: "Google-vélemény" },
      { q: "Nagyon finom és szép tortát készítettek nekünk. Köszönöm szépen!", who: "Google-vélemény" }
    ]
  },
  shop: {
    kicker: "Az üzlet",
    title: "Jókai utca *28–30.*",
    text: "A műhely mellett kis üzletünk is van – egy kávé mellé leülhet a teraszon, vagy dobozba csomagoljuk, amit kér.",
    img: "assets/kepek/uzlet-jokai-utca.jpg",
    alt: "A Kéri Kézműves Cukrászműhely üzlete a Jókai utcában, teraszasztallal",
    hours: [
      { d: "Hétfő", h: "10:00–17:00" },
      { d: "Kedd–péntek", h: "8:00–17:00" },
      { d: "Szombat", h: "9:00–13:00" },
      { d: "Vasárnap", h: "9:00–12:00" }
    ]
  },
  order: {
    kicker: "Rendelés",
    title: "Írja meg, *milyen* tortát kér",
    text: "Visszahívjuk, és megbeszéljük a részleteket. Leadhatja telefonon vagy Messengeren is.",
    tip: "Ha van ötlete vagy mintaképe, írja le röviden – a képet Messengeren is elküldheti."
  },
  contact: {
    address: "6000 Kecskemét, Jókai u. 28–30.",
    phone: "06 30 824 6832",
    messenger: "https://m.me/100073340395067",
    facebook: "https://www.facebook.com/profile.php?id=100073340395067",
    mapq: "Kéri Kézműves Cukrászműhely, Kecskemét, Jókai u. 28"
  },
  footer: { text: "Egyedi torták, sütemények, pogácsa – kézzel, Kecskeméten, 2021 óta." }
};
