// Fixed German copy of the Versetzung pages per Land (German only, like the Ratgeber).

export const VERSETZUNG_COPY = {
  factRegel: 'Versetzt mit',
  factChance: 'Wenn es knapp wird',
  /** "in NRW", "im Saarland". Worded for "versetzung <land>". */
  regelnHeading: (inLand: string) => `Wann wird man ${inLand} versetzt?`,
  ausgleichHeading: 'Notenausgleich',
  wiederholenHeading: 'Wiederholen und Schulwechsel',
  nextHeading: 'Was Eltern jetzt tun können',
  nextSteps: [
    '**Das Halbjahreszeugnis als Frühwarnung lesen.** Ein Gefährdungsvermerk ist noch keine Entscheidung, sondern ein Anlass für ein Gespräch mit der Schule. Fragen, die beim Sortieren helfen: [Schlechtes Zeugnis: Was tun?](/ratgeber/schlechtes-zeugnis-was-tun)',
    '**Erst reden, dann rechnen.** Wie das Gespräch über ein schwaches Zeugnis gelingt, ohne dass es zum Verhör wird: [Das Zeugnisgespräch](/ratgeber/zeugnis-gespraech-fuehren).',
    '**Den Schnitt nachrechnen.** Mit dem [Notendurchschnitt-Rechner](/tools/notendurchschnitt-rechner) sehen Sie in einer Minute, wo die Noten stehen.',
  ],
  /** Link to the Land's Halbjahreszeugnis page, the date of the first warning. */
  halbjahrLink: (title: string) => `Wann es das Halbjahreszeugnis gibt: ${title}`,
  cta: {
    title: 'Verbesserung belohnen statt nur gute Noten',
    text: 'Wenn es fürs Jahreszeugnis knapp wird, zählt jeder Schritt nach oben. Rechnen Sie aus, was eine Regel ergäbe, die Verbesserungen belohnt.',
  },
  otherLaender: 'Versetzung in den anderen Ländern',
  faqTitle: 'Häufige Fragen',
  sourcesTitle: 'Quellen',
  sourcesNote:
    'Stand dieser Seite: 22. Dezember 2026. Beschrieben sind die Regeln für das Gymnasium in der jeweils genannten Fassung. Im Einzelfall entscheidet die Klassen- oder Versetzungskonferenz; diese Seite ersetzt keine Rechtsberatung.',
} as const
