/*
  Všechny texty stránky jsou tady, takže je můžeš měnit bez sahání do kódu.
  Vše níže jsou ZATÍM ZÁSTUPNÉ texty: nahraď názvy, popisy a místa.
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
  from: "Od Honzíka pro Barušku",                         // podpis na konci (doplnit)
  brand: "Baruščin den dnů",                        // text vlevo nahoře
  storageKey: "svatek-2026",                // změň, pokud chceš smazat její uložené volby

  intro: {
    kicker: "Všechno nejlepší k svátku Bobíku!!!",
    lead: "Naplánoval jsem nám celý den. Ty si něco vybereš a já udělám vše v mých silách ti to splnit.",
    question: "Jsi připravená na dnešek?",
    yes: "ANOOOOIOO!!!!😃🥹🙂‍↕️",
    noLines: ["Ne", "Opravdu?", "Fakt? 🥺", "Nechytíš nechytíš 😜", "Prde", "Já tu nejsem", "Klikni na ano 💗"],
    scrollCue: "Co je asi dole...?"
  },

  breakfast: {
    kicker: "Dobré ráno holčičko",
    title: "Nastartujeme holčičky den s: snídaní!!",
    lead: "Vyber si z mých kulinářských pochoutek.",
    options: [
      { id: "b1", emoji: "🎂", title: "Speciální svátkový dortíček", text: "Nadýchaný vanilkovo-čokoládový dortíček. Takový, jaký jsi ještě neviděla.🤫 (12 z 10 Bobíků doporučuje - 2 hlasovali dvakrát)", meta: "Až do postýlky · 10 min... pravděpodobně" },
      { id: "b2", emoji: "🍽️", title: "Princeznovská krupicová kaše", text: "Kaše jako od šéfkuchaře. Místní delikatesa.", meta: "Pelíšek · 15 min" },
      { id: "b3", emoji: "🧁", title: "Sladký jogurt mix", text: "Jogurt dochucený proteinem, banánkem a tajnou ingrediencí.", meta: "Podnik Jan · 10 min" },
      { id: "b4", emoji: "❓", title: "Nebo něco úplně jiného?", text: "Vyber si sama, co bys ráda a řekni to Honzíkovi.", meta: "Podnik Jan · 10-45 min" }
    ]
  },

  morning: {
    kicker: "Dopoledne",
    title: "Pak malé překvapení.",
    lead: "Setři kartičku a uvidíš, co budeme dělat.",
    scratchHint: "Setři mě",
    scratchSub: "klikni a táhni 💗",
    scratchSkip: "Nechce se ti stírat? Klikni sem",
    activity: { emoji: "💅", title: "Wellness a nehty", text: "Hýčkání objednané jen pro tebe. Odpočívej, o všechno je postaráno.", meta: "Místo (doplnit) · 2 h" }
  },

  lunch: {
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
