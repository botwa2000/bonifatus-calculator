// Copy for /de/tools/abi-schnitt-rechner (German only). Sources read 2026-12-21:
// KMK Oberstufenvereinbarung i. d. F. vom 06.06.2024 (kmk.org PDF); Bayern: KM microsite
// "Qualifikationssystem" (Stand 26.11.2026); Baden-Württemberg: Leitfaden Abitur 2028
// (16.12.2025); NRW: APO-GOSt in der Fassung ab 01.08.2025, § 29. Niedersachsen and the
// other Länder are not listed: their current texts were not read (Niedersachsen is
// mid-reform), so the page points them to the KMK frame instead.

import type { ToolPageCopy } from './types'
import { POINTS_KEY, noteTable } from '@/lib/tools/abitur'
import { formatGrade } from '@/lib/tools/notendurchschnitt'

export const ABITUR_PATH = '/tools/abi-schnitt-rechner'
export const ABITUR_LOCALE = 'de'

const pointsRows = POINTS_KEY.map(({ points, mark }) => [
  String(points),
  mark,
  formatGrade(points === 0 ? 6 : (17 - points) / 3),
])

const noteRows = noteTable().map(({ note, from, to }) => [
  formatGrade(note, 1),
  from === to ? String(from) : `${to} – ${from}`,
])

const page = {
  metaTitle: 'Abi-Schnitt berechnen – Abiturrechner mit Punktetabelle',
  metaDescription:
    'Abiturnote berechnen: Kurspunkte und Prüfungen eingeben, Abi-Schnitt nach der KMK-Tabelle sehen. Mit 15-Punkte-Tabelle und den Regeln für Bayern, BW und NRW.',
  shortName: 'Abi-Schnitt-Rechner',
  shortDescription:
    'Abiturnote aus Block I und Prüfungen berechnen, Punkte in Noten umrechnen, Zielschnitt planen.',
  h1: 'Abi-Schnitt berechnen',
  subtitle:
    'Kurspunkte und Prüfungsergebnisse eingeben und die Abiturnote nach der Tabelle der Kultusministerkonferenz sehen – oder ausrechnen, was die Prüfungen für Ihren Wunschschnitt bringen müssen. Ohne Anmeldung; nichts verlässt Ihren Browser.',
  backLink: 'Kostenlose Eltern-Tools',
  faqTitle: 'Häufige Fragen',
  sourcesTitle: 'Quellen',

  sections: [
    {
      id: 'so-rechnen',
      heading: 'So wird der Abi-Schnitt berechnet',
      paragraphs: [
        'Die Abiturnote ergibt sich aus der Gesamtqualifikation: höchstens **600 Punkte** aus den Kursen der Qualifikationsphase (Block I) und höchstens **300 Punkte** aus der Abiturprüfung (Block II). Kurse und Prüfung stehen damit im Verhältnis 2 : 1. Nötig sind mindestens 300 Punkte, davon mindestens 200 in Block I und 100 in Block II; dazu kommen Bedingungen für einzelne Kurse und Prüfungen.[^1]',
        '**Block I:** Die Summe der eingebrachten Kurspunkte P wird durch die Zahl der Halbjahresergebnisse S geteilt und mit 40 multipliziert: E I = P ÷ S · 40. Doppelt gewichtete Kurse zählen bei P und bei S doppelt. Das Ergebnis wird auf eine ganze Zahl gerundet, ab ,5 aufgerundet.[^1]',
        '**Block II:** Bei vier Prüfungsfächern zählt jedes Prüfungsergebnis fünffach, bei fünf Prüfungsfächern vierfach. Kommt in einem schriftlichen Fach eine mündliche Prüfung hinzu, zählt die schriftliche doppelt: (2 · schriftlich + mündlich) ÷ 3.[^1]',
        '**Abiturnote:** N = 5⅔ − E ÷ 180, mit einer Nachkommastelle nach der Tabelle unten. Ab 823 Punkten gibt es die 1,0, mit 300 Punkten eine 4,0.[^1]',
        'Beispiel Bayern: 40 Halbjahresleistungen mit zusammen 440 Punkten ergeben 440 ÷ 40 · 40 = 440 Punkte in Block I. Fünf Prüfungen mit 10, 11, 9, 12 und 10 Punkten ergeben 52 · 4 = 208 Punkte in Block II. Zusammen sind das 648 Punkte – die Abiturnote **2,0**.',
      ],
    },
    {
      id: 'laender',
      heading: 'Was in den Ländern unterschiedlich ist',
      paragraphs: [
        'Formel und Notentabelle gelten in allen Ländern. Unterschiedlich sind vor allem die Zahl der Prüfungsfächer (vier oder fünf), wie viele Kurse in Block I eingebracht werden und welche doppelt zählen.[^1] Die Kultusministerkonferenz hat 2024 einheitlichere Regeln beschlossen, zum Beispiel 36 Halbjahresergebnisse in Block I; die Länder müssen sie spätestens für Schülerinnen und Schüler umsetzen, die ab 2027 in die Einführungsphase eintreten.[^1] Bis dahin gilt die Verordnung Ihres Landes.',
      ],
      table: {
        caption: 'Block I und Block II in drei Ländern und nach dem KMK-Rahmen',
        head: ['Land', 'Block I', 'Doppelt gewichtet', 'Prüfungsfächer'],
        rows: [
          [
            'Bayern',
            '40 Halbjahresleistungen aus 12/1 bis 13/2[^2]',
            'keine (S = 40)[^2]',
            '5, je vierfach[^2]',
          ],
          [
            'Baden-Württemberg',
            'genau 40 Kurse[^3]',
            'zwei Leistungsfächer nach Wahl, also 8 Kurse (S = 48)[^3]',
            '5 (3 schriftlich, 2 mündlich), je vierfach[^3]',
          ],
          [
            'Nordrhein-Westfalen',
            '27 bis 32 Grundkurse und 8 Leistungskurse[^4]',
            'die 8 Leistungskurse (S = 43 bis 48)[^4]',
            '4, je fünffach; mit besonderer Lernleistung vierfach plus diese vierfach[^4]',
          ],
          [
            'KMK-Rahmen (ab Einführungsphase 2027)',
            '36 Halbjahresergebnisse[^1]',
            'zwei Prüfungsfächer auf erhöhtem Niveau; bei drei solchen Fächern auch einfach möglich[^1]',
            '4 (je fünffach) oder 5 (je vierfach)[^1]',
          ],
        ],
      },
      after: [
        'Für die übrigen Länder rechnet der Rechner nach dem KMK-Rahmen: Sie wählen vier oder fünf Prüfungsfächer und geben P und S so ein, wie sie auf der Übersicht Ihrer Schule stehen. Welche Kurse Sie einbringen müssen und dürfen, sagt Ihnen die Oberstufenkoordination.',
      ],
    },
    {
      id: 'punkte-in-noten',
      heading: 'Punkte in Noten umrechnen: das 15-Punkte-System',
      paragraphs: [
        'In der Oberstufe entspricht die Note 1 je nach Tendenz 15, 14 oder 13 Punkten, die Note 2 12, 11 oder 10 Punkten und so weiter bis zur Note 6 mit 0 Punkten.[^1] Einen Punkteschnitt rechnen Sie mit **Note = (17 − Punkte) ÷ 3** um; das ist die Formel der Abiturnote für einen Schnitt von P Punkten in allen Kursen und Prüfungen (E = 60 · P). 11 Punkte im Schnitt entsprechen einer 2,0, 5 Punkte einer 4,0.',
        'Höchstens 20 Prozent der eingebrachten Halbjahresergebnisse dürfen unter 5 Punkten liegen, und keines darf mit 0 Punkten bewertet sein.[^1]',
      ],
      table: {
        caption: 'Notenpunkte, Note mit Tendenz und Dezimalnote',
        head: ['Punkte', 'Note', 'Dezimal'],
        rows: pointsRows,
      },
    },
    {
      id: 'tabelle',
      heading: 'Tabelle: Gesamtpunkte und Abiturnote',
      paragraphs: [
        'Die Kultusministerkonferenz legt fest, welche Gesamtpunktzahl welche Abiturnote ergibt. Die Tabelle gilt in allen Ländern.[^1]',
      ],
      table: {
        caption: 'Abiturdurchschnittsnote nach Gesamtpunkten (300 bis 900)',
        head: ['Abiturnote', 'Gesamtpunkte'],
        rows: noteRows,
      },
    },
  ],

  faqs: [
    {
      question: 'Wie berechne ich meinen Abi-Schnitt?',
      answer:
        'Block I = Kurspunkte ÷ Zahl der Halbjahresergebnisse · 40 (höchstens 600), Block II = Prüfungsergebnisse vierfach (fünf Fächer) oder fünffach (vier Fächer), höchstens 300. Die Summe ergibt nach der KMK-Tabelle die Abiturnote, zum Beispiel 643 bis 660 Punkte die 2,0.',
    },
    {
      question: 'Wie viele Punkte brauche ich für eine 1,0?',
      answer:
        'Mindestens 823 von 900 Punkten. Mit 822 Punkten steht eine 1,1 im Zeugnis, mit 805 Punkten ebenfalls noch.',
    },
    {
      question: 'Ab wann ist das Abitur bestanden?',
      answer:
        'Mit mindestens 300 Gesamtpunkten, davon mindestens 200 in Block I und 100 in Block II. Außerdem dürfen höchstens 20 Prozent der eingebrachten Halbjahresergebnisse unter 5 Punkten liegen, keines bei 0, und in der Prüfung müssen mehrere Fächer mindestens 5 Punkte erreichen. Die Länder regeln die Einzelheiten.',
    },
    {
      question: 'Zählen Leistungskurse doppelt?',
      answer:
        'Nach dem KMK-Rahmen zählen die Kurse von zwei Prüfungsfächern auf erhöhtem Niveau doppelt. In Nordrhein-Westfalen sind das die 8 Leistungskurse, in Baden-Württemberg wählen Sie zwei der drei Leistungsfächer. In Bayern zählen alle 40 Halbjahresleistungen einfach.',
    },
    {
      question: 'Wie rechne ich Punkte in eine Note um?',
      answer:
        'Mit Note = (17 − Punkte) ÷ 3. 15 Punkte sind eine 0,67 und gelten als 1+, 11 Punkte eine 2,0, 8 Punkte eine 3,0, 5 Punkte eine 4,0. Für die Abiturnote gilt die 1,0 als beste Note.',
    },
    {
      question: 'Wird beim Abi-Schnitt gerundet?',
      answer:
        'Block I wird auf ganze Punkte gerundet, ebenso jedes Prüfungsergebnis nach der Vervielfachung, jeweils ab ,5 aufgerundet. Die Abiturnote selbst wird nicht aufgerundet: 822 Punkte ergeben nach der Formel genau 1,1, und 805 Punkte (1,19…) ebenfalls 1,1.',
    },
    {
      question: 'Ist das Ergebnis verbindlich?',
      answer:
        'Nein. Verbindlich ist die Berechnung Ihrer Schule. Der Rechner kann nicht prüfen, ob Ihre eingebrachten Kurse alle Bedingungen erfüllen; er rechnet mit den Zahlen, die Sie eingeben.',
    },
  ],

  sources: [
    {
      text: 'Kultusministerkonferenz: Vereinbarung zur Gestaltung der gymnasialen Oberstufe und der Abiturprüfung, Beschluss vom 07.07.1972 i. d. F. vom 06.06.2024, Ziff. 8.1.1, 9.2, 9.5, 13.4 und Anlagen 2 bis 4.',
      url: 'https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1972/1972_07_07-VB-gymnasiale-Oberstufe-Abiturpruefung.pdf',
    },
    {
      text: 'Bayerisches Staatsministerium für Unterricht und Kultus, Gymnasiale Oberstufe: Qualifikationssystem (Stand 26.11.2026).',
      url: 'https://www.gymnasiale-oberstufe.bayern.de/qualifikationssystem',
    },
    {
      text: 'Ministerium für Kultus, Jugend und Sport Baden-Württemberg: Leitfaden für die gymnasiale Oberstufe, Abitur 2028 (16.12.2025), Ziff. 1.4.1 und 1.5.',
      url: 'https://km.baden-wuerttemberg.de/fileadmin/redaktion/m-km/intern/PDF/Publikationen/Gymnasium/2025-12-16-Leitfaden-ABI-2028.pdf',
    },
    {
      text: 'Nordrhein-Westfalen: Verordnung über den Bildungsgang und die Abiturprüfung in der gymnasialen Oberstufe (APO-GOSt), Fassung ab 01.08.2025, § 29.',
      url: 'https://recht.nrw.de/lrgv/rechtsverordnung/01082025-verordnung-ueber-den-bildungsgang-und-die-abiturpruefung-der/',
    },
  ],

  cta: {
    title: 'Kurspunkte sammeln, Schnitt im Blick behalten',
    text: 'In der Bonifatus-App tragen Sie Ihre Noten im 15-Punkte-System ein und sehen nach jedem Halbjahr, wo Sie stehen. Das geht ohne Konto; die Daten bleiben dann auf Ihrem Gerät. Ein Konto brauchen Sie erst, um sie zu sichern.',
    button: 'Oder kostenlos im Browser registrieren →',
  },
} satisfies ToolPageCopy

export const abiturCopy = {
  ...page,
  storeLabel: 'Kostenlos für iPhone und Android:',

  form: {
    tabs: { note: 'Abiturnote berechnen', convert: 'Punkte umrechnen' },
    landLabel: 'Bundesland',
    otherLand: 'Anderes Land (KMK-Rahmen)',
    examCountLabel: 'Prüfungsfächer',
    examCountOptions: { 4: '4 (je fünffach)', 5: '5 (je vierfach)' } as Record<4 | 5, string>,
    landExams: (n: 4 | 5) =>
      `${n} Prüfungsfächer, jedes ${n === 4 ? 'fünffach' : 'vierfach'} gewertet.`,
    otherHint:
      'S = Zahl der eingebrachten Halbjahresergebnisse; doppelt gewichtete zählen doppelt. Die Werte stehen auf der Übersicht Ihrer Schule.',
    blockITitle: 'Block I: Kurse',
    blockIModes: { ps: 'Punkte und Kurse', direct: 'Block-I-Punkte' },
    pointSumLabel: 'Summe der Punkte P',
    resultsLabel: 'Halbjahresergebnisse S',
    directLabel: 'Punkte in Block I (max. 600)',
    blockIValue: (points: number, avg: string) => `= ${points} Punkte (Schnitt ${avg} je Kurs)`,
    blockIInvalid: 'P darf höchstens 15 · S sein.',
    blockIITitle: 'Block II: Abiturprüfung',
    examLabel: (n: number) => `${n}. Prüfungsfach`,
    examPoints: 'Punkte',
    extraOral: 'mündl. Zusatzprüfung',
    noValue: '–',
    blockIIValue: (points: number) => `= ${points} Punkte`,
    resultLabel: 'Abiturnote',
    resultDetail: (total: number, a: number, b: number) =>
      `${total} Punkte (Block I ${a} + Block II ${b})`,
    resultEmpty: 'Tragen Sie Block I und mindestens eine Prüfung ein.',
    missing: {
      blockI: 'Block I liegt unter 200 Punkten: so ist keine Zulassung zur Prüfung möglich.',
      blockII: 'Block II liegt (noch) unter 100 Punkten.',
      total: 'Zusammen unter 300 Punkten.',
    },
    partialExams: (entered: number, count: number) =>
      `Erst ${entered} von ${count} Prüfungen eingetragen.`,
    targetTitle: 'Was müssen die Prüfungen bringen?',
    targetLabel: 'Wunsch-Abiturnote',
    targetResult: (total: number, blockII: number, perExam: string) =>
      `Dafür brauchen Sie mindestens ${total} Gesamtpunkte, also ${blockII} Punkte in Block II – im Schnitt etwa ${perExam} Punkte pro Prüfung.`,
    targetImpossible: 'Mit diesen Block-I-Punkten ist diese Note nicht mehr erreichbar.',
    targetNeedsBlockI: 'Tragen Sie zuerst Block I ein (mindestens 200 Punkte).',

    convertAverageLabel: 'Punkteschnitt (0 bis 15)',
    convertAverageResult: (note: string) => `entspricht der Note ${note}`,
    convertTotalLabel: 'Gesamtpunkte (300 bis 900)',
    convertTotalResult: (note: string) => `Abiturnote ${note}`,
    convertTotalTooLow: 'Unter 300 Punkten ist das Abitur nicht bestanden.',
    convertHint: 'Dezimalzahlen mit Komma oder Punkt, z. B. 11,4',
  },
}
