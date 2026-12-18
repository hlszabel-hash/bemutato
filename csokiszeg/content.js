/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "A fiókok", href: "#fiokok" },
    { label: "A bolt", href: "#bolt" },
    { label: "Ajándék", href: "#ajandek" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "CsokiSzeg – kézműves csokoládébolt Kőszeg főterén",
    description: "Kézműves csokoládék, panettone, brownie, sütőcsoki, nemeztáskák és ajándékutalvány Kőszeg főterén, a Várkör 69.-ben – egy egykori vasboltban."
  },
  brand: { name: "CsokiSzeg", tag: "Kőszeg · Várkör 69." },
  hero: {
    kicker: "Kőszeg főterén, a Jézus Szíve-templom tövében",
    title: "Ne fald! *Élvezd* a csokoládét.",
    text: "Valaha vasbolt volt – innen a szeg, Kőszegből a többi. Ma kézműves csokoládék, olasz panettone, francia brownie és apró ajándékok várnak a műemlékházban, amit egy kis ékszerdobozzá varázsoltunk.",
    btn: "Mi van a fiókokban?",
    btn2: "Ajándékutalványt kérek",
    a: { src: "assets/kepek/kirakat-este.jpg", alt: "A CsokiSzeg kirakata este, karácsonyi fényekkel" },
    b: { src: "assets/kepek/bolt-belso.jpg", alt: "A bolt belseje karácsonyfával" },
    c: { src: "assets/kepek/hazikos-doboz.jpg", alt: "Kőszegi házikó formájú csokisdoboz" },
    stat: "★ 5,0 · 100% ajánlja (31) · 142 Google-vélemény · 4 000 követő"
  },
  drawers: {
    kicker: "A régi vasbolti szekrény",
    title: "Húzd ki a *fiókot*",
    text: "Ahol régen szögek és csavarok lapultak, ma csokoládé. Kattints egy fiókra, és megmutatjuk, mi van benne.",
    list: [
      { n: "Kézműves táblák", no: "01", d: "Hazai és külföldi manufaktúrák táblái – a vendégeink kedvence a fehércsokis–pisztáciás.", src: "assets/kepek/hazikos-doboz.jpg" },
      { n: "Panettone", no: "02", d: "Olasz panettone gesztenyével, csokoládéval, masnival – karácsonyra a legszebb ajándék.", src: "assets/kepek/panettone-masni.jpg" },
      { n: "Brownie és cookie", no: "03", d: "Normandiai brownie és maxi cookie dobozban – kávé mellé, vendégvárónak.", src: "assets/kepek/brownie.jpg" },
      { n: "Sütőcsoki", no: "04", d: "Süthető étcsokipasztilla otthoni sütéshez – most félnél is olcsóbban, a készlet erejéig.", src: "assets/kepek/sutocsoki.jpg" },
      { n: "Nemeztáskák", no: "05", d: "Multifelt nemeztáskák új színekben – türkiz, konyak, homok.", src: "assets/kepek/nemeztaskak.jpg" },
      { n: "Bor és ajándék", no: "06", d: "Válogatott borok csoki mellé, ajándékcsomagnak összekészítve.", src: "assets/kepek/bor-es-taska.jpg" }
    ]
  },
  shop: {
    kicker: "A bolt",
    title: "Egy kis *ékszerdoboz* a romokból",
    text: "Három gyerekkel lettünk csokirajongók: kirándulásokon mindig betértünk a helyi édességboltokba. 2013 őszén döntöttük el, hogy Kőszeg is megérdemel egy otthonos, kiváló minőségű csokoládét áruló kis boltot. A főtéri helyiség hét éve üresen állt, műemlék – sok munka volt, de megérte.",
    images: [
      { src: "assets/kepek/kirakat-nappal.jpg", alt: "A bolt homlokzata nappal" },
      { src: "assets/kepek/bolt-fenyo.jpg", alt: "Polcok és karácsonyfa a boltban" },
      { src: "assets/kepek/panettone.jpg", alt: "Panettone a karácsonyfa alatt" }
    ],
    facts: [ { k: "2014", v: "óta a főtéren" }, { k: "műemlék", v: "egykori vasbolt" }, { k: "100%", v: "ajánlja (31 vélemény)" } ]
  },
  gift: {
    kicker: "Ajándék",
    title: "Ha nem tudod, *melyiket* – utalvány",
    text: "Ajándékutalványt is kérhetsz, és szívesen félretesszük, amit kinéztél – csak szólj („Sziasztok, 2 csomaggal félretennétek nekem?” – „Persze!”).",
    image: { src: "assets/kepek/utalvany.jpg", alt: "CsokiSzeg ajándékutalványok a fenyő előtt" },
    amounts: ["3 000 Ft", "5 000 Ft", "10 000 Ft", "Egyedi összeg"]
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Gyere be, vagy *tetess félre*",
    address: "9730 Kőszeg, Várkör 69.",
    phone: "06 20 458 9842",
    email: "csokiszeg@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/csokiszeg.2014",
    mapq: "Csokiszeg, Kőszeg, Várkör 69"
  },
  footer: { text: "Kézműves csokoládébolt Kőszeg főterén. Ne fald! Élvezd a csokoládét!" }
};
