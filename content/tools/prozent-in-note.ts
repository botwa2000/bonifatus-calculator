// Copy for /de/tools/prozent-in-note-rechner (German only). Sources read 2026-12-21: KMK
// Oberstufenvereinbarung i. d. F. vom 06.06.2024, Ziff. 8.4.2 + Anlage 1 (Abitur key);
// IHK München "IHK Notenschlüssel" (Stand 14.09.2020); SchulG NRW § 70 Abs. 4 Nr. 2.
// The school key is an example and is labelled as one everywhere it appears.

import type { ToolPageCopy } from './types'
import {
  ABITUR_KEY,
  EXAMPLE_CUSTOM_KEY,
  GRADE_NAMES,
  IHK_KEY,
  abiturMark,
} from '@/lib/tools/prozent-note'

export const PROZENT_NOTE_PATH = '/tools/prozent-in-note-rechner'
export const PROZENT_NOTE_LOCALE = 'de'

const pct = (n: number) => `${String(n).replace('.', ',')} %`

const abiturRows = ABITUR_KEY.map(({ points, min }) => [
  String(points),
  abiturMark(points),
  points === 0 ? 'unter 20 %' : `ab ${pct(min)}`,
])

const ihkRows = IHK_KEY.map(({ grade, min }, i) => [
  `${grade} (${GRADE_NAMES[grade]})`,
  i === 0 ? `${min} – 100` : `${min} – ${IHK_KEY[i - 1].min - 1}`,
])

const exampleRows = [
  ...EXAMPLE_CUSTOM_KEY.map((min, i) => [`${i + 1} (${GRADE_NAMES[i + 1]})`, `ab ${pct(min)}`]),
  [`6 (${GRADE_NAMES[6]})`, `unter ${pct(EXAMPLE_CUSTOM_KEY[4])}`],
]

const page = {
  metaTitle: 'Prozent in Note umrechnen – Notenschlüssel-Rechner',
  metaDescription:
    'Prozent oder Punkte einer Arbeit in eine Note umrechnen: mit eigenem Notenschlüssel, dem Abitur-Raster der KMK (0–15 Punkte) und dem IHK-Notenschlüssel.',
  shortName: 'Prozent-in-Note-Rechner',
  shortDescription:
    'Punkte oder Prozent einer Arbeit in eine Note umrechnen, mit eigenem Schlüssel, Abitur- und IHK-Schlüssel.',
  h1: 'Prozent in Note umrechnen',
  subtitle:
    'Erreichte Punkte oder Prozent eingeben, Notenschlüssel wählen, Note sehen. Für Klassenarbeiten tragen Sie den Schlüssel Ihrer Schule ein; für Abitur und IHK-Prüfung sind die amtlichen Schlüssel hinterlegt. Ohne Anmeldung.',
  backLink: 'Kostenlose Eltern-Tools',
  faqTitle: 'Häufige Fragen',
  sourcesTitle: 'Quellen',

  sections: [
    {
      id: 'so-rechnen',
      heading: 'So rechnen Sie Prozent in eine Note um',
      paragraphs: [
        'Zuerst der Anteil: erreichte Punkte geteilt durch mögliche Punkte, mal 100. Wer in einer Arbeit 34 von 40 Punkten hat, hat **85 Prozent**.',
        'Welche Note das ist, sagt der Notenschlüssel. Für Klassenarbeiten legt ihn in der Regel die Schule fest; in Nordrhein-Westfalen etwa entscheidet die Fachkonferenz jedes Fachs über die Grundsätze der Leistungsbewertung.[^3] Fest vorgegeben sind dagegen das Bewertungsraster für die schriftlichen Abiturprüfungen[^1] und der Notenschlüssel der IHK-Prüfungen in der Ausbildung.[^2] Beide sind im Rechner hinterlegt.',
      ],
    },
    {
      id: 'abitur',
      heading: 'Abitur: das Bewertungsraster der Kultusministerkonferenz',
      paragraphs: [
        'Schriftliche Abiturprüfungen in Fächern mit Bildungsstandards für die Allgemeine Hochschulreife werden nach dieser Tabelle bewertet. Spätestens in der Qualifikationsphase werden Schülerinnen und Schüler an diesen Maßstab herangeführt.[^1]',
      ],
      table: {
        caption: 'Mindestanteil der Gesamtleistung je Notenpunkt (KMK, Anlage 1)',
        head: ['Notenpunkte', 'Note', 'Anteil'],
        rows: abiturRows,
      },
      after: [
        '5 Punkte, also eine glatte 4, gibt es ab 45 Prozent; 11 Punkte, eine glatte 2, ab 75 Prozent. Wie Punkte in die Abiturnote eingehen, zeigt der [Abi-Schnitt-Rechner](/tools/abi-schnitt-rechner).',
      ],
    },
    {
      id: 'ihk',
      heading: 'IHK-Notenschlüssel für Prüfungen in der Ausbildung',
      paragraphs: [
        'In Zwischen- und Abschlussprüfungen der Industrie- und Handelskammern werden bis zu 100 Punkte vergeben; die Notenstufen beginnen bei 92, 81, 67, 50 und 30 Punkten.[^2] Bei 100 möglichen Punkten entsprechen Punkte und Prozent einander.',
      ],
      table: {
        caption: 'IHK-Notenschlüssel (Punkte von 100)',
        head: ['Note', 'Punkte'],
        rows: ihkRows,
      },
      after: [
        'Der Schlüssel ist in ganzen Punkten angegeben. Der Rechner ordnet Werte mit Nachkommastellen der Stufe des ganzen Punktwerts zu (91,6 → gut); wie Ihre IHK Teilpunkte behandelt, erfahren Sie dort.',
      ],
    },
    {
      id: 'schule',
      heading: 'Notenschlüssel in der Schule: Beispielwerte',
      paragraphs: [
        'Für Klassenarbeiten tragen Sie im Rechner unter »Eigener Schlüssel« die Grenzen ein, die Ihre Lehrkraft verwendet. Vorausgefüllt sind Beispielwerte, **kein amtlicher Schlüssel**: Sie teilen die Spanne von 50 bis 100 Prozent in vier gleiche Stufen, die Grenze zur 6 ist frei gewählt.',
      ],
      table: {
        caption: 'Beispielwerte des eigenen Schlüssels (kein amtlicher Schlüssel)',
        head: ['Note', 'Anteil'],
        rows: exampleRows,
      },
      after: [
        'Andere Schlüssel sind üblich und erlaubt. Zum Vergleich: Das Abitur-Raster vergibt eine 4 (5 Punkte) schon ab 45 Prozent, der IHK-Schlüssel ab 50 Punkten. Aus mehreren Noten berechnet der [Notendurchschnitt-Rechner](/tools/notendurchschnitt-rechner) den Schnitt.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Wie rechne ich Prozent in eine Note um?',
      answer:
        'Erreichte Punkte durch mögliche Punkte teilen und mal 100 nehmen, dann im Notenschlüssel nachsehen, ab welchem Anteil welche Note gilt. Den Schlüssel für Klassenarbeiten legt die Schule fest; für das Abitur und IHK-Prüfungen gibt es feste Schlüssel.',
    },
    {
      question: 'Ab wie viel Prozent hat man eine 4?',
      answer:
        'Das hängt vom Schlüssel ab. Im Abitur-Raster gibt es 4 Punkte (4−) ab 40 Prozent, 5 Punkte (4) ab 45 Prozent und 6 Punkte (4+) ab 50 Prozent. Im IHK-Schlüssel beginnt die 4 bei 50 Punkten. In der Schule gilt der Schlüssel Ihrer Lehrkraft.',
    },
    {
      question: 'Wie viel Prozent braucht man für eine 1?',
      answer:
        'Im Abitur-Raster gibt es 13 Punkte (1−) ab 85 Prozent, 14 Punkte ab 90 und 15 Punkte (1+) ab 95 Prozent. Im IHK-Schlüssel beginnt die 1 bei 92 Punkten. Für Klassenarbeiten entscheidet der Schlüssel der Schule.',
    },
    {
      question: 'Welche Note sind 50 Prozent?',
      answer:
        'Im Abitur-Raster 6 Punkte, also eine 4+. Im IHK-Schlüssel eine 4 (ausreichend). In den Beispielwerten des eigenen Schlüssels ebenfalls eine 4; in der Schule kommt es auf deren Schlüssel an.',
    },
    {
      question: 'Gibt es einen einheitlichen Notenschlüssel?',
      answer:
        'Für Klassenarbeiten nicht; ihn legt in der Regel die Schule fest. Einheitlich geregelt sind das Bewertungsraster für schriftliche Abiturprüfungen in Fächern mit Bildungsstandards und der IHK-Notenschlüssel für Prüfungen in der Ausbildung.',
    },
    {
      question: 'Wie rechne ich Punkte in Prozent um?',
      answer:
        'Erreichte Punkte ÷ mögliche Punkte · 100. Beispiel: 27 von 36 Punkten sind 27 ÷ 36 · 100 = 75 Prozent. Der Rechner macht das, wenn Sie »Punkte« wählen.',
    },
  ],

  sources: [
    {
      text: 'Kultusministerkonferenz: Vereinbarung zur Gestaltung der gymnasialen Oberstufe und der Abiturprüfung, Beschluss vom 07.07.1972 i. d. F. vom 06.06.2024, Ziff. 8.4.2 und Anlage 1.',
      url: 'https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1972/1972_07_07-VB-gymnasiale-Oberstufe-Abiturpruefung.pdf',
    },
    {
      text: 'IHK für München und Oberbayern: IHK Notenschlüssel (dezimal), Stand 14.09.2020.',
      url: 'https://www.ihk-muenchen.de/ihk/documents/Berufliche-Bildung/Pr%C3%BCfermanagement/05.1-Notenschl%C3%BCssel_15.09.20.pdf',
    },
    {
      text: 'Schulgesetz für das Land Nordrhein-Westfalen (SchulG), § 70 Abs. 4 Nr. 2: Fachkonferenz.',
      url: 'https://bass.schule.nrw/6043.htm',
    },
  ],

  cta: {
    title: 'Jede Note festhalten, den Schnitt automatisch sehen',
    text: 'In der Bonifatus-App tragen Sie die Noten Ihrer Arbeiten ein, auch im Prozent- oder Punktesystem, und sehen den Durchschnitt über das Schuljahr. Das geht ohne Konto; die Noten bleiben dann auf Ihrem Gerät. Ein Konto brauchen Sie erst, um sie zu sichern oder die Familie zu verbinden.',
    button: 'Oder kostenlos im Browser registrieren →',
  },
} satisfies ToolPageCopy

export const prozentNoteCopy = {
  ...page,
  storeLabel: 'Kostenlos für iPhone und Android:',

  form: {
    inputModeLabel: 'Eingabe',
    inputModes: { percent: 'Prozent', points: 'Punkte' },
    percentLabel: 'Prozent',
    achievedLabel: 'Erreichte Punkte',
    maxLabel: 'Mögliche Punkte',
    percentValue: (p: string) => `= ${p} %`,
    keyLabel: 'Notenschlüssel',
    keys: {
      custom: 'Eigener Schlüssel (Schule)',
      abitur: 'Abitur (KMK-Raster, 0–15 Punkte)',
      ihk: 'IHK-Prüfung',
    },
    customTitle: 'Mindestens … Prozent für die Note',
    customHint:
      'Vorausgefüllt mit Beispielwerten, kein amtlicher Schlüssel. Tragen Sie die Grenzen Ihrer Lehrkraft ein.',
    customGradeLabel: (g: number) => `Note ${g} ab`,
    customInvalid:
      'Die Grenzen müssen von Note 1 bis Note 5 kleiner werden und zwischen 0 und 100 liegen.',
    customReset: 'Beispielwerte wiederherstellen',
    resultLabel: 'Note',
    resultGrade: (g: number, name: string) => `${g} (${name})`,
    resultPoints: (points: number, mark: string) => `${points} Punkte (${mark})`,
    resultEmpty: 'Geben Sie Prozent oder Punkte ein.',
    resultInvalid:
      'Bitte einen Wert zwischen 0 und 100 Prozent eingeben (erreicht höchstens so viel wie möglich).',
    exampleNote: 'Beispielschlüssel – Ihre Schule kann andere Grenzen haben.',
    hint: 'Dezimalzahlen mit Komma oder Punkt, z. B. 62,5',
  },
}
