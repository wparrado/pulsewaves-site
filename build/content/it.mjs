export default {
  lang: "it",
  dir: "ltr",
  path: "it/",
  meta: {
    title: "PulseWaves — Musica generata dal vivo dal tuo battito",
    description:
      "PulseWaves trasforma la tua frequenza cardiaca in tempo reale in musica binaurale dal vivo — per concentrazione, sonno, pisolini e relax. Non è una playlist: ogni nota nasce dal tuo battito. Gratis su Google Play.",
  },
  nav: { how: "Come funziona", pricing: "Piani", faq: "Domande", cta: "Scarica gratis" },
  hero: {
    eyebrow: "Musica biofeedback, generata dal vivo",
    h1a: "La tua musica dovrebbe",
    h1b: "battere con te",
    sub:
      "PulseWaves compone musica binaurale dal vivo, nota dopo nota — niente loop preregistrati, niente playlist. Suona bene fin da subito con un battito base stabile, e si sincronizza con il tuo battito reale non appena colleghi un wearable.",
    ctaPrimary: "Scarica PulseWaves gratis",
    ctaSecondary: "Guarda come funziona",
    points: [
      "Biofeedback dal vivo, non una playlist fissa",
      "10 strumenti, 4 visualizzatori, 5 modalità",
      "Gratis per iniziare — senza carta di credito",
    ],
  },
  device: { label: "Generazione in corso", mode: "Modalità concentrazione", status: "Nessun dispositivo connesso" },
  trust: {
    eyebrow: "Prima di installare",
    title: "Cos'è PulseWaves — e cosa non è",
    items: [
      { title: "App di benessere e intrattenimento", desc: "Pensata per concentrazione, riposo e relax. Non diagnostica, cura né tratta alcuna condizione." },
      { title: "Il tuo battito guida la musica", desc: "Lo usiamo per plasmare ogni sessione dal vivo — leggi la nostra Informativa sulla privacy per sapere esattamente cosa viene raccolto e perché." },
      { title: "Piano gratuito, con limiti reali", desc: "Il piano Gratis è davvero utilizzabile: due modalità, quattro strumenti e sessioni da 25 minuti, con pubblicità nelle pause del Pomodoro." },
    ],
  },
  features: {
    eyebrow: "Come funziona",
    title: "Suona bene da sola. Ancora meglio con un wearable.",
    lead:
      "Senza wearable non c'è problema — PulseWaves genera una sessione completa dal vivo partendo da un battito base stabile. Abbina un dispositivo che condivide la frequenza cardiaca tramite Health Connect su Android — la maggior parte degli orologi Wear OS, Fitbit e fonti Google Fit — oppure collega direttamente un cardiofrequenzimetro Bluetooth, e passa a seguire il tuo battito reale dal vivo.",
    cards: [
      { icon: "🫀", title: "Adattiva per natura", desc: "Tempo, texture e armonia cambiano in tempo reale con la tua frequenza cardiaca." },
      { icon: "🎧", title: "Binaurale, generata dal vivo", desc: "Ogni nota viene sintetizzata sul tuo dispositivo, nell'istante — non è una registrazione in loop." },
      { icon: "🍅", title: "Pomodoro integrato", desc: "I cicli di concentrazione e pausa si gestiscono da soli, senza toccare il telefono." },
      { icon: "🎹", title: "10 strumenti dal vivo", desc: "Pad, Kalimba, Rhodes, Pianoforte a coda, Campana tibetana, Marimba, Archi e altro." },
      { icon: "🌈", title: "4 visualizzatori", desc: "Il tuo battito trasformato in geometria che respira e pulsa con te." },
      { icon: "🌙", title: "5 modalità", desc: "Concentrazione, Relax, Sonno, Pisolino e AutoBiosonic — scegli in base al momento." },
    ],
  },
  video: { eyebrow: "Guarda", title: "PulseWaves in azione" },
  shots: {
    eyebrow: "Dentro l'app",
    title: "Uno sguardo più da vicino",
    captions: [
      "Il player dal vivo — scegli modalità, strumento e stile visivo, poi lascia che sia il battito a guidarti.",
      "Il visualizzatore Biosonico trasforma il tuo battito in geometria che respira e pulsa.",
      "I piani sono trasparenti fin dalla prima schermata — vedi esattamente cosa include ciascuno prima di scegliere.",
      "Le modalità bloccate si sbloccano con una breve pubblicità o un abbonamento — decidi tu, ogni volta.",
    ],
  },
  pricing: {
    eyebrow: "Piani",
    title: "Inizia gratis. Passa a un piano superiore solo se vuoi di più.",
    lead: "Nessuna prova che inizia a farti pagare in silenzio. Annulla quando vuoi da Google Play.",
    plans: [
      {
        name: "Gratis",
        price: "0 $",
        period: "",
        tag: "Per iniziare",
        features: [
          "Modalità Concentrazione + Relax",
          "4 strumenti (Pad, Bell, Kalimba, Flauto)",
          "Visualizzatore Biosonico",
          "Sessioni da 25 minuti",
          "Pomodoro 25/5, con pubblicità",
        ],
      },
      {
        name: "Pro",
        price: "1,99 $",
        period: "/mese",
        tag: "Il più scelto",
        featured: true,
        features: [
          "Tutto Gratis, più:",
          "Modalità Sonno + Pisolino",
          "7 strumenti (+ Rhodes, Marimba, Archi)",
          "Nessun limite di durata sessione",
          "Pomodoro senza pubblicità",
        ],
      },
      {
        name: "Premium+",
        price: "4,99 $",
        period: "/mese",
        tag: "3 giorni gratis",
        features: [
          "Tutto Pro, più:",
          "Modalità AutoBiosonic",
          "Tutti i 10 strumenti",
          "Connessione Bluetooth diretta al cardiofrequenzimetro",
          "Tutti i 4 visualizzatori",
        ],
      },
    ],
    note: "Prezzi mostrati in USD; il tuo store potrebbe mostrare il prezzo in valuta locale. Gestisci o annulla il tuo abbonamento quando vuoi da Google Play.",
  },
  faq: {
    eyebrow: "Domande frequenti",
    title: "Rispondiamo ai tuoi dubbi",
    items: [
      {
        q: "Serve uno smartwatch o un cardiofrequenzimetro?",
        a: "No. PulseWaves riproduce una sessione completa dal vivo da sola, partendo da un battito base a riposo stabile. Collegala tramite Health Connect su Android (la maggior parte degli orologi Wear OS, Fitbit e fonti Google Fit) oppure abbina direttamente un cardiofrequenzimetro Bluetooth, e passa al tuo battito reale dal vivo — l'esperienza migliore, ma mai obbligatoria.",
      },
      {
        q: "Quali wearable e app salute sono compatibili?",
        a: "Tutto ciò che può condividere la frequenza cardiaca tramite Health Connect su Android — la maggior parte degli orologi Wear OS, Fitbit e fonti Google Fit — funziona su qualsiasi piano. Premium+ permette inoltre di abbinare direttamente un cardiofrequenzimetro Bluetooth. Le integrazioni native con Samsung Health e Huawei Health sono nella nostra roadmap, non ancora disponibili.",
      },
      {
        q: "PulseWaves funziona offline?",
        a: "Sì — il motore musicale dal vivo gira interamente sul tuo dispositivo, quindi le sessioni funzionano senza connessione a internet. Serve una connessione solo per la pubblicità nel piano Gratis e per gestire l'abbonamento.",
      },
      {
        q: "I miei dati di frequenza cardiaca sono privati?",
        a: "La tua frequenza cardiaca viene usata per plasmare ogni sessione dal vivo sul tuo dispositivo. PulseWaves usa anche analytics standard, segnalazione crash e, nel piano Gratis, pubblicità. Leggi l'Informativa sulla privacy completa per sapere esattamente cosa viene raccolto e condiviso.",
      },
      {
        q: "PulseWaves è un dispositivo medico?",
        a: "No. PulseWaves è un'app di benessere e intrattenimento. Non diagnostica, cura, monitora né guarisce alcuna condizione medica, e non sostituisce l'assistenza professionale.",
      },
      {
        q: "Qual è la vera differenza tra Gratis, Pro e Premium+?",
        a: "Gratis copre Concentrazione e Relax con 4 strumenti e sessioni da 25 minuti. Pro (1,99 $/mese) rimuove il limite di sessione, aggiunge Sonno e Pisolino, e toglie la pubblicità dal Pomodoro. Premium+ (4,99 $/mese) sblocca tutte le modalità, tutti i 10 strumenti, tutti i 4 visualizzatori e la connessione Bluetooth diretta.",
      },
      {
        q: "Cosa cambia se collego un wearable?",
        a: "Senza, PulseWaves suona partendo da un battito base stabile — tutte le modalità funzionano comunque. Collegando un wearable, tempo, texture e visualizzatore seguono dal vivo il tuo battito reale — esattamente ciò su cui la modalità AutoBiosonic è pensata per reagire.",
      },
      {
        q: "Posso annullare quando voglio?",
        a: "Sì. Gli abbonamenti vengono addebitati e gestiti tramite Google Play — annulla quando vuoi, senza chiamate né moduli.",
      },
    ],
  },
  finalCta: {
    title: "Il tuo prossimo battito potrebbe essere la prima nota.",
    lead: "Gratis per iniziare. Senza carta di credito. Due minuti per la tua prima sessione dal vivo.",
    cta: "Scarica PulseWaves gratis",
  },
  footer: {
    tagline: "La musica che batte con te.",
    privacy: "Informativa sulla privacy",
    disclaimer: "PulseWaves è un'app di benessere e intrattenimento. Non è un prodotto medico e non diagnostica, cura né tratta alcuna condizione.",
  },
  langSwitcherLabel: "Lingua",
  skipToContent: "Vai al contenuto",
};
