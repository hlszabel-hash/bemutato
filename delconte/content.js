/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kávészótár", href: "#kave" },
    { label: "Vitrin", href: "#vitrin" },
    { label: "Ünnepre", href: "#unnep" },
    { label: "Kapcsolat", href: "#kapcsolat" }
  ],
  meta: {
    title: "Del Conte kézműves cukrászda és kávézó – Sárvár, Rákóczi u. 11.",
    description: "Kézműves sütemények, torták, olasz kávé, fagylalt és ünnepi aprósütemény Sárváron – egy csepp Olaszország, minden nap este tízig."
  },
  brand: { name: "Del Conte", tag: "Kézműves cukrászda · Sárvár" },
  hero: {
    kicker: "Sárvár, Rákóczi u. 11. · minden nap 10–22",
    title: "Egy csepp *Olaszország* Sárvár közepén",
    text: "Kézműves sütemények, torták rendelésre, igazi olasz kávé és fagylalt – reggel tíztől egészen este tízig. Városi séta után, fürdőzés előtt vagy egy esti forró csokira.",
    btn: "Melyik kávét kérjem?",
    btn2: "Tortát rendelek",
    stat: "320 Google-vélemény · 3 700 követő",
    image: { src: "assets/kepek/vitrin.jpg", alt: "A Del Conte süteményes vitrinje" },
    side: { src: "assets/kepek/kave-es-torta.jpg", alt: "Kávé és csokoládétorta" }
  },
  coffee: {
    kicker: "Kávészótár",
    title: "Mi a különbség? *Fordítsd meg!*",
    text: "Az olasz kávé nem bonyolult – csak tudni kell, mit kérsz. Koppints a csészére, és megmutatjuk, mi van benne.",
    cups: [
      { n: "Espresso", d: "Egy rövid, sűrű kávé, krémes habbal. Az olasz reggel alapja – állva, a pultnál.", l: [[100, "#3b2316"]] },
      { n: "Macchiato", d: "Espresso egy kanál tejhabbal „megjelölve”. Erős, de puhább.", l: [[75, "#3b2316"], [25, "#f3e7d6"]] },
      { n: "Cappuccino", d: "Harmad espresso, harmad meleg tej, harmad tejhab. Délelőtt az igazi.", l: [[34, "#3b2316"], [33, "#c9a27a"], [33, "#f3e7d6"]] },
      { n: "Caffè latte", d: "Espresso sok meleg tejjel és vékony habbal, pohárban. Lassú délutánokra.", l: [[20, "#3b2316"], [62, "#d9b99a"], [18, "#f3e7d6"]] },
      { n: "Affogato", d: "Egy gombóc vaníliafagyi, „belefojtva” egy forró espressóba. Desszert és kávé egyben.", l: [[45, "#3b2316"], [55, "#f6ecd2"]] },
      { n: "Forró csoki", d: "Sűrű, kanalazós olasz cioccolata, tejszínhabbal. Esti kedvenc.", l: [[75, "#5a2e1d"], [25, "#fff7ea"]] }
    ]
  },
  vitrin: {
    kicker: "A vitrinből",
    title: "Kóstolj *ötfélét* is",
    text: "„Ötféle cukrászterméket kóstoltunk, és egyikbe se tudtunk belekötni” – írta egy győri vendégünk. Torták, piték, szeletek, fagylalt – minden helyben készül.",
    items: [
      { src: "assets/kepek/csokis-szelet.jpg", t: "Csokoládés mousse-szelet" },
      { src: "assets/kepek/mikulas-desszertek.jpg", t: "Mikulás-sapkás desszertek" },
      { src: "assets/kepek/kokuszos-sutemeny.jpg", t: "Kókuszos habos sütemény" },
      { src: "assets/kepek/fagyikehely.jpg", t: "Fagylalt ostyával" },
      { src: "assets/kepek/kave-szeletek.jpg", t: "Kávé és torták a teraszon" },
      { src: "assets/kepek/forro-csoki.jpg", t: "Forró csoki és jegeskávé" }
    ]
  },
  xmas: {
    kicker: "Ünnepre",
    title: "Aprósüti, mézeskalács, *friss kenyér*",
    text: "Díszdobozos aprósütemény, mézeskalács házikó, és a pékpultból tigriskenyér, kalács – rendeld meg előre, mi összekészítjük.",
    items: [
      { src: "assets/kepek/unnepi-doboz.jpg", t: "Ünnepi aprósütemény-doboz" },
      { src: "assets/kepek/mezeskalacs-haz.jpg", t: "Mézeskalács ház" },
      { src: "assets/kepek/tigriskenyer.jpg", t: "Tigriskenyér" },
      { src: "assets/kepek/aprosutemenyek.jpg", t: "Vegyes aprósütemény" },
      { src: "assets/kepek/aprosuti-doboz.jpg", t: "Aprósüti ajándékba" },
      { src: "assets/kepek/piskotak.jpg", t: "Csokis piskóták" }
    ]
  },
  cafe: {
    kicker: "A kávézó",
    title: "Puha fotelek, *este tízig*",
    text: "Modern, kényelmes terem bársonyszékekkel és boxokkal a Rákóczi utcán. Ugorj be a várhoz vezető sétán, vagy maradj egy esti desszertre.",
    images: [
      { src: "assets/kepek/terem.jpg", alt: "A kávézó terme" },
      { src: "assets/kepek/boxok.jpg", alt: "Boxok és bársonyszékek" },
      { src: "assets/kepek/cappuccino.jpg", alt: "Cappuccino" }
    ],
    quote: "Győri kirándulóként tértünk be a városi séta után, és nagyon jól tettük, hogy ezt a helyet választottuk.",
    quoteBy: "Google-vélemény"
  },
  contact: {
    kicker: "Kapcsolat",
    title: "Tortarendelés és *asztalfoglalás*",
    address: "9600 Sárvár, Rákóczi Ferenc u. 11. (kávézó)",
    pickup: "Torták átvétele: Sárvár, Fekete-híd u. 79/a",
    phone: "06 20 406 7107",
    email: "info@ioniacaffe.hu",
    hours: "Minden nap 10:00–22:00",
    facebook: "https://www.facebook.com/profile.php?id=100027208104938",
    mapq: "Del Conte kézműves cukrászda és kávézó, Sárvár, Rákóczi Ferenc u. 11"
  },
  footer: { text: "Kézműves cukrászda és kávézó – egy csepp Olaszország Sárváron." }
};
