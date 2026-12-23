/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Süti-naptár", href: "#naptar" },
    { label: "A vitrin", href: "#vitrin" },
    { label: "Terasz", href: "#terasz" },
    { label: "Rendelés", href: "#rendeles" }
  ],
  meta: {
    title: "Muskátli Cukrászda – Kiskunhalas, Kossuth utca 47/a",
    description: "Muskátli Cukrászda Kiskunhalason: saját készítésű sütemények és torták, fagylalt, fedett terasz a Kossuth utcán."
  },
  hero: {
    kicker: "Kiskunhalas · Kossuth utca 47/a",
    title: "Muskátli *Cukrászda*",
    text: "Saját készítésű sütemények, torták és fagylalt – nyáron a fedett teraszon, télen a meleg cukrászdában.",
    btn: "Mi a szezon sütije?",
    btn2: "Tortát rendelek"
  },
  season: {
    kicker: "Süti-naptár",
    title: "Minden *évszaknak* megvan a sütije",
    text: "Válassz hónapot! (A naptár példa – az aktuális kínálatot a Facebookon is posztoljuk.)",
    months: [
      { m: "Január–február", h: "Farsangi fánk, krémesek", p: "Szalagos fánk és a klasszikus krémes – a farsangi asztalra is rendelhető.", src: "assets/kepek/vitrin.jpg" },
      { m: "Március–április", h: "Húsvéti torták, epres kosárkák", p: "Az első eper megérkezik: kosárkák, gyümölcsös szeletek, húsvéti torták.", src: "assets/kepek/epres-kosarka.jpg" },
      { m: "Május–augusztus", h: "Fagyi a teraszon", p: "Gombóc, kehely, fagyitál – a fedett teraszon, zöld szőnyegen, a Kossuth utcán.", src: "assets/kepek/fagyi-tal.jpg" },
      { m: "Szeptember–október", h: "Ballagásra, szülinapra torták", p: "Születésnapi és alkalmi torták rendelésre, szeletre a hűtővitrinből.", src: "assets/kepek/szulinapi-torta.jpg" },
      { m: "November–december", h: "Mákosguba torta, bejgli", p: "A karácsony elengedhetetlen desszertje: mákosguba torta – és persze bejgli.", src: "assets/kepek/tortahuto.jpg" }
    ]
  },
  showcase: {
    kicker: "A vitrin",
    title: "Ma is *frissen* töltve",
    items: [
      { src: "assets/kepek/vitrin.jpg", t: "Teli süteményes vitrin" },
      { src: "assets/kepek/epres-kosarka.jpg", t: "Epres kosárka" },
      { src: "assets/kepek/piskotatekercs.jpg", t: "Piskótatekercs" },
      { src: "assets/kepek/tortahuto.jpg", t: "Torták a hűtővitrinben" },
      { src: "assets/kepek/szulinapi-torta.jpg", t: "Csokoládés születésnapi torta" }
    ]
  },
  terrace: {
    kicker: "A terasz",
    title: "Fedett terasz a *Kossuth utcán*",
    text: "Zöld szőnyeg, virágládák, árnyék – nyáron a város egyik legkellemesebb helye egy fagyira vagy egy kávéra.",
    items: [
      { src: "assets/kepek/terasz-nappal.jpg", t: "A fedett terasz nappal" },
      { src: "assets/kepek/epulet.jpg", t: "A cukrászda épülete" },
      { src: "assets/kepek/belso.jpg", t: "A cukrászda belső tere" }
    ]
  },
  contact: {
    kicker: "Rendelés",
    title: "Tortát, süteményt *előre* is",
    text: "Írjátok meg, mit és mikorra kértek – visszajelzünk e-mailben vagy telefonon.",
    address: "6400 Kiskunhalas, Kossuth utca 47/a",
    phone: "+36 77 421 683",
    email: "kozlacukraszda@gmail.com",
    facebook: "https://www.facebook.com/p/Musk%C3%A1tli-Cukr%C3%A1szda-61579149789473/",
    mapq: "Muskátli Cukrászda, Kiskunhalas, Kossuth u. 47/a"
  },
  footer: { text: "Saját készítésű sütemények, torták és fagylalt Kiskunhalason." }
};
