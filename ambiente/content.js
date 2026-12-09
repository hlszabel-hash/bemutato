/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Alkalmak", href: "#alkalmak" },
    { label: "Helyszín", href: "#helyszin" },
    { label: "Vasárnapi lakoma", href: "#lakoma" },
    { label: "Képek", href: "#kepek" },
    { label: "Ajánlatkérés", href: "#ajanlat" }
  ],
  venues: [
    { title: "Díszterem", text: "Fehér drapériás, elegáns terem esküvői vacsorához, céges estékhez, télen-nyáron.", img: "assets/hero-terem.jpg", alt: "Megterített díszterem fehér drapériával" },
    { title: "Erdei kert tóval", text: "Szertartás a tóparton, koktél a pavilonnál, terített asztalok a fák alatt.", img: "assets/kert-pavilon.jpg", alt: "A kert pavilonnal és kerti bútorokkal" }
  ],
  sunday: {
    kicker: "Minden vasárnap",
    title: "Lordok *lakomája*",
    text: "Vasárnapi svédasztal több mint 20 féle fogással, korlátlanul – családdal, barátokkal. Asztalfoglalás telefonon; az aktuális árat és a menüt a Facebookon tesszük közzé.",
    img: "assets/kepek/oldalas.jpg",
    alt: "Sült oldalas burgonyával"
  },
  meta: {
    title: "Ambiente Rendezvényközpont a Balázs Lovastanyán – Kiskunhalas",
    description: "Esküvő, céges rendezvény, családi ünnep a Kiskunhalas melletti Balázs Lovastanyán, erdei kertben, saját konyhával. Vasárnapi svédasztal, szállás. Ajánlatkérés az oldalon."
  },
  brand: { name: "Ambiente", tag: "Rendezvényközpont · Balázs Lovastanya, Kiskunhalas" },
  hero: {
    kicker: "Rendezvényközpont · Kiskunhalas, Sóstó",
    title: "Ünnep az *erdő* ölelésében",
    text: "Esküvő, céges rendezvény, születésnap vagy keresztelő – díszterem, erdei kert tóval és pavilonnal, saját konyha bőséges tálakkal. Vendégeinknek szállást is adunk.",
    btn: "Ajánlatot kérek",
    btn2: "Képek",
    img: "assets/hero-kert-to.jpg",
    alt: "Terített asztalok a kertben a tó partján, rózsaszín masnis székekkel",
    img2: "assets/hero-terem.jpg",
    alt2: "Megterített díszterem fehér drapériával",
    rating: "4,8",
    ratingText: "264 Google-értékelés alapján"
  },
  offer: {
    kicker: "Rendezvények",
    title: "Minden *ünnepre* van helyünk",
    intro: "Díszterem és erdei kert – a menüt, a dekorációt és a szállást egy kézből intézzük.",
    items: [
      { title: "Esküvő", text: "Szertartás az erdei kertben, vacsora a díszteremben – a vendégek a helyszínen meg is szállhatnak.", img: "assets/kepek/erdei-asztal.jpg", alt: "Fehér terítékes asztal a kertben, kőfal és erdő előtt" },
      { title: "Céges rendezvény", text: "Évnyitó, csapatépítő, évzáró – nagy tálakkal, svédasztallal, kerti programmal.", img: "assets/kepek/grilltal.jpg", alt: "Bőséges grilltál sült húsokkal" },
      { title: "Családi ünnepek", text: "Születésnap, keresztelő, ballagás, évforduló – kisebb és nagyobb társaságnak.", img: "assets/kepek/hidegtal.jpg", alt: "Hidegtál falatkákkal az ablak előtt" },
      { title: "Vasárnapi svédasztal", text: "„Lordok lakomája”: több mint 20 féle fogás korlátlanul – asztalfoglalással.", img: "assets/kepek/nyarstal.jpg", alt: "Nyárson sült húsok zöldségekkel" }
    ]
  },
  about: {
    kicker: "Rólunk",
    title: "A Balázs Lovastanyán, a *Sóstó* mellett",
    text: "Komplexumunk Kiskunhalason, a Sóstó közelében, Soltvadkert irányában, az 53-as főút szomszédságában található. Erdei kert tóval és pavilonnal, díszterem és szálláshelyek várják a vendégeket.",
    text2: "Saját konyhánk bőséges tálakkal, hagyományos magyar ételekkel és különlegességekkel készül – a hidegtáltól a nyársas grilltálig.",
    img: "assets/kert-pavilon.jpg",
    alt: "A kert pavilonnal, kőburkolatos sétánnyal és kerti bútorokkal",
    facts: [
      { n: "4,8 ★", t: "Google-értékelés" },
      { n: "264", t: "értékelés a Google-ben" },
      { n: "5 300", t: "követő a Facebookon" }
    ]
  },
  gallery: {
    kicker: "Képek",
    title: "Helyszín és *ízek*",
    intro: "A díszterem, a kert és a konyhánk. Kattintson egy képre a nagyításhoz.",
    more: "Még több kép a Facebook-oldalunkon →",
    images: [
      { src: "assets/hero-terem.jpg", alt: "A díszterem esküvőre terítve" },
      { src: "assets/hero-kert-to.jpg", alt: "Kerti terítés a tó partján" },
      { src: "assets/kepek/erdei-asztal.jpg", alt: "Asztal az erdei kertben" },
      { src: "assets/kert-pavilon.jpg", alt: "Pavilon és kerti ülőgarnitúra" },
      { src: "assets/kepek/erdo.jpg", alt: "Az erdő a rendezvényközpont mellett" },
      { src: "assets/kepek/hidegtal.jpg", alt: "Hidegtál" },
      { src: "assets/kepek/grilltal.jpg", alt: "Grilltál" },
      { src: "assets/kepek/oldalas.jpg", alt: "Sült oldalas burgonyával" },
      { src: "assets/kepek/nyarstal.jpg", alt: "Nyársas tál" },
      { src: "assets/kepek/sushi.jpg", alt: "Sushi-tál" }
    ]
  },
  order: {
    kicker: "Ajánlatkérés",
    title: "Így szervezzük meg *együtt*",
    intro: "Telefonon, e-mailben vagy az alábbi űrlapon kérhet ajánlatot.",
    steps: [
      { title: "Megkeres minket", text: "Írja meg az alkalmat, a dátumot és a vendégek számát." },
      { title: "Ajánlatot küldünk", text: "Terem, menü, dekoráció, szállás – mindenről egy ajánlatban." },
      { title: "Bejárás", text: "Szívesen megmutatjuk a helyszínt, és mindent személyesen egyeztetünk." },
      { title: "Az ünnep", text: "A rendezvény napján mi mindenről gondoskodunk." }
    ],
    tip: "Tipp: a tavaszi és nyári hétvégék, főleg az esküvői szezon, gyorsan betelnek – érdemes télen foglalni."
  },
  visit: {
    kicker: "Megközelítés",
    title: "Kiskunhalason, a Sóstó mellett *várjuk*",
    text: "Soltvadkert irányában, az 53-as főút szomszédságában. Bejárás előtt kérjük, egyeztessen időpontot.",
    address: "6400 Kiskunhalas, Sóstó külterület 0579/18",
    hours: ["Rendezvények: előre egyeztetett időpontban", "Szállás: bejelentkezés 15:00-tól"],
    mapq: "Ambiente Rendezvényközpont a Balázs Lovastanyán, Kiskunhalas"
  },
  contact: {
    kicker: "Ajánlatkérés",
    title: "Kérjen *ajánlatot*",
    text: "Írja meg röviden, milyen rendezvényt tervez, és hamarosan visszajelzünk.",
    phone: "+36 20 281 1002",
    email: "balazslovastanya@gmail.com",
    facebook: "https://www.facebook.com/people/Ambiente-Rendezv%C3%A9nyk%C3%B6zpont-a-Bal%C3%A1zs-Lovastany%C3%A1n/100063532900261/"
  },
  footer: { text: "Rendezvényközpont a Balázs Lovastanyán, Kiskunhalas." }
};
