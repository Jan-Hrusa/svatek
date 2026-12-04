/*
  Všechny texty stránky jsou tady, takže je můžeš měnit bez sahání do kódu.
  Vše níže jsou ZATÍM ZÁSTUPNÉ texty: nahraď názvy, popisy a místa.
  Zachovej strukturu (čárky, uvozovky, závorky). Emoji můžeš dávat kamkoliv.
*/
window.DAY_CONFIG = {

  /* ===== BRÁNA: kam až se může dostat =====
     Poslední sekce, kterou smí otevřít. Za ní uvidí jen „zamčeno“.
     Pořadí: "intro" → "breakfast" → "morning" → "lunch" → "game" → "afternoon" → "dinner" → "evening" → "mood" → "finale"
     Pro odemčení dalšího kousku dne přepiš hodnotu na další sekci a ulož (online: commit + push).
     "finale" = vše odemčeno. */
    gate: "afternoon",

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
    title: "Nastartujeme holčičky den se snídaní!!",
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
    title: "Teď malé překvapení pro Barušku",
    lead: "Setři kartičku a uvidíš, co budeme dělat.",
    scratchHint: "Setři mě",
    scratchSub: "klikni a táhni 💗",
    scratchSkip: "Nechce se ti stírat? Klikni sem",
    activity: { emoji: "🧑‍🦲", title: "Vousy, vousy, všude vousy", text: "Pro moji holčičku, nechám si oholit tvářičku.", meta: "Koupelna · 30 min" }
  },

  lunch: {
    kicker: "Oběd",
    title: "Co si dáme k obědu?",
    lead: "Vyber si oběd zlatíčko.",
    skipLines: ["Vynechat oběd", "Žádné vynechávání 🙅‍♀️", "Musíš se napapat", "Hungry girlie = grumpy girlie", "HAM HAM HAM", "😋 Jíst!"],
    options: [
      { id: "l1", emoji: "🍲", title: "Polévka dle výběru", text: "Dovozem až do pusinky", meta: "~1 h" },
      { id: "l2", emoji: "🍝", title: "Těstoviny alá Honzík", text: "Restaurace Jan", meta: "~1 h" },
      { id: "l3", emoji: "🥗", title: "Poke bowl", text: "Restaurace Jan (čarovný dovoz)", meta: "~45 min" },
      { id: "l4", emoji: "🍔", title: "Burger", text: "Restaurace Jan (masitá pobočka)", meta: "~1 h" }
    ]
  },

  // Piškvorky po obědě. Když vyhraje, dostane dárek navíc.
  game: {
    kicker: "Malá hra",
    title: "Zahrajeme si piškvorky?",
    lead: "Když mě porazíš, dostaneš ode mě dárek navíc 🎁",
    pick: "Za co chceš hrát?",
    crosses: "Křížky",
    circles: "Kolečka",
    pickFirst: "Nejdřív si vyber křížky, nebo kolečka 👆",
    yourTurn: "Tvůj tah 💗",
    hisTurn: "Na tahu je Honzík ✋",              // když hraje Honzík osobně
    modeLabel: "Honzík hraje osobně 🙋‍♂️",        // přepínač nad hrou: zapnuto = hrajete spolu na jednom počítači
    thinking: "Honzík přemýšlí… 🤔",
    won: "Vyhrála jsi! 🥳",
    lost: "Honzík vyhrál 😜",
    draw: "Remíza 🤝",
    again: "Hrát znovu",
    attemptText: "Pokus {n} z {max}",
    noTriesLeft: "Pokusy došly. Dárek navíc tentokrát nebude 😜",
    prizeTitle: "Dárek navíc je tvůj! 🎁",
    ticketWon: "Dárek navíc vyhrán!",
    ticketLost: "Tentokrát bez dárku navíc",
    attempts: 3,        // kolik her má na výhru (0 = neomezeně)
    difficulty: 0.6,    // jak dobře hraje Honzík: 0 = úplně náhodně, 1 = nikdy neprohraje
    sheStarts: true,    // true = vždycky začíná ona, false = začínají křížky
    vsHuman: false      // výchozí poloha přepínače: false = hraje počítač, true = Honzík osobně
  },

  afternoon: {
    kicker: "Odpoledne",
    title: "Tohle, nebo tamto?🤔",
    lead: "Dva plány na odpoledne. Vyber si.",
    or: "nebo",
    options: [
      { id: "a1", emoji: "🛁", title: "Relaxace ve vířivce", text: "Hezky si popovídáme na střeše ve vířivce.", meta: "Střecha · 2 h" },
      { id: "a2", emoji: "🌸", title: "Procházka a dezert", text: "Pomalá procházka s nejlepší zmrzlinou na světě.", meta: "Okolí · 2 h" }
    ]
  },

  dinner: {
    kicker: "Večer",
    title: "A na závěr: večeře.",
    lead: "Vyber si večeři, nebo nech rozhodnout osud.",
    fate: "Ať rozhodne osud",
    options: [
      { id: "d1", emoji: "🍣", title: "Sushi", text: "Oblíbené súšo", meta: "Restaurace v postýlce" },
      { id: "d2", emoji: "🍝", title: "Těstoviny alá Honzík", text: "Domácí těstoviny se vším všudy.", meta: "Restaurace Jan" },
      { id: "d3", emoji: "🍜", title: "Running sushi", text: "Dumplingy, sushi a spousta malých talířků.", meta: "Restaurace za rohem" }
    ]
  },

  // Večerní překvapení po večeři: stírací kartička jako dopoledne
  evening: {
    kicker: "Po večeři",
    title: "A ještě jedno překvapení pro Barušku",
    lead: "Setři kartičku a uvidíš, co tě ještě čeká.",
    scratchHint: "Setři mě",
    scratchSub: "klikni a táhni 💗",
    scratchSkip: "Nechce se ti stírat? Klikni sem",
    activity: { emoji: "🤩", title: "Masáž na vyřešení všech bolavých svalíků.", text: "Můžeš využít dneska, nebo kdykoliv jindy.", meta: "Pokojíček" }
  },

  mood: {
    kicker: "Rychlá kontrola",
    title: "Jak moc se těšíš?🤔",
    lead: "Buď upřímná. (Správná odpověď je jen jedna.)",
    minAllowed: 70,     // níž to nastavit nejde, posuvník odskočí zpátky
    tooLow: "Špatná odpověď, zkus to znovu 😤",
    done: "HURÁÁÁÁ"
  },

  finale: {
    kicker: "Tvůj den",
    title: "Tady je plán, holčičko moje.",
    letter: [
      "Ahoj Baruško. Jestli jsi došla až sem, tak to znamená, že jsi zvládla celý svůj speciální den. Víš, že dneska všechny Barušky slavily to, že máš svátek? Chci ti říct, že mi přijdeš neskutečně krásná, jsem na tebe moc pyšný a že si tě moc vážím. Každý den mi děláš radost a maluješ mi úsměv na obličej. Jsi moje zlatíčko. Doufám, že sis dnešek moc užila! Miluju tě!",
      "Mimochodem... Všechny dárečky na tebe budou čekat doma.🤫"
    ],
    ticketTitle: "Tvůj svátek",
    send: "Poslat můj plán",
    restart: "Začít znovu",
    // Kam „Poslat můj plán“ doručí její volby. Prázdný e-mail = plán se jen zkopíruje do schránky.
    email: "john.hrusa@gmail.com",
    emailSubject: "Můj plán na svátek 💗"
  },

  // Obrazovka za bránou
  locked: {
    kicker: "Pokračování za chvilku",
    title: "Tady to zatím končí.",
    lead: "Další část dne se odemkne později. Buď trpělivá holčičko😘",
    dot: "Zatím zamčeno"
  },

  // Pětinásobné kliknutí na velké srdce na začátku ukáže tohle
  secret: "Našla jsi tajemství 🙈 Jsi moje zvědavé zlatíčko! Vyhrála jsi dárek navíc!",
  secretClose: "Jééé 💗",
  secretTicket: "Tajný dárek nalezen!",   // řádek v souhrnu, jen když tajemství našla

  // Drobné texty rozhraní
  ui: {
    continue: "Pokračovat",
    seeDay: "Ukaž můj den",
    steps: { intro: "Začátek", breakfast: "Snídaně", morning: "Překvapení", lunch: "Oběd", game: "Piškvorky", afternoon: "Odpoledne", dinner: "Večeře", evening: "Večerní překvapení", secret: "Tajemství", mood: "Nálada", finale: "Tvůj den" },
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
