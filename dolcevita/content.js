/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Mentes torták", href: "#tortak" },
    { label: "Aprósüti", href: "#aprosuti" },
    { label: "Bejgli", href: "#bejgli" },
    { label: "Desszertek", href: "#desszertek" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Dolce Vita Cukrászda – mentes és olasz desszertek · Szentendre",
    description: "Dolce Vita Cukrászda Szentendrén, a Bogdányi úton: sokféle cukormentes, gluténmentes, tejmentes és vegán torta, aprósütemény, bejgli, olasz desszertek, kávé és fagylalt."
  },
  brand: { name: "Dolce Vita Cukrászda", tag: "Szentendre · Bogdányi út 28." },
  hero: {
    kicker: "Szentendre · pár lépésre a Dunától",
    title: "Édes élet – *mentesen is*",
    text: "Sokféle mentes sütemény, hagyományos és olasz desszertek, olasz kávé és fagylalt. Cukormentes, gluténmentes, tejmentes vagy vegán? Nálunk mindenki talál tortát.",
    btn: "Mentes tortát keresek",
    btn2: "Rendelés",
    stat: "153 Google-értékelés · 4,6 ★",
    plates: [
      { src: "assets/kepek/realisztikus-gyumolcsok.jpg", alt: "Gyümölcs formájú realisztikus desszertek" },
      { src: "assets/kepek/pisztacia-torta.jpg", alt: "Pisztáciás torta" },
      { src: "assets/kepek/malnas-torta.jpg", alt: "Málnás torta" }
    ]
  },
  cakes: {
    kicker: "Rendelhető mentes torták",
    title: "Szűrj rá, *mire figyelsz*",
    text: "Jelöld be, milyen mentességre van szükséged – mutatjuk, melyik tortánk jó neked, és milyen méretben rendelheted (szeletszám).",
    tags: ["Cukormentes", "Gluténmentes", "Tejmentes", "Vegán"],
    list: [
      { n: "Tiramisu", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Őrség zöld aranya", s: "8, 16", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Nagyi Kedvence", s: "8, 16", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Somlói revolúció", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Sacher", s: "8, 16", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Puncs", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Maxi King", s: "8, 16", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Eszterházy", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes, Tejmentes" },
      { n: "Sült sajttorta (pisztácia, nutella, erdei gyümölcs, karamellás)", s: "10, 20", f: "Cukormentes, Gluténmentes, Vegán" },
      { n: "Eper mascarpone", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes" },
      { n: "Snicker's mascarpone", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes" },
      { n: "Pisztácia mascarpone", s: "4, 8, 12, 16, 20, 30", f: "Cukormentes, Gluténmentes" }
    ]
  },
  small: {
    kicker: "Mentes aprósütemények",
    title: "Ünnepre, *kilóra*",
    list: [
      { n: "Barackos isler, barackos linzer", f: "Cukormentes, gluténmentes, vegán", p: "5 990 Ft / 0,5 kg" },
      { n: "Mini zserbó, kókusztekercs", f: "Cukormentes, gluténmentes, tejmentes", p: "4 990 Ft / 0,5 kg" },
      { n: "Fagyasztott pogácsa (sajtos, tökmagos, túrós)", f: "Cukor- és gluténmentes", p: "9 990 Ft / 1 kg" }
    ]
  },
  bejgli: {
    kicker: "Karácsonyi bejglik",
    title: "Háromféleképpen *készül*",
    cols: [
      { h: "Hagyományos", items: "Mákos · Diós · Gesztenyés" },
      { h: "Cukormentes, gluténmentes, tejmentes", items: "Mákos · Diós · Aszalt barackos-kesudiós" },
      { h: "Gluténmentes, tejmentes, cukorral", items: "Mákos · Diós · Vörösboros fügés-pekándiós · Aszalt gyümölcsös-mandulás" }
    ]
  },
  sweets: {
    kicker: "A pultból",
    title: "Úgy néz ki, mint a *gyümölcs*",
    text: "Realisztikus desszertjeink: mangó, citrom, eper, málna, áfonya – a pultban, amíg el nem fogynak.",
    items: [
      { src: "assets/kepek/realisztikus-gyumolcsok.jpg", t: "Realisztikus gyümölcsök" },
      { src: "assets/kepek/afonya-desszertek.jpg", t: "Áfonyás desszertek" },
      { src: "assets/kepek/narancs-torta.jpg", t: "Narancsos torta" },
      { src: "assets/kepek/rozsas-torta.jpg", t: "Málnás-habos torta" },
      { src: "assets/kepek/pisztacia-tart.jpg", t: "Pisztáciás tart" },
      { src: "assets/kepek/malnas-torta.jpg", t: "Málnás torta" }
    ]
  },
  about: {
    kicker: "A cukrászda",
    title: "Macskaköves utca, *olasz kávé*",
    text: "A Bogdányi úton, pár lépésre a Duna-parttól. Olasz kávé, limonádé, fagylalt, cannoli a pultban – és aki gluténmentesen vagy cukormentesen él, nálunk is bátran választhat.",
    quote: "„Végre egy cannolit láttam virítani a pultban.” – egy vendégünk a Google-ben"
  },
  contact: {
    kicker: "Rendelés",
    title: "Írd meg, *mire van szükséged*",
    address: "2000 Szentendre, Bogdányi út 28.",
    phone: "06 30 730 9792",
    email: "dolcevita.szentendre@gmail.com",
    hours: "Nyitvatartás a Facebook-oldalon",
    facebook: "https://www.facebook.com/p/Dolce-Vita-Cukr%C3%A1szda-100084323340479",
    mapq: "Dolce Vita Cukrászda, Szentendre, Bogdányi út 28"
  },
  footer: { text: "Mentes, hagyományos és olasz desszertek Szentendrén." }
};
