/*
  Všechny texty stránky jsou tady, takže je můžeš měnit bez sahání do kódu.
  Vše níže jsou ZATÍM ZÁSTUPNÉ texty: nahraď názvy, popisy, místa a časy.
  Zachovej strukturu (čárky, uvozovky, závorky). Emoji můžeš dávat kamkoliv.
*/
window.DAY_CONFIG = {

  /* ===== BRÁNA: kam až se může dostat =====
     Poslední sekce, kterou smí otevřít. Za ní uvidí jen „zamčeno“.
     Pořadí: "intro" → "breakfast" → "morning" → "lunch" → "afternoon" → "dinner" → "mood" → "finale"
     Pro odemčení dalšího kousku dne přepiš hodnotu na další sekci a ulož (online: commit + push).
     "finale" = vše odemčeno. */
  gate: "breakfast",

  /* Jak pomalu utíkají tlačítka „Ne“ a „Vynechat oběd“ (sekundy jednoho přesunu). Víc = pomaleji. */
  runawaySeconds: 1.1,

  name: "Baruška",
  nameVocative: "Baruško",                 // oslovení v nadpisu
  date: "4. prosince",
  from: "Tvůj Jan",                         // podpis na konci (doplnit)
  brand: "Tvůj den",                        // text vlevo nahoře
  storageKey: "svatek-2026",                // změň, pokud chceš smazat její uložené volby

  intro: {
    kicker: "Všechno nejlepší k svátku",
    lead: "Naplánoval jsem pro tebe celý den. Ty vybíráš, já se postarám o zbytek.",
    question: "Jsi připravená na svůj den?",
    yes: "Jasně, jdeme na to!",
    noLines: ["Ne", "Opravdu?", "Fakt? 🥺", "Zkus to znovu", "Nechytíš mě 😜", "Kdepak", "Klikni na ano 💗"],
    scrollCue: "tvůj den pokračuje dole"
  },

  breakfast: {
    time: "9:00",
    kicker: "Dobré ráno",
    title: "Nejdřív to nejdůležitější: snídaně.",
    lead: "Vyber si, jak začne tvůj den.",
    options: [
      { id: "b1", emoji: "🥞", title: "Lívance do postele", text: "Nadýchané lívance s ovocem a kávou, přinesu ti je až do postele.", meta: "Doma · 45 min" },
      { id: "b2", emoji: "🥐", title: "Útulná kavárna", text: "Croissant a flat white v malé kavárně ve městě.", meta: "Kavárna (doplnit) · 1 h" },
      { id: "b3", emoji: "🍓", title: "Brunch", text: "Pořádný brunch: vajíčka, avokádový toast a čerstvý džus.", meta: "Podnik (doplnit) · 1,5 h" }
    ]
  },

  morning: {
    time: "11:00",
    kicker: "Dopoledne",
    title: "Pak malé překvapení.",
    lead: "Setři kartičku a uvidíš, co budeme dělat.",
    scratchHint: "Setři mě",
    scratchSub: "klikni a táhni 💗",
    scratchSkip: "Nechce se ti stírat? Klikni sem",
    activity: { emoji: "💅", title: "Wellness a nehty", text: "Hýčkání objednané jen pro tebe. Odpočívej, o všechno je postaráno.", meta: "Místo (doplnit) · 2 h" }
  },

  lunch: {
    time: "13:30",
    kicker: "Oběd",
    title: "Co si dáme k obědu?",
    lead: "Vyber si oběd.",
    skipLines: ["Vynechat oběd", "Žádné vynechávání 🙅‍♀️", "Musíš se najíst", "Hladová holka = nevrlá holka", "😋 Jíst!"],
    options: [
      { id: "l1", emoji: "🍣", title: "Sushi", text: "Restaurace (doplnit)", meta: "~1 h" },
      { id: "l2", emoji: "🍝", title: "Těstoviny", text: "Restaurace (doplnit)", meta: "~1 h" },
      { id: "l3", emoji: "🥗", title: "Poke bowl", text: "Restaurace (doplnit)", meta: "~45 min" },
      { id: "l4", emoji: "🍔", title: "Burger", text: "Restaurace (doplnit)", meta: "~1 h" }
    ]
  },

  afternoon: {
    time: "15:30",
    kicker: "Odpoledne",
    title: "Tohle, nebo tamto?",
    lead: "Dva plány na odpoledne. Rozhodni ty.",
    or: "nebo",
    options: [
      { id: "a1", emoji: "🎨", title: "Keramická dílna", text: "Vyrobíme si spolu něco roztomilého vlastníma rukama.", meta: "Ateliér (doplnit) · 2 h" },
      { id: "a2", emoji: "🌸", title: "Procházka a dezert", text: "Pomalá procházka parkem a pak nejlepší dezert ve městě.", meta: "Park (doplnit) · 2 h" }
    ]
  },

  dinner: {
    time: "19:30",
    kicker: "Večer",
    title: "A na závěr: večeře.",
    lead: "Vyber si večeři, nebo nech rozhodnout osud.",
    fate: "Ať rozhodne osud",
    options: [
      { id: "d1", emoji: "🍷", title: "Italská", text: "Svíčky, víno a domácí těstoviny.", meta: "Restaurace (doplnit)" },
      { id: "d2", emoji: "🥩", title: "Steakhouse", text: "Pořádný steak se vším všudy.", meta: "Restaurace (doplnit)" },
      { id: "d3", emoji: "🍜", title: "Asijská", text: "Dumplingy, nudle a spousta malých talířků.", meta: "Restaurace (doplnit)" }
    ]
  },

  mood: {
    kicker: "Rychlá kontrola",
    title: "Jak moc se těšíš?",
    lead: "Buď upřímná. (Správná odpověď je jen jedna.)",
    minAllowed: 70,     // níž to nastavit nejde, posuvník odskočí zpátky
    tooLow: "Špatná odpověď, zkus to znovu 😤",
    done: "To rád slyším"
  },

  finale: {
    kicker: "Tvůj den",
    title: "Tady je plán, lásko.",
    letter: [
      "Místo pro dopis (doplnit). Napiš sem něco osobního: proč ji miluješ, vzpomínku z tohoto roku, na co se těšíš.",
      "Sem se hodí i druhý krátký odstavec."
    ],
    ticketTitle: "Tvůj svátek",
    send: "Poslat můj plán",
    restart: "Začít znovu",
    // Kam „Poslat můj plán“ doručí její volby. Prázdný e-mail = plán se jen zkopíruje do schránky.
    email: "",
    emailSubject: "Můj plán na svátek 💗"
  },

  // Obrazovka za bránou
  locked: {
    kicker: "Pokračování příště",
    title: "Tady to pro teď končí.",
    lead: "Další část dne se odemkne později. Buď trpělivá 😘",
    dot: "Zatím zamčeno"
  },

  // Pětinásobné kliknutí na velké srdce na začátku ukáže tohle
  secret: "Našla jsi tajemství 🙈 (doplnit: vtip nebo kompliment, kterému rozumíte jen vy dva)",
  secretClose: "Jééé 💗",

  // Drobné texty rozhraní
  ui: {
    continue: "Pokračovat",
    seeDay: "Ukaž můj den",
    steps: { intro: "Začátek", breakfast: "Snídaně", morning: "Překvapení", lunch: "Oběd", afternoon: "Odpoledne", dinner: "Večeře", mood: "Nálada", finale: "Tvůj den" },
    yay: ["Skvělá volba 😋", "Ooo, dobrá volba 😍", "Jo! 🥰", "Perfektní 💗", "To se mi líbí 😊", "Máš vkus 💅"],
    niceTry: "Hezký pokus 😏",
    surprise: "Překvapení! 🥰",
    notChosen: "Zatím nevybráno",
    excitement: "Jak moc se těším",
    copied: "Plán zkopírován! Pošli mi ho 💌",
    copyFailed: "Nepodařilo se zkopírovat, udělej screenshot 📸",
    restartConfirm: "Začít den znovu? Tvoje volby se smažou.",
    heartLabel: "Srdíčko. Zkus na něj kliknout víckrát?",
    scratchLabel: "Stírací kartička. Táhni po ní a odkryj ji.",
    rangeLabel: "Jak moc se těšíš"
  }
};
