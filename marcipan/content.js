/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Torták", href: "#tortak" },
    { label: "Szimatoló", href: "#szimat" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Marcipán Cukrászda – egyedi torták, sütemények, fagyi · Ajka",
    description: "Egyedi és figurás torták, sütemények, fagylalt és kávé Ajkán, a Frankel Leó utcában. Tortarendelés online."
  },
  brand: { name: "Marcipán", tag: "Cukrászda · Ajka" },
  hero: {
    kicker: "Ajka, Frankel Leó u. 10.",
    title: "A *legügyesebb* tortakészítők Ajkán",
    text: "Így írják rólunk a vendégeink. Térképes, hóemberes, cicás vagy elegáns fehér – megsütjük azt a tortát, amit elképzeltél. Mellé sütemény, fagyi és egy jó kávé a kockás abroszos asztalnál.",
    btn: "Tortát rendelek",
    btn2: "Mit egyek ma?",
    stat: "425 Google-vélemény · 1 900 követő",
    image: { src: "assets/kepek/vitrin-terem.jpg", alt: "A Marcipán Cukrászda vitrinje és terme" }
  },
  cakes: {
    kicker: "Egyedi torták",
    title: "Pont olyan, *mint elképzelted*",
    text: "Hozz egy ötletet, egy képet vagy csak egy szót – a többit mi kitaláljuk. Gyerekzsúrra, szülinapra, céges eseményre.",
    items: [
      { src: "assets/kepek/terkep-torta.jpg", t: "Túratérképes torta" },
      { src: "assets/kepek/hoember-torta.jpg", t: "Hóemberes téli torta" },
      { src: "assets/kepek/cicas-torta.jpg", t: "Cicás torta" },
      { src: "assets/kepek/feher-torta.jpg", t: "Elegáns fehér torta" },
      { src: "assets/kepek/szulinapi-torta.jpg", t: "Boldog szülinapot!" },
      { src: "assets/kepek/csokis-torta.jpg", t: "Csokis céges torta" }
    ]
  },
  quiz: {
    kicker: "Marci szimatolója",
    title: "Mit *szimatolsz* ma ki?",
    text: "Marci, a cukrászda kutyája mindig tudja, mi illik hozzád. Válaszolj három kérdésre!",
    q: [
      { t: "Mennyi időd van?", a: ["Csak beugrom", "Leülök egy kicsit", "Rendelni jöttem"] },
      { t: "Milyen kedved van?", a: ["Csokis", "Gyümölcsös", "Valami hideg"] },
      { t: "Kivel jöttél?", a: ["Egyedül", "Párommal", "A családdal"] }
    ],
    res: [
      { k: "Csokis tartaletek", d: "Ropogós tészta, selymes csokikrém, egy pötty hab – két falat boldogság útközben.", src: "assets/kepek/csokis-tartlet.jpg" },
      { k: "Forró csoki és szelet", d: "Ülj le a kockás abroszhoz: tejszínhabos forró csoki és egy szelet a vitrinből.", src: "assets/kepek/forro-csoki-szeletek.jpg" },
      { k: "Egyedi torta", d: "Mondd el, kinek és milyen alkalomra – megtervezzük együtt.", src: "assets/kepek/terkep-torta.jpg" },
      { k: "Gyümölcsös desszertek", d: "Marcipán gyümölcsök, színes mini desszertek – a névadó édesség.", src: "assets/kepek/marcipan-gyumolcsok.jpg" },
      { k: "Fagyi", d: "Nyáron is, télen is: válogass a pultból, tölcsérben vagy kehelyben.", src: "assets/kepek/vitrin.jpg" },
      { k: "Kávé latte arttal", d: "Cappuccino, rajta a nevünk – mellé egy piros szíves szelet.", src: "assets/kepek/latte-art.jpg" }
    ]
  },
  vitrin: {
    kicker: "A vitrinből",
    title: "Alig lehet *választani*",
    text: "Sok finom sütemény és fagyi, barátságos árakon – így írják a vendégeink. A kínálat naponta változik.",
    images: [
      { src: "assets/kepek/vitrin.jpg", alt: "A hűtött vitrin" },
      { src: "assets/kepek/minidesszertek.jpg", alt: "Mini desszertek tálcán" },
      { src: "assets/kepek/marcipan-gyumolcsok.jpg", alt: "Marcipán gyümölcsök" },
      { src: "assets/kepek/latte-art.jpg", alt: "Cappuccino Marcipán felirattal" }
    ],
    reviews: [
      { q: "Még mindig a legügyesebb tortakészítők. Pont olyan lett, mint elképzeltük.", a: "Google-vélemény" },
      { q: "Nagyon sok finom sütemény és fagyi van, alig lehet választani, és az ár is nagyon jó.", a: "Google-vélemény" },
      { q: "Átutazóban voltunk Ajkán. Remek kis hely, csodaszép süteményekkel.", a: "Google-vélemény" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Mesélj a *tortádról*",
    address: "8400 Ajka, Frankel Leó u. 10.",
    phone: "06 30 235 0613",
    email: "marcipanajka@gmail.com",
    hours: "K–V 10:00–18:00 · Hétfő zárva",
    facebook: "https://www.facebook.com/marcipancukiajka/",
    mapq: "Marcipán Cukrászda, Ajka, Frankel Leó u. 10"
  },
  footer: { text: "Egyedi torták, sütemények, fagyi és kávé Ajkán." }
};
