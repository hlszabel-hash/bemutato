/* Alapértelmezett tartalom – az admin "Alaphelyzet" gombja is ezt használja. */
window.SE_DEFAULTS = {
  menu: [
    { label: "Mit kérsz?", href: "#kinalat" },
    { label: "A pult", href: "#pult" },
    { label: "Torta", href: "#torta" },
    { label: "Hol vagyunk", href: "#kapcsolat" }
  ],
  meta: {
    title: "Mediterrán Cukrászda – Kiskunhalas belvárosa",
    description: "Hangulatos cukrászda Kiskunhalas belvárosában: kávé, fagylalt, sütemények és kelyhek egész évben."
  },
  hero: {
    kicker: "Kiskunhalas · belváros",
    title: "Kávé. Fagyi. Süti. *Kehely.*",
    text: "Hangulatos cukrászda Kiskunhalas belvárosában. Egész évben várjuk vendégeinket sütivel, fagyival!",
    btn: "Mit kérsz ma?",
    btn2: "Tortarendelés"
  },
  menu4: {
    kicker: "Mit kérsz?",
    title: "Négy dolog, amiért *bejössz*",
    tabs: [
      { k: "kave", label: "Kávé", h: "Kávé, ahogy szereted", p: "Presszó, cappuccino, latte – a habba néha egy kis süni is kerül.", items: [
        { src: "assets/kepek/sun-latte.jpg", t: "Latte süni-mintával" },
        { src: "assets/kepek/torta-espresso.jpg", t: "Presszó egy szelet tortával" }] },
      { k: "fagyi", label: "Fagyi", h: "Fagylalt a vitrinből", p: "Gyümölcsös és krémes ízek sorban – gombócra, tölcsérbe, dobozba.", items: [
        { src: "assets/kepek/fagyipult.jpg", t: "A fagylaltos vitrin" },
        { src: "assets/kepek/fagyipult2.jpg", t: "Fagyiízek egymás mellett" }] },
      { k: "suti", label: "Süti", h: "Sütemények szeletre", p: "Krémes, mousse-szeletek, torták – minden nap a pultban.", items: [
        { src: "assets/kepek/kremes.jpg", t: "Krémes" },
        { src: "assets/kepek/malnas-szelet.jpg", t: "Málnás mousse-szelet" }] },
      { k: "kehely", label: "Kehely", h: "Kelyhek és forró csoki", p: "Fagyikehely tejszínhabbal, öntettel – télen pedig forró csoki.", items: [
        { src: "assets/kepek/kelyhek.jpg", t: "Fagyikelyhek" },
        { src: "assets/kepek/forro-csoki.jpg", t: "Forró csoki tejszínhabbal" }] }
    ]
  },
  counter: {
    kicker: "A pult",
    title: "Ami *ma* vár",
    text: "December 23-ig még lesz süti és fagyi – utána rövid téli szünet, és újra várunk!",
    items: [
      { src: "assets/kepek/fagyipult.jpg", t: "Fagylaltok" },
      { src: "assets/kepek/kremes.jpg", t: "Krémes" },
      { src: "assets/kepek/malnas-szelet.jpg", t: "Málnás szelet" },
      { src: "assets/kepek/kelyhek.jpg", t: "Kelyhek" }
    ]
  },
  cake: {
    kicker: "Tortarendelés",
    title: "Születésnapra, *névnapra*, csak úgy",
    text: "Írd meg, hány szeletes tortát, milyen ízben és mikorra kérsz – visszajelzünk.",
    sizes: ["8 szelet", "12 szelet", "16 szelet", "20 szelet"],
    flavors: ["Csokoládés", "Gyümölcsös", "Krémes / vaníliás", "Fagylalttorta"]
  },
  contact: {
    kicker: "Hol vagyunk",
    title: "A *belvárosban*, a sétálóutcánál",
    address: "6400 Kiskunhalas, Táncsics utca 3.",
    phone: "+36 70 603 7317",
    facebook: "https://www.facebook.com/people/Grande-Mediterr%C3%A1n-Cukr%C3%A1szda-Kiskunhalas/100028099016837/",
    mapq: "Mediterrán cukrászda, Kiskunhalas, Táncsics u. 3"
  },
  footer: { text: "Kávé, fagyi, süti és kehely Kiskunhalas belvárosában – egész évben." }
};
