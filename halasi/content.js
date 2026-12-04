/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Kínálat", href: "#kinalat" },
    { label: "Rólunk", href: "#rolunk" },
    { label: "Torták", href: "#tortak" },
    { label: "Rendelés menete", href: "#menete" },
    { label: "Cukrászda", href: "#uzlet" }
  ],
  meta: {
    title: "Halasi Cukrászat – torták, sütemények, pogácsa Kecskeméten",
    description: "Halasi László cukrász kecskeméti cukrászdája: egyedi torták, friss sütemények, pogácsa és aprósütemény rendelésre. Rendelés telefonon, Messengeren vagy az oldalon."
  },
  brand: { name: "Halasi Cukrászat", tag: "Halasi László cukrász · Kecskemét" },
  hero: {
    kicker: "Kézműves cukrászda · Kecskemét",
    title: "Helyben készült, *friss* sütemények és torták",
    text: "Születésnapi és ünnepi torták, aprósütemény, pogácsa – prémium alapanyagokból, mindent helyben készítünk. Céges rendezvényre is.",
    btn: "Tortát rendelek",
    btn2: "Nézze meg a tortákat",
    img: "assets/hero-rozsas-emeletes-torta.jpg",
    alt: "Kétszintes fehér torta vörös rózsákkal és gipszvirággal",
    img2: "assets/hero-gyumolcsos-krem.jpg",
    alt2: "Krémes sütemény friss bogyós gyümölcsökkel",
    rating: "4,9",
    ratingText: "Google-értékelés · 100% ajánlja a Facebookon"
  },
  offer: {
    kicker: "Kínálat",
    title: "Tortától a *pogácsáig*",
    intro: "Szerdától vasárnapig készítünk megrendelésre tortát, pogácsát és aprósüteményt. Mindent limitált mennyiségben, frissen.",
    items: [
      { title: "Születésnapi torták", text: "Gyerekeknek és felnőtteknek, felirattal, figurákkal, kedvenc ízekkel.", img: "assets/tortak/happy-birthday-torta.jpg", alt: "Rózsaszín Happy Birthday torta krémvirágokkal" },
      { title: "Ünnepi és esküvői torták", text: "Emeletes torták kerek évfordulókra, esküvőre, keresztelőre.", img: "assets/tortak/arany-emeletes-torta.jpg", alt: "Kétszintes fehér torta arany díszítéssel és fehér cukorrózsákkal" },
      { title: "Pogácsa", text: "Reggel frissen sütve – rendezvényre, munkahelyre, otthonra.", img: "assets/tortak/pogacsa.jpg", alt: "Frissen sült pogácsák közelről" },
      { title: "Aprósütemény-tálak", text: "Vegyes sütemények dobozban vagy tálon, céges eseményre és ünnepekre.", img: "assets/tortak/aprosutemeny-tal.jpg", alt: "Vegyes aprósütemények dobozban sorba rendezve" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "A cukrászdát *Halasi László* viszi",
    text: "A Halasi Cukrászat Kecskeméten, az Izsáki úton várja a vendégeket. Halasi László cukrász és csapata mindent helyben, prémium alapanyagokból készít – a tortáktól a pogácsáig.",
    text2: "Ünnepek előtt is limitált mennyiségben dolgozunk, hogy mindenki friss süteményt kapjon. Tejmentes oroszkrémet és mentes változatokat is kérhet.",
    img: "assets/cukraszda-vitrin.jpg",
    alt: "A Halasi Cukrászat vitrinje süteményekkel és tortákkal",
    facts: [
      { n: "4,9 ★", t: "Google-értékelés" },
      { n: "4 400", t: "követő a Facebookon" },
      { n: "Helyben", t: "készül minden" }
    ]
  },
  gallery: {
    kicker: "Torták",
    title: "Néhány a *tortáink* közül",
    intro: "Születésnapi, ünnepi és formatorták, sütemények a cukrászdából. Kattintson egy képre a nagyításhoz.",
    more: "Még több torta a Facebook-oldalunkon →",
    images: [
      { src: "assets/tortak/harcsa-formatorta.jpg", alt: "Harcsát formázó torta horgászoknak" },
      { src: "assets/tortak/60-as-emeletes-torta.jpg", alt: "Kétszintes fehér torta arany 60-as számmal és rózsaszín virágokkal" },
      { src: "assets/tortak/nyuszis-axolotl-torta.jpg", alt: "Rózsaszín gyerektorta nyuszival és axolotllal" },
      { src: "assets/tortak/karacsonyi-dios-torta.jpg", alt: "Ünnepi diós torta karácsonyi díszekkel" },
      { src: "assets/tortak/motoros-gumi-torta.jpg", alt: "Autógumit formázó fekete torta motorral" },
      { src: "assets/tortak/rozsaszin-rozsas-torta.jpg", alt: "Rózsaszín torta krém- és cukorrózsákkal" },
      { src: "assets/tortak/szivarvanyos-gyerektorta.jpg", alt: "Gyerektorta pasztell szivárvánnyal és unikornissal" },
      { src: "assets/tortak/gyumolcsos-krem-torta.jpg", alt: "Krémtorta gyümölcsökkel és csokoládédíszekkel" },
      { src: "assets/tortak/lila-kameas-torta.jpg", alt: "Lila torta kámeával és gipszvirágokkal" },
      { src: "assets/tortak/autos-2-es-torta.jpg", alt: "Autós gyerektorta kaktuszokkal és 2-es számmal" },
      { src: "assets/tortak/macaronos-emeletes-torta.jpg", alt: "Kétszintes torta macaronokkal és festett mintával" },
      { src: "assets/tortak/csokolade-drip-torta.jpg", alt: "Csokoládés drip torta Happy Birthday felirattal" },
      { src: "assets/tortak/nyuszis-lena-torta.jpg", alt: "Barackszínű torta nyuszifigurával" },
      { src: "assets/tortak/teli-krem-torta.jpg", alt: "Krémtorta téli díszítéssel" },
      { src: "assets/tortak/kisautos-1-es-torta.jpg", alt: "Égszínkék első születésnapi torta kisautóval" },
      { src: "assets/tortak/evfordulos-rajzos-torta.jpg", alt: "Torta vicces rajzzal és arany gömbökkel" },
      { src: "assets/tortak/csokis-korong-sutemeny.jpg", alt: "Csokoládéval bevont omlós korongok" },
      { src: "assets/tortak/gyumolcsos-pisztacias-torta.jpg", alt: "Gyümölcsös torta pisztáciával" },
      { src: "assets/tortak/pillangos-drip-torta.jpg", alt: "Drip torta arany pillangókkal" },
      { src: "assets/tortak/sutemenyes-ajandekdoboz.jpg", alt: "Süteményes ajándékdoboz piros masnival" }
    ]
  },
  order: {
    kicker: "Rendelés menete",
    title: "Így rendelhet *tőlünk*",
    intro: "Telefonon, Messengeren, az alábbi űrlapon vagy személyesen a cukrászdában adhatja le a rendelést.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg, mikorra, hány főre és mit szeretne: tortát, pogácsát vagy süteménytálat." },
      { title: "Egyeztetünk", text: "Megbeszéljük az ízeket, a méretet és a díszítést." },
      { title: "Elkészítjük", text: "Mindent helyben, frissen, prémium alapanyagokból készítünk." },
      { title: "Átveszi", text: "A rendelést a cukrászdában veheti át a megbeszélt napon." }
    ],
    tip: "Tipp: ünnepek előtt limitált mennyiségben vállalunk rendelést – érdemes minél korábban jelentkezni."
  },
  visit: {
    kicker: "Cukrászda",
    title: "Kecskeméten, az Izsáki úton *várjuk*",
    text: "Hétvégén nyitva a cukrászda, hét közben megrendelésre dolgozunk.",
    address: "6000 Kecskemét, Izsáki út 74.",
    hours: ["Szombat–vasárnap: 10:00–18:00", "Szerdától vasárnapig: rendelésre készülő torták, pogácsa, aprósütemény", "Hétfő: szabadnap"],
    mapq: "Halasi Cukrászat, Kecskemét, Izsáki út 74."
  },
  contact: {
    kicker: "Rendelés",
    title: "Rendeljen *tőlünk*",
    text: "Írja meg röviden, mit szeretne rendelni, és hamarosan visszajelzünk.",
    phone: "+36 30 314 2263",
    email: "halasicukraszat@gmail.com",
    facebook: "https://www.facebook.com/halasicukraszat"
  },
  footer: { text: "Helyben készült, friss sütemények Kecskeméten." }
};
