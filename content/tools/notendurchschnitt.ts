// Copy for /de/tools/notendurchschnitt-rechner (German only, like the Ratgeber).
// Sources checked 2026-12-21: GrSO § 6 and km.bayern.de (Übertritt), GSO § 28 (Bayern,
// Schulaufgaben : kleine Leistungsnachweise), SchulG NRW § 48 Abs. 2, KMK
// Oberstufenvereinbarung i. d. F. vom 06.06.2024 (Ziff. 9.2, 9.4.1, Anlage 4).

import type { ToolPageCopy } from './types'
import { GRADE_MARKS, markLabel, markValue, formatGrade } from '@/lib/tools/notendurchschnitt'

export const NOTENDURCHSCHNITT_PATH = '/tools/notendurchschnitt-rechner'
export const NOTENDURCHSCHNITT_LOCALE = 'de'

const KMK_URL =
  'https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1972/1972_07_07-VB-gymnasiale-Oberstufe-Abiturpruefung.pdf'

// Oberstufe points per mark (KMK Ziff. 9.2): 1+ = 15 … 5− = 1, 6 = 0.
const POINTS_OF_MARK = (i: number) => (i === GRADE_MARKS.length - 1 ? 0 : 15 - i)

const tendencyRows = GRADE_MARKS.map((mark, i) => [
  markLabel(mark),
  String(POINTS_OF_MARK(i)),
  formatGrade(markValue(mark, 1 / 3)),
  formatGrade(markValue(mark, 0.25)),
  formatGrade(markValue(mark, 0.3)),
])

const page = {
  metaTitle: 'Notendurchschnitt berechnen – Notenrechner mit Gewichtung',
  metaDescription:
    'Notenrechner: Noten mit Plus und Minus eingeben, schriftlich und mündlich gewichten, Notendurchschnitt sofort sehen. Auch Zeugnisschnitt und Übertritt Bayern.',
  shortName: 'Notendurchschnitt-Rechner',
  shortDescription:
    'Zeugnisschnitt und Fachnote berechnen, mit Plus/Minus, Gewichtung und Übertritts-Check für Bayern.',
  h1: 'Notendurchschnitt berechnen',
  subtitle:
    'Den Schnitt eines Zeugnisses oder die Note in einem Fach aus schriftlichen und mündlichen Noten berechnen – mit Plus und Minus. Ohne Anmeldung; Ihre Eingaben bleiben in Ihrem Browser.',
  backLink: 'Kostenlose Eltern-Tools',
  faqTitle: 'Häufige Fragen',
  sourcesTitle: 'Quellen',

  sections: [
    {
      id: 'so-rechnen',
      heading: 'So berechnen Sie den Notendurchschnitt',
      paragraphs: [
        'Zählen Sie alle Noten zusammen und teilen Sie die Summe durch die Zahl der Noten. Beispiel: Deutsch 2, Mathematik 3, Englisch 1, Sport 2 ergibt 8 geteilt durch 4 – ein Durchschnitt von **2,0**.',
        'Sollen manche Fächer stärker zählen, nehmen Sie deren Note mit dem Gewicht mal und teilen durch die Summe der Gewichte. Zählen Deutsch und Mathematik doppelt, wird aus dem Beispiel (2·2 + 3·2 + 1 + 2) ÷ 6 = **2,16**. Welche Fächer wie stark zählen, hängt davon ab, wofür Sie den Durchschnitt brauchen; der Rechner zählt alle Fächer einfach, solange Sie nichts ändern.',
        'Der Rechner zeigt den Durchschnitt auf zwei Nachkommastellen **abgeschnitten**, nicht gerundet: aus 2,666… wird 2,66. So sind die Grenzwerte der bayerischen Grundschulordnung (2,33 und 2,66) formuliert, die sich aus drei ganzen Noten ergeben.[^1] Den genauen Wert zeigt der Rechner zusätzlich an.',
      ],
    },
    {
      id: 'schriftlich-muendlich',
      heading: 'Schriftlich und mündlich: wie die Fachnote entsteht',
      paragraphs: [
        'Die Note in einem Fach setzt sich meist aus schriftlichen Leistungen (Klassenarbeiten, in Bayern Schulaufgaben) und weiteren Leistungen zusammen: Mitarbeit, Abfragen, Referate, kurze Tests. Wie stark die beiden Teile zählen, regelt jedes Land selbst, oft nur als Rahmen.',
        '**Bayern, Gymnasium (Jahrgangsstufen 5 bis 11):** Die Gesamtnote der Schulaufgaben und die der kleinen Leistungsnachweise stehen in Fächern mit zwei Schulaufgaben grundsätzlich im Verhältnis 1 : 1, in Fächern mit mehr als zwei Schulaufgaben grundsätzlich im Verhältnis 2 : 1.[^3]',
        '**Nordrhein-Westfalen:** Das Schulgesetz nennt kein festes Verhältnis. Die Beurteilungsbereiche »Schriftliche Arbeiten« und »Sonstige Leistungen im Unterricht« werden »angemessen berücksichtigt«.[^4]',
        '**Oberstufe, alle Länder:** Werden im Halbjahr zwei Klausuren geschrieben, gehen sie in der Regel zu 50 Prozent in die Halbjahresnote ein, bei einer Klausur mindestens zu einem Drittel; der Rest ergibt sich aus den sonstigen Leistungen.[^5]',
        'Im Rechner stellen Sie das Verhältnis unter **Fachnote** ein. Beispiel: Schulaufgaben 2 und 3 (Schnitt 2,5), kleine Leistungsnachweise 1 und 2 (Schnitt 1,5), Verhältnis 2 : 1 ergibt 2,5 · ⅔ + 1,5 · ⅓ = **2,16**. Die Zeugnisnote legt am Ende die Lehrkraft fest; Wörter wie »grundsätzlich« und »angemessen« lassen ihr Spielraum. Der errechnete Wert zeigt, wo Sie ungefähr stehen.',
      ],
    },
    {
      id: 'plus-minus',
      heading: 'Plus und Minus: Was zählt eine 2+ oder 3−?',
      paragraphs: [
        'Für die Klassen 1 bis 10 gibt es keine bundesweite Regel, wie viel ein Plus oder Minus wert ist. Eine feste Umrechnung gibt es in der Oberstufe: Note 1 entspricht 15, 14 oder 13 Punkten »je nach Notentendenz«, Note 2 entspricht 12, 11 oder 10 Punkten und so weiter bis Note 6 mit 0 Punkten.[^5]',
        'Die Abiturnote wird aus den Gesamtpunkten E berechnet: N = 5⅔ − E ÷ 180. Wer in allen Kursen und Prüfungen im Schnitt P Punkte hat, kommt auf E = 60 · P; daraus folgt **Note = (17 − P) ÷ 3**.[^5] Eine Tendenz ist dann genau ein Drittel Note: 2+ = 1,67, 2 = 2,00, 2− = 2,33. Mit diesen Werten rechnet der Rechner, solange Sie nichts ändern. Rechnet die Lehrkraft mit 0,25 oder 0,3, stellen Sie das unter »Plus/Minus zählt« um, oder fragen Sie, wie sie rechnet.',
      ],
      table: {
        caption: 'Noten mit Tendenz als Dezimalzahl, je nach Schrittweite',
        head: ['Note', 'Punkte (Oberstufe)', '± ⅓', '± 0,25', '± 0,3'],
        rows: tendencyRows,
      },
    },
    {
      id: 'uebertritt-bayern',
      heading: 'Übertritt in Bayern: welcher Schnitt fürs Gymnasium?',
      paragraphs: [
        'In Bayern erhalten alle Viertklässler am ersten Unterrichtstag im Mai ein Übertrittszeugnis. Es enthält die Jahresfortgangsnoten in Deutsch, Mathematik sowie Heimat- und Sachunterricht und die Gesamtdurchschnittsnote aus diesen drei Fächern.[^1]',
        'Für das Gymnasium liegt die Eignung vor, wenn diese Gesamtdurchschnittsnote mindestens **2,33** beträgt, für die Realschule mindestens **2,66**.[^1] Für Kinder mit nichtdeutscher Muttersprache, die nicht schon ab der ersten Klasse eine deutsche Grundschule besucht haben, kann die Eignung unter bestimmten Bedingungen bis zu einem Schnitt von 3,33 festgestellt werden.[^1] Andere Wege, wenn der Schnitt nicht reicht, erklärt das Kultusministerium.[^2]',
      ],
    },
    {
      id: 'einordnen',
      heading: 'Was ein Durchschnitt aussagt – und was nicht',
      paragraphs: [
        'Ein Durchschnitt fasst ein Zeugnis in einer Zahl zusammen und verdeckt dabei, was dahinter steht: ob ein Fach abgerutscht ist, ob es Fortschritte gab, wie es beim Arbeitsverhalten aussieht. Wie Sie ein Zeugnis lesen, ohne sich an einer Zahl festzuhalten, beschreibt der Ratgeber [Halbjahreszeugnis 2027: Termine und Bedeutung](/ratgeber/halbjahreszeugnis-bedeutung). Ist der Schnitt schlechter als erwartet, helfen die Fragen im Ratgeber [Schlechtes Zeugnis: Was tun?](/ratgeber/schlechtes-zeugnis-was-tun).',
        'In der Oberstufe rechnet der [Abi-Schnitt-Rechner](/tools/abi-schnitt-rechner) Punkte in die Abiturnote um; Punkte aus einer Klassenarbeit macht der [Prozent-in-Note-Rechner](/tools/prozent-in-note-rechner) zur Note. Wenn Sie gute Noten oder Verbesserungen anerkennen möchten, rechnet der [Zeugnisgeld-Rechner](/tools/zeugnisgeld-rechner) eine Belohnung nach einer Regel aus, die Sie vorher festlegen.',
      ],
    },
  ],

  faqs: [
    {
      question: 'Wie berechne ich meinen Notendurchschnitt?',
      answer:
        'Alle Noten addieren und durch die Anzahl der Noten teilen. Zählen Fächer doppelt, wird ihre Note mit 2 multipliziert und durch die Summe der Gewichte geteilt.',
    },
    {
      question: 'Wie werden schriftliche und mündliche Noten gewichtet?',
      answer:
        'Das regelt jedes Land. Am bayerischen Gymnasium stehen Schulaufgaben und kleine Leistungsnachweise grundsätzlich im Verhältnis 1 : 1 (zwei Schulaufgaben) oder 2 : 1 (mehr als zwei). In Nordrhein-Westfalen werden beide Bereiche »angemessen« berücksichtigt, ohne festes Verhältnis. In der Oberstufe zählen zwei Klausuren im Halbjahr in der Regel zu 50 Prozent. Fragen Sie im Zweifel die Lehrkraft.',
    },
    {
      question: 'Wie viel ist eine 2+ oder eine 3− als Zahl?',
      answer:
        'Eine einheitliche Regel gibt es nur in der Oberstufe: Dort entspricht 2+ 12 Punkten, 2 11 und 2− 10 Punkten. Umgerechnet ist das ein Drittel Note, also 2+ = 1,67 und 2− = 2,33. Manche Lehrkräfte rechnen in den unteren Klassen mit 0,25 oder einem anderen Wert; der Rechner bietet ⅓, 0,25 und 0,3 an.',
    },
    {
      question: 'Wird der Notendurchschnitt gerundet?',
      answer:
        'Das hängt von der Regelung ab, für die Sie ihn brauchen. Die bayerische Grundschulordnung nennt die Grenzwerte 2,33 und 2,66 – das entspricht einem nach der zweiten Stelle abgeschnittenen Durchschnitt aus drei ganzen Noten. Die Abiturnote wird nach einer Tabelle auf eine Nachkommastelle bestimmt. Der Rechner zeigt den abgeschnittenen und den genauen Wert.',
    },
    {
      question: 'Ist der errechnete Schnitt meine Zeugnisnote?',
      answer:
        'Nicht unbedingt. Die Zeugnisnote legt die Lehrkraft fest; die Regeln der Länder geben dafür Verhältnisse »grundsätzlich« oder »angemessen« vor und lassen Spielraum. Der Rechner zeigt, wo Sie nach den eingetragenen Noten ungefähr stehen.',
    },
    {
      question: 'Welchen Notendurchschnitt braucht man fürs Gymnasium in Bayern?',
      answer:
        'Eine Gesamtdurchschnittsnote von mindestens 2,33 aus Deutsch, Mathematik sowie Heimat- und Sachunterricht im Übertrittszeugnis der 4. Klasse; für die Realschule mindestens 2,66.',
    },
    {
      question: 'Werden meine Noten gespeichert?',
      answer:
        'Nein. Der Rechner läuft in Ihrem Browser; die Noten werden nicht gesendet und sind nach dem Schließen der Seite weg. Wer Noten über das Schuljahr sammeln will, kann sie in der Bonifatus-App speichern, auch ohne Konto.',
    },
  ],

  sources: [
    {
      text: 'Schulordnung für die Grundschulen in Bayern (Grundschulordnung – GrSO) vom 11. September 2008, § 6 Abs. 3 bis 6.',
      url: 'https://www.gesetze-bayern.de/Content/Pdf/BayVSO?all=True',
    },
    {
      text: 'Bayerisches Staatsministerium für Unterricht und Kultus: Übertritt und Schulartwechsel.',
      url: 'https://www.km.bayern.de/lernen/ubertritt-und-bildungswege/uebertritt',
    },
    {
      text: 'Schulordnung für die Gymnasien in Bayern (Gymnasialschulordnung – GSO), § 28 Abs. 1: Bildung der Jahresfortgangsnote in den Jahrgangsstufen 5 bis 11.',
      url: 'https://www.gesetze-bayern.de/Content/Document/BayGSO-28',
    },
    {
      text: 'Schulgesetz für das Land Nordrhein-Westfalen (SchulG), § 48 Abs. 2: Grundsätze der Leistungsbewertung.',
      url: 'https://bass.schule.nrw/6043.htm',
    },
    {
      text: 'Kultusministerkonferenz: Vereinbarung zur Gestaltung der gymnasialen Oberstufe und der Abiturprüfung, Beschluss vom 07.07.1972 i. d. F. vom 06.06.2024, Ziff. 9.2, 9.4.1 und Anlage 4.',
      url: KMK_URL,
    },
  ],

  cta: {
    title: 'Noten in der App sammeln statt jedes Mal neu rechnen',
    text: 'In der Bonifatus-App tragen Sie Noten ein oder scannen das Zeugnis – auch ohne Konto; die Noten bleiben dann auf Ihrem Gerät. Die App rechnet den Durchschnitt und zeigt den Verlauf über die Halbjahre. Ein Konto brauchen Sie erst, um die Noten zu sichern oder Eltern und Kind zu verbinden.',
    button: 'Oder kostenlos im Browser registrieren →',
  },
} satisfies ToolPageCopy

export const notendurchschnittCopy = {
  ...page,

  form: {
    tabs: { all: 'Zeugnisschnitt', subject: 'Fachnote', bavaria: 'Übertritt Bayern' },
    tendencyLabel: 'Plus/Minus zählt',
    tendencyOptions: {
      third: '⅓ Note (2+ = 1,67)',
      quarter: '0,25 (2+ = 1,75)',
      point3: '0,3 (2+ = 1,7)',
    },
    subjectHeader: 'Fach',
    gradeHeader: 'Note',
    weightHeader: 'Zählt',
    weightOptions: [
      { value: 1, label: 'einfach' },
      { value: 2, label: 'doppelt' },
    ],
    subjectPlaceholder: 'Fach',
    addSubject: '+ Fach hinzufügen',
    removeSubject: (name: string) => `${name || 'Fach'} entfernen`,
    noGrade: '–',
    resultLabel: 'Notendurchschnitt',
    resultEmpty: 'Tragen Sie mindestens eine Note ein.',
    resultDetail: (counted: number, exact: string) =>
      `aus ${counted} ${counted === 1 ? 'Note' : 'Noten'} · genau ${exact}`,

    writtenTitle: 'Schriftlich',
    writtenHint: 'Klassenarbeiten, Schulaufgaben, Klausuren',
    oralTitle: 'Mündlich und sonstige',
    oralHint: 'Mitarbeit, Abfragen, Referate, Tests',
    addGrade: '+ Note',
    removeGrade: (n: number) => `Note ${n} entfernen`,
    gradeN: (n: number) => `Note ${n}`,
    shareLabel: 'Verhältnis schriftlich : mündlich',
    shareOptions: {
      '1:1': '1 : 1 (je 50 %)',
      '2:1': '2 : 1 (67 % schriftlich)',
      '60:40': '60 : 40',
      '40:60': '40 : 60',
      '1:2': '1 : 2 (33 % schriftlich)',
    },
    subjectResultLabel: 'Fachnote',
    subjectAverages: (written: string, oral: string) =>
      `Schnitt schriftlich ${written} · mündlich ${oral}`,
    subjectOnly: {
      written: 'nur aus schriftlichen Noten',
      oral: 'nur aus mündlichen Noten',
    },
    subjectEmpty: 'Tragen Sie mindestens eine schriftliche oder mündliche Note ein.',

    bavariaIntro:
      'Jahresfortgangsnoten in Deutsch, Mathematik sowie Heimat- und Sachunterricht eintragen:',
    bavariaResult: {
      gymnasium: 'Gesamtdurchschnitt bis 2,33: Eignung für Gymnasium und Realschule.',
      realschule: 'Gesamtdurchschnitt bis 2,66: Eignung für die Realschule.',
      none: 'Gesamtdurchschnitt über 2,66: keine Eignung über die Durchschnittsnote. Weitere Wege, etwa den Probeunterricht, beschreibt das Kultusministerium.',
    },
    bavariaEmpty: 'Tragen Sie alle drei Noten ein.',
  },

  season:
    'Halbjahreszeugnis 2027: [Termine aller 16 Bundesländer](/ratgeber/halbjahreszeugnis-bedeutung) – in den meisten Ländern am Freitag, 29. Januar.',

  storeLabel: 'Kostenlos für iPhone und Android:',
}
