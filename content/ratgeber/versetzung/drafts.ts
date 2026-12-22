import type { VersetzungDraft } from './types'

// Versetzung per Land, Gymnasium (Sekundarstufe I). Every rule comes from the Land's own
// law or ordinance (./sources.ts), read in the official portals on 2026-12-22. Where a Land
// has no rule for something (no Nachprüfung, no Versetzung in a grade), the page says so
// only when the ordinance was read in full; nothing here is estimated or carried over
// from another Land.

export const VERSETZUNG_DRAFTS: VersetzungDraft[] = [
  {
    slug: 'baden-wuerttemberg',
    name: 'Baden-Württemberg',
    title: 'Versetzung Baden-Württemberg: Gymnasium & Schnitt 4,0',
    description:
      'Versetzung Baden-Württemberg, Gymnasium: Schnitt aller Fächer und der Kernfächer je 4,0, keine Sechs im Kernfach, eine Fünf erlaubt. Aufnahme auf Probe möglich.',
    facts: {
      regel: 'Schnitt 4,0 in allen Fächern und in den Kernfächern; höchstens ein Fach unter 4',
      chance: 'Aufnahme auf Probe mit anschließender Prüfung',
    },
    intro: [
      'Baden-Württemberg rechnet bei der Versetzung am Gymnasium mit Durchschnitten: Es zählen nicht nur die einzelnen Noten, sondern auch der Schnitt aller maßgebenden Fächer und der Schnitt der Kernfächer.[^bw_versv1]',
      'Grundlage ist die Versetzungsordnung Gymnasien. Beide Durchschnitte können Sie mit dem [Notendurchschnitt-Rechner](/tools/notendurchschnitt-rechner) schnell nachrechnen.',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Versetzt ist, wer im Jahreszeugnis alle vier Bedingungen erfüllt:[^bw_versv1]',
      },
      {
        type: 'ol',
        items: [
          'Durchschnitt **aller maßgebenden Fächer** 4,0 oder besser,',
          'Durchschnitt **der Kernfächer** 4,0 oder besser,',
          '**kein Kernfach** mit »ungenügend«,',
          '**höchstens ein** maßgebendes Fach schlechter als »ausreichend«.',
        ],
      },
      {
        type: 'p',
        text: 'Kernfächer sind Deutsch, die Pflichtfremdsprachen und Mathematik, ab Klasse 8 auch das Profilfach.[^bw_versv2] Maßgebend sind fast alle Fächer, auch Sport, Musik und Bildende Kunst. Scheitert die Versetzung an diesen dreien, zählt allerdings nur das beste von ihnen.[^bw_versv2]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'p',
          text: 'Liegen **zwei** Fächer unter »ausreichend«, wird trotzdem versetzt, wenn es für beide einen sinnvollen Ausgleich gibt:[^bw_versv1]',
        },
        {
          type: 'ul',
          items: [
            'eine **Fünf in einem Kernfach** durch mindestens »gut« in einem anderen Kernfach,',
            'eine **Fünf in einem anderen Fach** durch mindestens »gut« in einem oder »befriedigend« in zwei anderen maßgebenden Fächern,',
            'eine **Sechs in einem Nicht-Kernfach** durch »sehr gut« in einem oder »gut« in zwei anderen maßgebenden Fächern.',
          ],
        },
        {
          type: 'p',
          text: 'Ausnahmsweise kann die Klassenkonferenz mit **Zweidrittelmehrheit** versetzen, wenn die Leistungen nur vorübergehend abgesunken sind, aber nicht in zwei Schuljahren hintereinander.[^bw_versv1]',
        },
      ],
    },
    knapp: {
      heading: 'Aufnahme auf Probe',
      blocks: [
        {
          type: 'p',
          text: 'Statt einer Nachprüfung in den Ferien kennt das Gymnasium in Baden-Württemberg die **Aufnahme auf Probe**: Ein nicht versetztes Kind lernt etwa vier Wochen in der nächsten Klasse mit, auf Grundlage einer Zielvereinbarung. Danach legt es in den Fächern unter »ausreichend« eine schriftliche und mündliche Prüfung ab. Erfüllt es mit den neuen Noten die Versetzungsbedingungen, ist es rückwirkend versetzt.[^bw_versv1]',
        },
        {
          type: 'p',
          text: 'Darüber entscheidet die Klassenkonferenz im Einvernehmen mit der Schulleitung.[^bw_versv1] Nach einem Schulwechsel oder mehr als acht Wochen Krankheit im zweiten Halbjahr kann die Versetzungsentscheidung außerdem bis zum Ende des nächsten Halbjahres ausgesetzt werden.[^bw_versv3]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer am Ende von Klasse 5 oder 6 nicht versetzt wird, bekommt in der Regel die Empfehlung, an die Realschule oder Hauptschule zu wechseln – es sei denn, die Konferenz traut dem Kind das Gymnasium weiter zu.[^bw_versv1]',
      },
      {
        type: 'p',
        text: 'Das Gymnasium verlassen muss, wer aus einer wiederholten Klasse nicht versetzt wird, nach einer Wiederholung auch die folgende Klasse nicht schafft oder nach zwei Wiederholungen erneut scheitert.[^bw_versv6]',
      },
      {
        type: 'callout',
        text: '**Vorsicht bei der freiwilligen Wiederholung:** Sie ist grundsätzlich nur zu Beginn eines Schulhalbjahres möglich und zählt wie eine Wiederholung wegen Nichtversetzung, also auch bei den Regeln zum Verlassen des Gymnasiums.[^bw_versv7]',
      },
    ],
    naechsteSchritte:
      'Rechnen Sie nach der Halbjahresinformation beide Durchschnitte aus. Liegt einer knapp an der 4,0, sehen Sie schnell, welches Fach den Unterschied macht.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Baden-Württemberg am Gymnasium haben?',
        answer:
          'Eine, wenn der Schnitt aller Fächer und der Schnitt der Kernfächer bei 4,0 oder besser liegen und kein Kernfach »ungenügend« ist. Zwei schwache Noten gehen nur, wenn beide ausgeglichen sind.',
      },
      {
        question: 'Welcher Durchschnitt muss für die Versetzung stimmen?',
        answer:
          'Zwei: der Durchschnitt aller maßgebenden Fächer und der Durchschnitt der Kernfächer (Deutsch, Pflichtfremdsprachen, Mathematik, ab Klasse 8 das Profilfach), jeweils 4,0 oder besser.',
      },
      {
        question: 'Gibt es in Baden-Württemberg eine Nachprüfung?',
        answer:
          'Am Gymnasium gibt es stattdessen die Aufnahme auf Probe: rund vier Wochen in der nächsten Klasse, danach eine Prüfung in den Fächern unter »ausreichend«.',
      },
    ],
  },
  {
    slug: 'bayern',
    name: 'Bayern',
    title: 'Versetzung Bayern: Vorrücken, Probe & Nachprüfung',
    description:
      'Versetzung (Vorrücken) Bayern, Gymnasium: Eine Sechs oder zwei Fünfen verhindern das Vorrücken. Notenausgleich nur in Klasse 10 und 11, Nachprüfung in Klasse 6 bis 9.',
    facts: {
      regel: 'nicht bei einer 6 oder zwei 5 in Vorrückungsfächern',
      chance: 'Nachprüfung (Jgst. 6–9) oder Vorrücken auf Probe bis 15. Dezember',
    },
    intro: [
      'In Bayern heißt die Versetzung **Vorrücken**: Wer die Jahrgangsstufe schafft, »darf vorrücken«. Maßgeblich sind die Vorrückungsfächer im Jahreszeugnis, also alle Pflicht- und Wahlpflichtfächer außer Sport; Musik zählt am Gymnasium ab Jahrgangsstufe 7.[^by_gso16]',
      'Diese Seite folgt der Gymnasialschulordnung (GSO) in der ab 1. August 2026 geltenden Fassung. Real- und Mittelschulen haben eigene Schulordnungen.',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Vom Vorrücken ausgeschlossen ist, wer im Jahreszeugnis **eine Sechs oder zwei Fünfen** in Vorrückungsfächern hat.[^by_gso30] Eine einzelne Fünf ist also kein Hindernis.',
      },
      {
        type: 'p',
        text: 'Kernfächer sind Deutsch, die beiden Fremdsprachen, Mathematik und Physik sowie ein Fach der Ausbildungsrichtung, etwa Chemie am naturwissenschaftlich-technologischen oder Wirtschaft und Recht am wirtschaftswissenschaftlichen Gymnasium.[^by_gso16] Sie spielen beim Vorrücken auf Probe, bei der Nachprüfung und beim Notenausgleich eine Rolle.',
      },
    ],
    ausgleich: {
      heading: 'Notenausgleich nur in Jahrgangsstufe 10 und 11',
      blocks: [
        {
          type: 'p',
          text: 'Einen Notenausgleich gibt es am bayerischen Gymnasium **nur in den Jahrgangsstufen 10 und 11**.[^by_gso32] In den Klassen 5 bis 9 hilft er nicht; dort bleiben Nachprüfung und Vorrücken auf Probe.',
        },
        {
          type: 'ul',
          items: [
            'Ausgeglichen werden die eine Sechs oder die zwei Fünfen; eine weitere Fünf oder Sechs darf nicht dazukommen.[^by_gso32]',
            'Ausgleich bringt eine Eins in einem oder eine Zwei in zwei anderen Vorrückungsfächern, wobei ein Kernfach nur durch Kernfächer ausgeglichen wird, oder mindestens »befriedigend« in mindestens drei Kernfächern.[^by_gso32]',
            'Wer schon per Notenausgleich in diese Jahrgangsstufe gekommen ist, bekommt ihn nicht noch einmal.[^by_gso32]',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Vorrücken auf Probe und Nachprüfung',
      blocks: [
        {
          type: 'p',
          text: 'Ist das Vorrücken gefährdet, steht ein Hinweis im Zwischenzeugnis.[^by_gso40] Reicht es im Sommer nicht, gibt es zwei Wege.',
        },
        {
          type: 'p',
          text: '**Vorrücken auf Probe:** In den Jahrgangsstufen 5 bis 9 kann die Lehrerkonferenz ein Kind, das das Ziel zum ersten Mal nicht erreicht, mit Einverständnis der Eltern auf Probe vorrücken lassen, wenn das Gesamtbild erwarten lässt, dass es das Ziel im nächsten Jahr erreicht. Die Probezeit dauert bis zum **15. Dezember**.[^by_gso31]',
        },
        {
          type: 'p',
          text: '**Nachprüfung (Jahrgangsstufen 6 bis 9):** möglich bei höchstens drei Vorrückungsfächern unter »ausreichend«, in den Kernfächern höchstens eine Sechs oder zwei Fünfen. Ausgeschlossen sind Kinder mit einer Sechs in Deutsch und Wiederholer.[^by_gso33]',
        },
        {
          type: 'ul',
          items: [
            'Die Eltern beantragen sie **spätestens eine Woche nach dem Jahreszeugnis** und nennen die Fächer.[^by_gso33]',
            'Geprüft wird in den **letzten Tagen der Sommerferien**, in Schulaufgabenfächern schriftlich; Stoff ist die zuletzt besuchte Jahrgangsstufe.[^by_gso33]',
            'Ist die Prüfungsnote besser, zählt sie, und das Kind bekommt ein neues Jahreszeugnis.[^by_gso33]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Freiwillig wiederholen kann ein Kind aus den Jahrgangsstufen 6 bis 11; zurücktreten geht spätestens zwei Wochen nach Ende des Halbjahres. Wer das tut, gilt nicht als Wiederholer.[^by_gso36]',
      },
      {
        type: 'p',
        text: 'Grenzen zieht das Erziehungs- und Unterrichtsgesetz: Dieselbe Jahrgangsstufe ein zweites Mal oder nach einer Wiederholung auch die nächste zu wiederholen, ist nicht zulässig. Am Gymnasium endet diese Möglichkeit auch, wer in den Jahrgangsstufen 5 bis 7 zum zweiten Mal nicht vorrücken durfte. Die Lehrerkonferenz kann davon befreien, wenn das Scheitern nicht auf mangelnde Eignung zurückgeht.[^by_eug53]',
      },
    ],
    naechsteSchritte:
      'Das bayerische Zwischenzeugnis gibt es erst nach den Frühjahrsferien. Steht dort ein Hinweis auf Gefährdung, bleibt bis zum Jahreszeugnis noch das ganze zweite Halbjahr.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Bayern am Gymnasium haben?',
        answer:
          'Eine. Zwei Fünfen oder eine Sechs in Vorrückungsfächern schließen das Vorrücken aus. Auswege sind die Nachprüfung, das Vorrücken auf Probe und in den Jahrgangsstufen 10 und 11 der Notenausgleich.',
      },
      {
        question: 'Bis wann muss man in Bayern die Nachprüfung beantragen?',
        answer:
          'Spätestens eine Woche nach Ausgabe des Jahreszeugnisses, mit Angabe der Fächer. Geprüft wird in den letzten Tagen der Sommerferien.',
      },
      {
        question: 'Was heißt Vorrücken auf Probe?',
        answer:
          'Das Kind besucht die nächste Jahrgangsstufe vorläufig. Die Probezeit läuft bis zum 15. Dezember; danach entscheidet die Schule, ob es bleiben darf.',
      },
    ],
  },
  {
    slug: 'berlin',
    name: 'Berlin',
    title: 'Versetzung Berlin: Gymnasium, Ausgleich & Nachprüfung',
    description:
      'Versetzung Berlin: In der Sekundarstufe I wird nur am Gymnasium versetzt. Eine Fünf ist erlaubt, zwei brauchen Ausgleich; Nachprüfung einmal in Klasse 7 bis 9.',
    facts: {
      regel: 'eine 5 erlaubt; zwei 5 oder eine 6 nur mit Ausgleich',
      chance: 'Nachprüfung einmal in Jgst. 7–9, ein Fach',
    },
    intro: [
      'In Berlin gibt es Versetzungsentscheidungen in der Sekundarstufe I nur noch am Gymnasium. An Integrierten Sekundarschulen und Gemeinschaftsschulen rücken die Kinder grundsätzlich auf; wiederholt wird dort nur in besonders begründeten Ausnahmefällen.[^be_schulg59]',
      'Diese Seite beschreibt deshalb die Regeln am Gymnasium: welche Noten reichen, wie der Notenausgleich funktioniert und was nach einer Nichtversetzung möglich ist.',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Versetzt wird, wessen Leistungsstand erwarten lässt, dass das Kind in der nächsten Jahrgangsstufe erfolgreich mitarbeitet.[^be_schulg59] Die Sekundarstufe I-Verordnung macht das an den Noten fest:[^be_sek31]',
      },
      {
        type: 'ul',
        items: [
          '**Alle Fächer mindestens »ausreichend«**: versetzt.',
          '**Eine Fünf**, sonst mindestens »ausreichend«: ebenfalls versetzt, ohne Ausgleich.',
          '**Zwei Fünfen oder eine Sechs**: versetzt nur mit Ausgleich.',
          'Noch mehr schwache Noten: nicht versetzt.',
        ],
      },
      {
        type: 'p',
        text: 'Die Klassenkonferenz entscheidet frühestens zwei Wochen vor dem letzten Schultag und betrachtet das ganze Schuljahr. Eine Versetzung auf Probe gibt es in Berlin nicht.[^be_sek31]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            'Zwei Fünfen gleichen **zwei andere Fächer mit mindestens »befriedigend«** aus.[^be_sek31]',
            'Eine Sechs braucht **zwei andere Fächer mit mindestens »gut«**.[^be_sek31]',
            'Ist eine der Fünfen in einem **Kernfach** (Deutsch, Mathematik, erste oder zweite Fremdsprache), muss mindestens eines der Ausgleichsfächer ebenfalls ein Kernfach sein.[^be_sek31]',
          ],
        },
        {
          type: 'callout',
          text: '**Kein Ausgleich** ist möglich bei Fünfen in mehr als einem Kernfach oder bei einer Sechs in einem Kernfach. Am altsprachlichen Gymnasium ist auch die dritte Fremdsprache Kernfach.[^be_sek31]',
        },
      ],
    },
    knapp: {
      heading: 'Gefährdete Versetzung und Nachprüfung',
      blocks: [
        {
          type: 'p',
          text: 'Zeigt sich, vor allem im Halbjahreszeugnis, dass die Versetzung gefährdet ist, legt die Schule individuelle Fördermaßnahmen schriftlich fest.[^be_sek31]',
        },
        {
          type: 'p',
          text: 'Wer am Gymnasium nicht versetzt wird, kann **höchstens einmal in den Jahrgangsstufen 7 bis 9 eine Nachprüfung** ablegen: in einem Fach und nur, wenn die Verbesserung um eine Notenstufe für die Versetzung genügt. Sport ist ausgenommen.[^be_sek24]',
        },
        {
          type: 'ul',
          items: [
            'Die Eltern werden direkt nach der Versetzungskonferenz schriftlich informiert. Ob ihr Kind antritt, müssen sie **bis zum vorletzten Unterrichtstag vor den Sommerferien** erklären; diese Frist ist eine Ausschlussfrist.[^be_sek24]',
            'Geprüft wird vor Beginn des Unterrichts im neuen Schuljahr oder unmittelbar danach; Stoff ist das letzte Halbjahr.[^be_sek24]',
            'Bestanden ist die Nachprüfung, wenn sich das Kind in allen Prüfungsteilen um mindestens eine Notenstufe verbessert. Wiederholen lässt sie sich nicht.[^be_sek24]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt die Jahrgangsstufe.[^be_schulg59] Wer am Gymnasium am Ende von Klasse 7 oder 8 nicht versetzt wird, kann auf Wunsch stattdessen in Jahrgangsstufe 8 oder 9 einer Integrierten Sekundarschule oder Gemeinschaftsschule wechseln.[^be_schulg56]',
      },
      {
        type: 'p',
        text: 'Auf Antrag der Eltern kann ein Kind außerdem **einmal freiwillig wiederholen** oder spätestens nach dem Halbjahreszeugnis zurücktreten.[^be_schulg59]',
      },
    ],
    naechsteSchritte:
      'Das Berliner Halbjahreszeugnis zeigt, ob die Versetzung wackelt. Bis zum Sommer bleibt Zeit, mit der Schule über die schriftlich festgelegten Fördermaßnahmen zu sprechen.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Berlin am Gymnasium haben?',
        answer:
          'Eine ohne Ausgleich. Zwei Fünfen gehen nur, wenn zwei andere Fächer mindestens »befriedigend« sind; ist eine davon in einem Kernfach, muss ein Kernfach ausgleichen. Fünfen in zwei Kernfächern lassen sich nicht ausgleichen.',
      },
      {
        question: 'Gibt es in Berlin eine Nachprüfung?',
        answer:
          'Ja, am Gymnasium in den Jahrgangsstufen 7 bis 9, höchstens einmal und in einem Fach. Die Eltern müssen bis zum vorletzten Unterrichtstag vor den Sommerferien erklären, dass ihr Kind antritt.',
      },
      {
        question: 'Kann man an der ISS in Berlin sitzenbleiben?',
        answer:
          'In der Regel nicht: An Integrierten Sekundarschulen und Gemeinschaftsschulen rücken die Kinder grundsätzlich auf. Eine Wiederholung gibt es dort nur in besonders begründeten Ausnahmefällen.',
      },
    ],
  },
  {
    slug: 'brandenburg',
    name: 'Brandenburg',
    title: 'Versetzung Brandenburg: Gymnasium nach neuer Sek I-V',
    description:
      'Versetzung Brandenburg: Am Gymnasium sind bis zu zwei Fünfen erlaubt, Deutsch, Mathe und eine Fremdsprache aber mindestens 4. Nachprüfung nach Klasse 7 bis 9.',
    facts: {
      regel: 'höchstens zwei 5, keine 6; Deutsch, Mathe und eine Fremdsprache mind. 4',
      chance: 'Nachprüfung nach Jgst. 7–9 in einem Fach',
    },
    intro: [
      'Brandenburg hat eine neue Sekundarstufe I-Verordnung vom 6. August 2026. Für die Abschlussjahrgänge 9 und 10 gilt in den Schuljahren 2026/27 und 2027/28 aber noch die Verordnung vom 2. August 2007.[^bb_seki]',
      'Die Regeln unten stammen aus der neuen Verordnung; am Gymnasium betreffen sie in diesem Schuljahr vor allem die Klassen 7 und 8.',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Am Gymnasium ist versetzt, wer in allen Fächern mindestens »ausreichend« hat oder bei sonst mindestens ausreichenden Leistungen **höchstens zwei Fünfen**. Deutsch, Mathematik und eine Fremdsprache müssen dabei mindestens »ausreichend« sein.[^bb_seki]',
      },
      {
        type: 'p',
        text: 'Einen Notenausgleich braucht es für die beiden Fünfen nicht. Eine Sechs lässt diese Regel dagegen nicht zu.[^bb_seki]',
      },
      {
        type: 'p',
        text: 'In begründeten Fällen kann die Klassenkonferenz in den Jahrgangsstufen 7 und 8 auch versetzen, wenn diese Voraussetzungen fehlen, sofern eine erfolgreiche Mitarbeit zu erwarten ist. Die Konferenz tagt frühestens zwei Wochen vor dem letzten Schultag.[^bb_seki]',
      },
    ],
    ausgleich: {
      heading: 'Fächergruppen statt Notenausgleich',
      blocks: [
        {
          type: 'p',
          text: 'Brandenburg teilt die Fächer am Gymnasium in zwei Gruppen. Zur **Fächergruppe I** gehören Deutsch, Mathematik, die erste und zweite Fremdsprache und ein naturwissenschaftliches Fach, zur **Fächergruppe II** die übrigen.[^bb_seki]',
        },
        {
          type: 'p',
          text: 'Wichtig wird das beim Übergang in Jahrgangsstufe 10: Nach der neuen Verordnung müssen dafür alle Fächer der Gruppe I mindestens »ausreichend« sein; in Gruppe II sind höchstens zwei Fünfen erlaubt, keine Sechs. Mit dieser Versetzung erwirbt das Kind den Ersten Schulabschluss.[^bb_seki]',
        },
      ],
    },
    knapp: {
      heading: 'Nachprüfung und Rücktritt',
      blocks: [
        {
          type: 'p',
          text: 'Nach den Jahrgangsstufen 7 bis 9 können die Eltern eine **Nachprüfung in einem Fach** beantragen. Die Schulleitung lässt sie zu, wenn die Verbesserung um eine Notenstufe genügt. Wer besteht, ist nachträglich versetzt oder muss das Gymnasium nicht verlassen.[^bb_seki]',
        },
        {
          type: 'p',
          text: 'Zurücktreten in die vorherige Jahrgangsstufe geht auf Antrag, spätestens **eine Woche nach dem Halbjahreszeugnis**.[^bb_seki]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt. **Zweimal nicht versetzt**, in derselben oder in zwei aufeinanderfolgenden Jahrgangsstufen, heißt am Gymnasium: Das Kind muss die Schule verlassen; das Schulamt kann Ausnahmen zulassen.[^bb_seki]',
      },
      {
        type: 'p',
        text: 'Besonders ist das Ende von Klasse 7: Wer dort nicht versetzt wird, kann auf Antrag der Eltern wiederholen oder verlässt das Gymnasium. Wer wechselt, wiederholt Klasse 7 an einer Gesamt- oder Oberschule oder geht auf Antrag direkt in deren Jahrgangsstufe 8.[^bb_seki]',
      },
    ],
    naechsteSchritte:
      'Für den Rücktritt bleibt in Brandenburg eine Woche nach dem Halbjahreszeugnis. Wenn Sie ihn erwägen, sprechen Sie gleich nach der Zeugnisausgabe mit der Klassenleitung.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Brandenburg am Gymnasium haben?',
        answer:
          'Bis zu zwei, wenn alle anderen Fächer mindestens »ausreichend« sind und Deutsch, Mathematik und eine Fremdsprache nicht darunter fallen. Eine Sechs lässt die Versetzungsregel nicht zu.',
      },
      {
        question: 'Gibt es in Brandenburg eine Nachprüfung?',
        answer:
          'Ja, nach den Jahrgangsstufen 7 bis 9 auf Antrag der Eltern, in einem Fach, wenn die Verbesserung um eine Notenstufe für die Versetzung reicht.',
      },
      {
        question: 'Gilt die neue Sek I-V schon für alle Klassen?',
        answer:
          'Nein. Für die Abschlussjahrgänge 9 und 10 gilt in den Schuljahren 2026/27 und 2027/28 noch die Sekundarstufe I-Verordnung vom 2. August 2007.',
      },
    ],
  },
  {
    slug: 'bremen',
    name: 'Bremen',
    title: 'Versetzung Bremen: Gymnasium und Oberstufe',
    description:
      'Versetzung Bremen: Am Gymnasium wird erst am Ende von Klasse 9 versetzt, in die Oberstufe. Eine Sechs in Deutsch, Mathe oder Englisch verhindert das.',
    facts: {
      regel: 'eine einzige Versetzung: Ende Klasse 9 in die Einführungsphase',
      chance: 'Klasse 9 einmal wiederholen',
    },
    intro: [
      'Das Bremische Schulgesetz kennt in der Sekundarstufe I nur eine Versetzung: am Ende der Sekundarstufe I der Bildungsgänge, die zum Abitur führen, in die Gymnasiale Oberstufe.[^hb_schulg] Am achtjährigen Bremer Gymnasium ist das das Ende von Klasse 9.[^hb_gym]',
      'Bis dahin gibt es keine Versetzungsentscheidung. Lässt die Leistungsentwicklung erkennen, dass ein Kind nicht erfolgreich mitarbeiten kann, ist es zu fördern; die Fördermaßnahmen werden mit den Eltern beraten und dokumentiert.[^hb_gym]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Am Ende von Klasse 9 wird ein Kind der Einführungsphase zugewiesen, wenn zu erwarten ist, dass es dort erfolgreich mitarbeitet. Eine Nichtversetzung setzt eines dieser Notenbilder voraus:[^hb_gym]',
      },
      {
        type: 'ul',
        items: [
          'eine **Sechs in einem Kernfach** (Deutsch, Mathematik, Englisch),',
          'eine Sechs in einem anderen Fach **und** eine Fünf in einem weiteren,',
          'eine Sechs ohne Ausgleich,',
          '**Fünfen in zwei der drei Kernfächer**,',
          'zwei Fünfen, die nicht beide ausgeglichen sind,',
          '**drei oder mehr Fünfen**.',
        ],
      },
      {
        type: 'p',
        text: 'Der Zeugnisvermerk »nicht beurteilbar« zählt bei der Entscheidung wie eine Fünf.[^hb_gym]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            'Eine Fünf in einem **Kernfach** gleicht mindestens »gut« in einem anderen Kernfach oder »befriedigend« in den beiden anderen Kernfächern aus.[^hb_gym]',
            'Eine Fünf in einem **anderen Fach** gleicht mindestens »befriedigend« in einem anderen Fach aus.[^hb_gym]',
            'Eine **Sechs** lässt sich nur außerhalb der Kernfächer ausgleichen, durch mindestens »gut« in einem oder »befriedigend« in zwei Fächern.[^hb_gym]',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Beratung vor den Osterferien',
      blocks: [
        {
          type: 'p',
          text: 'Vor den Osterferien berät die Klassenkonferenz über die Lernentwicklung jedes Kindes der 9. Klasse. Ist die Versetzung wegen mangelhafter oder ungenügender Leistungen gefährdet, begründet die Fachlehrkraft das schriftlich, bezogen auf die Teilbereiche des Bildungsplans; Kind und Eltern werden schriftlich informiert.[^hb_gym]',
        },
        {
          type: 'p',
          text: 'Am Schuljahresende entscheidet die Versetzungskonferenz der unterrichtenden Lehrkräfte; die Elternsprecherinnen und Elternsprecher der Klasse können mit beratender Stimme teilnehmen. Eine Nachprüfung sieht die Verordnung nicht vor.[^hb_gym]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht in die Einführungsphase versetzt wird, kann Klasse 9 wiederholen. Klappt es auch danach nicht, muss das Kind den Bildungsgang verlassen.[^hb_gym]',
      },
      {
        type: 'p',
        text: 'Allgemein gilt nach dem Bremischen Schulgesetz: Wer trotz besonderer Förderangebote zweimal in derselben oder in zwei aufeinanderfolgenden Jahrgangsstufen eines Bildungsganges nicht versetzt werden konnte, verlässt den Bildungsgang.[^hb_schulg]',
      },
    ],
    naechsteSchritte:
      'In Bremen fällt die einzige Versetzungsentscheidung der Sekundarstufe I am Ende von Klasse 9. Die schriftliche Begründung vor Ostern zeigt, in welchen Teilbereichen es hakt.',
    faqs: [
      {
        question: 'Wird man in Bremen am Gymnasium jedes Jahr versetzt?',
        answer:
          'Nein. Die einzige Versetzung der Sekundarstufe I ist am Ende von Klasse 9, in die Einführungsphase der Gymnasialen Oberstufe.',
      },
      {
        question: 'Wie viele Fünfen darf man in Bremen haben?',
        answer:
          'Eine Fünf allein steht in keinem der Notenbilder, die eine Nichtversetzung voraussetzen. Zwei Fünfen gehen, wenn beide ausgeglichen sind und nicht zwei Kernfächer betreffen; bei drei Fünfen kann nicht versetzt werden.',
      },
      {
        question: 'Was passiert bei einer Nichtversetzung in Bremen?',
        answer:
          'Das Kind kann Klasse 9 wiederholen. Wird es danach wieder nicht versetzt, muss es den Bildungsgang verlassen.',
      },
    ],
  },
  {
    slug: 'hamburg',
    name: 'Hamburg',
    title: 'Versetzung Hamburg: Aufrücken statt Sitzenbleiben',
    description:
      'Versetzung Hamburg: Bis Klasse 10 rücken alle auf, Sitzenbleiben gibt es nicht. Stattdessen Lernförderung, Wiederholen nur auf Antrag. Gymnasium: Hürde nach Klasse 6.',
    facts: {
      regel: 'Aufrücken in Klasse 1–10; Hürden: Gymnasium 6 → 7 und Studienstufe',
      chance: 'Lern- und Fördervereinbarung; Wiederholen nur auf Antrag',
    },
    intro: [
      'In Hamburg gibt es bis Klasse 10 keine Versetzung: Die Schülerinnen und Schüler rücken am Ende jedes Schuljahres in die nächste Jahrgangsstufe ihrer Schulform auf.[^hh_schulg] Sitzenbleiben im klassischen Sinn gibt es damit nicht.',
      'Zwei Hürden bleiben am Gymnasium: der Übergang von Klasse 6 nach 7 und die Versetzung aus Klasse 10 in die Studienstufe der Oberstufe.[^hh_apo]',
    ],
    regeln: [
      {
        type: 'p',
        text: '**Klasse 6 → 7:** In Klasse 7 des Gymnasiums geht über, wer in **Deutsch, Mathematik und Englisch** mindestens »ausreichend« hat und im Durchschnitt aller übrigen Fächer ebenfalls, dort mit höchstens zwei schlechteren Noten. Sonst geht es in Klasse 7 der Stadtteilschule weiter.[^hh_apo]',
      },
      {
        type: 'p',
        text: '**Klasse 10 → Studienstufe:** Hier gibt es eine echte Versetzung mit Notenausgleich. Eine Versetzung auf Probe ist unzulässig.[^hh_apo]',
      },
    ],
    ausgleich: {
      heading: 'Notenausgleich für die Studienstufe',
      blocks: [
        {
          type: 'p',
          text: 'Für die Versetzung in die Studienstufe müssen alle Fächer mindestens »ausreichend« sein, oder die schwachen Noten werden ausgeglichen:[^hh_apo]',
        },
        {
          type: 'ul',
          items: [
            'eine **Fünf** durch eine Zwei in einem oder zwei Dreien in zwei anderen Fächern,',
            'eine **Sechs** durch eine Eins in einem oder zwei Zweien in zwei anderen Fächern.',
          ],
        },
        {
          type: 'callout',
          text: '**Kein Ausgleich** gibt es bei Fünfen in zwei der Fächer Deutsch, Mathematik und Englisch, bei einer Sechs in einem davon, bei einer Fünf zusammen mit einer Sechs und bei Fünfen in mehr als zwei Fächern.[^hh_apo]',
        },
      ],
    },
    knapp: {
      heading: 'Lern- und Fördervereinbarung statt Sitzenbleiben',
      blocks: [
        {
          type: 'p',
          text: 'Erreicht ein Kind in einem oder mehreren Fächern die Anforderungen nicht, schließen Schule, Kind und Eltern eine **Lern- und Fördervereinbarung**. Darin stehen die gegenseitigen Pflichten, vor allem zusätzliche Förderung neben dem regulären Unterricht.[^hh_schulg]',
        },
      ],
    },
    wiederholen: [
      { type: 'p', text: 'Wiederholen ist in Hamburg die Ausnahme und geht nur auf Antrag:' },
      {
        type: 'ul',
        items: [
          '**Aus besonderem Grund**, etwa nach längerer Krankheit oder schwerwiegenden Belastungen, mit Genehmigung der Behörde, wenn das Kind dann besser gefördert werden kann. In Klasse 9 und 10 nur, wenn ein höherer Abschluss oder die Versetzung in die Oberstufe zu erwarten ist.[^hh_schulg][^hh_apo]',
          '**Nach einem Jahr Lernförderung:** In den Klassen 7 bis 10 können die Eltern einmalig eine Wiederholung beantragen, wenn ihr Kind trotz durchgängiger einjähriger Förderung die Mindestanforderungen nicht erreicht hat.[^hh_schulg]',
          'Zwei unmittelbar aufeinanderfolgende Jahrgangsstufen können nicht wiederholt werden.[^hh_apo]',
        ],
      },
    ],
    naechsteSchritte:
      'Zeigt das Hamburger Halbjahreszeugnis Lücken, ist die Lern- und Fördervereinbarung der Hebel: Fragen Sie, welche Förderung darin steht und wann sie überprüft wird.',
    faqs: [
      {
        question: 'Kann man in Hamburg sitzenbleiben?',
        answer:
          'Nicht automatisch: Bis Klasse 10 rücken alle auf. Wiederholen geht nur auf Antrag, aus besonderem Grund mit Genehmigung der Behörde oder in den Klassen 7 bis 10 einmalig nach einem Jahr Lernförderung.',
      },
      {
        question: 'Was muss man in Hamburg für Klasse 7 am Gymnasium schaffen?',
        answer:
          'Deutsch, Mathematik und Englisch mindestens »ausreichend«, im Durchschnitt der übrigen Fächer ebenfalls, dort höchstens zwei schlechtere Noten. Sonst geht es an der Stadtteilschule weiter.',
      },
      {
        question: 'Wie funktioniert der Notenausgleich für die Oberstufe?',
        answer:
          'Eine Fünf wird durch eine Zwei oder zwei Dreien ausgeglichen, eine Sechs durch eine Eins oder zwei Zweien. Fünfen in zwei der Fächer Deutsch, Mathematik und Englisch lassen sich nicht ausgleichen.',
      },
    ],
  },
  {
    slug: 'hessen',
    name: 'Hessen',
    title: 'Versetzung Hessen: Ausgleich, Nachprüfung & Fristen',
    description:
      'Versetzung Hessen, Gymnasium: Eine Sechs oder zwei Fünfen in Hauptfächern schließen sie aus. Bei nur einer Fünf besteht Anspruch auf eine Nachprüfung.',
    facts: {
      regel: 'Prognose mit Ausgleichstabelle; eine 6 oder zwei 5 in Hauptfächern: nicht versetzt',
      chance: 'Nachprüfung (nachträgliche Versetzung) ab Jgst. 6',
    },
    intro: [
      'In Hessen ist die Versetzung eine Prognose: Versetzt wird, wer in allen Fächern mindestens »ausreichend« hat oder bei wem trotz schwacher Noten zu erwarten ist, dass er in der nächsten Jahrgangsstufe erfolgreich mitarbeitet.[^he_hschg]',
      'Wie diese Prognose ausfällt, regelt Anlage 1 der Verordnung zur Gestaltung des Schulverhältnisses (VOGSV), die seit 1. August 2026 in neuer Fassung gilt.[^he_anlage]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Die Klassenkonferenz entscheidet unter Vorsitz der Schulleitung über das ganze Schuljahr.[^he_hschg][^he_vogsv17] Am Gymnasium sind Deutsch, die erste Fremdsprache und Mathematik Hauptfächer, ab Jahrgangsstufe 6 auch die zweite Fremdsprache.[^he_anlage]',
      },
      {
        type: 'ul',
        items: [
          '**Eine Sechs oder zwei Fünfen in Hauptfächern** schließen die Versetzung aus.[^he_anlage]',
          'Eine Fünf in einem Hauptfach zusammen mit einer Sechs in einem anderen Fach, oder schwache Noten in mehr als zwei Fächern: in der Regel nicht versetzt.[^he_anlage]',
          'Eine Versetzung auf Probe gibt es nicht.[^he_vogsv17]',
        ],
      },
    ],
    ausgleich: {
      blocks: [
        { type: 'p', text: 'Ausgleichen können nur Pflicht- und Wahlpflichtfächer:[^he_anlage]' },
        {
          type: 'ul',
          items: [
            '**Fünf in einem Hauptfach:** mindestens »gut« in einem oder »befriedigend« in zwei anderen Hauptfächern, oder »befriedigend« in einem Hauptfach, wenn der Gesamtdurchschnitt mindestens 3,0 beträgt.',
            '**Fünf in einem anderen Fach:** mindestens »gut« in einem oder »befriedigend« in zwei Pflicht- oder Wahlpflichtfächern.',
            '**Sechs in einem anderen Fach:** »sehr gut« in einem, »gut« in zwei oder »befriedigend« in drei anderen Fächern.',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Nachprüfung: in Hessen ein Anspruch',
      blocks: [
        {
          type: 'p',
          text: 'Vorher wird gewarnt: Ein Vermerk im Halbjahreszeugnis nennt die Fächer mit Fünf oder Sechs, und spätestens **acht Wochen vor der Zeugnisausgabe** kommt eine schriftliche Benachrichtigung mit Beratungsangebot.[^he_vogsv23] Unterbleibt sie, hat das keine Folgen für die Versetzungsentscheidung. Eine Nichtversetzung wird spätestens drei Tage vor der Zeugnisausgabe per Einschreiben mitgeteilt.[^he_vogsv23]',
        },
        {
          type: 'p',
          text: 'Wer wegen **einer** Fünf nicht versetzt wird, hat Anspruch auf eine Nachprüfung. Bei **zwei** Fünfen kann die Konferenz sie zulassen, wenn mit nur einer Fünf eine Versetzung möglich gewesen wäre; das Fach wählt dann die Konferenz.[^he_vogsv22] Möglich ist das von Jahrgangsstufe 6 bis zum Ende der Sekundarstufe I, höchstens zweimal und nicht in zwei aufeinanderfolgenden Jahrgangsstufen.[^he_vogsv22]',
        },
        {
          type: 'ul',
          items: [
            'Der Antrag muss **spätestens eine Woche nach Ferienbeginn** gestellt sein.[^he_vogsv22]',
            'Geprüft wird in der **letzten Ferienwoche**: schriftlich wie eine Klassenarbeit und mündlich etwa 20 Minuten, in Fächern ohne Klassenarbeiten nur mündlich.[^he_vogsv22]',
            'Bestanden heißt versetzt; die Noten im Zeugnis bleiben unverändert.[^he_vogsv22]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt. An Realschule und Gymnasium gilt: **Zweimal nicht versetzt** in derselben oder in zwei aufeinanderfolgenden Jahrgangsstufen bedeutet, die Schule zu verlassen.[^he_hschg]',
      },
      {
        type: 'p',
        text: 'Freiwillig zurücktreten kann ein Kind auf Antrag der Eltern, über den die Klassenkonferenz entscheidet: insgesamt nur zweimal, davon einmal in der Oberstufe, und nicht aus einer Abschlussklasse.[^he_hschg]',
      },
    ],
    naechsteSchritte:
      'Steht im hessischen Halbjahreszeugnis ein Gefährdungsvermerk, nennt er die Fächer. Das ist die Liste, an der sich die Förderung bis zum Sommer ausrichten kann.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Hessen am Gymnasium haben?',
        answer:
          'Das hängt vom Ausgleich ab. Zwei Fünfen in Hauptfächern (Deutsch, Mathematik, erste und ab Klasse 6 zweite Fremdsprache) schließen die Versetzung aus; andere Fünfen lassen sich mit guten Noten in anderen Fächern ausgleichen.',
      },
      {
        question: 'Hat mein Kind in Hessen Anspruch auf eine Nachprüfung?',
        answer:
          'Ja, wenn es wegen einer einzigen Fünf nicht versetzt wurde, ab Jahrgangsstufe 6, höchstens zweimal und nicht in zwei Jahrgangsstufen nacheinander.',
      },
      {
        question: 'Bis wann muss die Nachprüfung beantragt werden?',
        answer:
          'Spätestens eine Woche nach Beginn der Sommerferien. Die Prüfung findet in der letzten Ferienwoche statt.',
      },
    ],
  },
  {
    slug: 'mecklenburg-vorpommern',
    name: 'Mecklenburg-Vorpommern',
    title: 'Versetzung Mecklenburg-Vorpommern: neue VersVO 2026',
    description:
      'Versetzung Mecklenburg-Vorpommern, Gymnasium: höchstens eine Fünf, ausgeglichen durch eine Drei, nie in Deutsch, Mathe, erster Fremdsprache. Neue Verordnung seit August 2026.',
    facts: {
      regel: 'höchstens eine 5 mit Ausgleich; in Deutsch, Mathe, 1. Fremdsprache kein Ausgleich',
      chance: 'keine Nachprüfung; Warnung bis 30. April',
    },
    intro: [
      'Mecklenburg-Vorpommern hat seit 1. August 2026 eine neue Versetzungsverordnung vom 18. Juni 2026.[^mv_versvo] Am Gymnasium ist sie streng: Eine Fünf geht nur mit Ausgleich, und in Deutsch, Mathematik und der ersten Fremdsprache gibt es gar keinen Ausgleich.[^mv_versvo]',
      'Das erste Jahr am Gymnasium ist Klasse 7, das **Erprobungsjahr**, mit eigenen Regeln.[^mv_versvo]',
    ],
    regeln: [
      {
        type: 'ul',
        items: [
          '**Erprobungsjahr (Klasse 7):** In Klasse 8 versetzt wird nur, wer in **allen Fächern mindestens »ausreichend«** hat.[^mv_versvo]',
          '**Klassen 8 bis 11:** versetzt mit höchstens **einer Fünf**, wenn sie ausgeglichen wird; in Deutsch, Mathematik und der ersten Fremdsprache ist kein Ausgleich möglich.[^mv_versvo]',
        ],
      },
      {
        type: 'p',
        text: 'Die Klassenkonferenz bezieht außergewöhnliche Umstände ein, etwa Schulwechsel, längere Krankheit, ungünstige häusliche Verhältnisse, längeren Unterrichtsausfall oder Lehrkraftwechsel. Wird ein Kind wegen nur einer Fünf nicht versetzt, muss das im Protokoll ausführlich begründet werden.[^mv_versvo]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            'Eine **Sechs** kann nicht ausgeglichen werden.[^mv_versvo]',
            'Eine **Fünf** nur durch mindestens »befriedigend« in einem anderen Fach.[^mv_versvo]',
            'Im selben Fach gibt es in aufeinanderfolgenden Jahrgangsstufen keinen Ausgleich.[^mv_versvo]',
          ],
        },
        {
          type: 'p',
          text: 'Im Erprobungsjahr hat der Ausgleich eine andere Folge: Wer höchstens eine ausgleichbare Fünf hat (nicht in Deutsch, Mathematik oder erster Fremdsprache), wird nicht im Gymnasium versetzt, sondern wechselt an die Regionale Schule oder in einen nichtgymnasialen Bildungsgang einer Gesamtschule. Dort geht es in Klasse 8 weiter, wenn deren Versetzungsbedingungen erfüllt sind, sonst wird Klasse 7 dort wiederholt.[^mv_versvo]',
        },
      ],
    },
    knapp: {
      heading: 'Warnung, Beratungsgespräch, Rücktritt',
      blocks: [
        {
          type: 'ul',
          items: [
            'Gefährdet ist die Versetzung, wenn der Notendurchschnitt in einem Fach zu einem Stichtag **4,5 oder schlechter** ist. Die Eltern werden schriftlich informiert, **bis 30. April**; bei Epochalunterricht im ersten Halbjahr bis 30. November.[^mv_versvo]',
            '**Bis 15. März** führt die Klassenleitung mit jedem Kind und seinen Eltern ein verpflichtendes Beratungsgespräch über Leistungsstand und Lernentwicklung.[^mv_versvo]',
            'Freiwillig zurücktreten geht auf schriftlichen Antrag **bis 15. Mai** (ausnahmsweise bis 15. Dezember) mit Zustimmung der Klassenkonferenz, im Erprobungsjahr aber nicht.[^mv_versvo]',
          ],
        },
        {
          type: 'p',
          text: 'Eine Nachprüfung sieht die Versetzungsverordnung nicht vor.[^mv_versvo]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt in der Regel dieselbe Jahrgangsstufe.[^mv_schulg] **Zweimal nicht versetzt**, in derselben oder in zwei aufeinanderfolgenden Jahrgangsstufen eines Bildungsganges, heißt: Das Kind muss die Schule verlassen, ohne Anspruch auf eine andere Schule desselben Bildungsganges. Die Schulbehörde kann Ausnahmen gestatten.[^mv_schulg]',
      },
    ],
    naechsteSchritte:
      'Das Beratungsgespräch bis 15. März ist in Mecklenburg-Vorpommern Pflicht. Bringen Sie das Halbjahreszeugnis mit und fragen Sie nach den Durchschnitten in den einzelnen Fächern.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Mecklenburg-Vorpommern am Gymnasium haben?',
        answer:
          'Höchstens eine, und nur mit Ausgleich durch mindestens »befriedigend« in einem anderen Fach. In Deutsch, Mathematik und der ersten Fremdsprache lässt sich eine Fünf nicht ausgleichen; im Erprobungsjahr (Klasse 7) müssen alle Fächer mindestens »ausreichend« sein.',
      },
      {
        question: 'Wann kommt in Mecklenburg-Vorpommern die Warnung?',
        answer:
          'Bis 30. April, wenn der Durchschnitt in einem Fach 4,5 oder schlechter ist. Bis 15. März gibt es außerdem für jedes Kind ein verpflichtendes Beratungsgespräch.',
      },
      {
        question: 'Bis wann kann man freiwillig zurücktreten?',
        answer:
          'Bis 15. Mai, ausnahmsweise bis 15. Dezember, mit Zustimmung der Klassenkonferenz. Im Erprobungsjahr ist der Rücktritt ausgeschlossen.',
      },
    ],
  },
  {
    slug: 'niedersachsen',
    name: 'Niedersachsen',
    title: 'Versetzung Niedersachsen: Gymnasium & Nachprüfung',
    description:
      'Versetzung Niedersachsen: Eine Fünf ist erlaubt, zwei Fünfen brauchen zwei Dreien als Ausgleich. Nachprüfung bei zwei Fünfen, Rücktritt nur mit Antrag vor dem 1. April.',
    facts: {
      regel: 'eine 5 erlaubt; zwei 5 oder eine 6 mit Ausgleich',
      chance: 'Nachprüfung bei zwei 5 (Jg. 5–9)',
    },
    intro: [
      'In Niedersachsen wird am Gymnasium am Ende der Schuljahrgänge 5 bis 10 versetzt.[^ni_weschvo3] Grundlage ist die Verordnung über den Wechsel zwischen Schuljahrgängen und Schulformen (WeSchVO), zuletzt geändert 2022.[^ni_weschvo]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Von einer erfolgreichen Mitarbeit in der nächsten Klasse geht die Schule aus, wenn[^ni_weschvo3]',
      },
      {
        type: 'ul',
        items: [
          'alle Pflicht- und Wahlpflichtfächer mindestens »ausreichend« sind, **oder**',
          '**ein Fach** »mangelhaft« ist und alle anderen mindestens »ausreichend«; dafür braucht es keinen Ausgleich.',
        ],
      },
      {
        type: 'p',
        text: 'Mehr schwache Noten können ausgeglichen werden. Ob die Klassenkonferenz das tut, liegt in ihrem pflichtgemäßen Ermessen: Sie fragt, ob das Kind in der nächsten Klasse erfolgreich mitarbeiten kann, und bezieht mögliche Fördermaßnahmen ein.[^ni_weschvo]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            '**Zwei Fünfen**: durch mindestens »befriedigend« in **zwei** Ausgleichsfächern.[^ni_weschvo]',
            '**Eine Sechs**: durch mindestens »gut« in einem oder »befriedigend« in zwei Ausgleichsfächern.[^ni_weschvo]',
            'Ausgleichsfach kann nur ein Fach sein, das laut Stundentafel höchstens **eine Wochenstunde weniger** hat als das schwache Fach.[^ni_weschvo6]',
            'Am Gymnasium gleichen sich **Deutsch, Mathematik und die Fremdsprachen nur untereinander** aus.[^ni_weschvo6]',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Nachprüfung bei zwei Fünfen',
      blocks: [
        {
          type: 'p',
          text: 'Wird ein Kind in den Schuljahrgängen 5 bis 9 **wegen zwei Fünfen** nicht versetzt, kann die Klassenkonferenz eine Nachprüfung in einem der beiden Fächer beschließen. Besteht es, ist es versetzt.[^ni_weschvo]',
        },
        {
          type: 'ul',
          items: [
            'Legt die Konferenz das Fach nicht fest, wählen die Eltern. **Vor dem letzten Unterrichtstag** muss die Schule wissen, ob und in welchem Fach geprüft wird.[^ni_weschvo]',
            'Ausgeschlossen ist ein Fach, das schon in den zwei vorausgegangenen Zeugnissen »mangelhaft« oder »ungenügend« war, ebenso ein Kind, das im Vorjahr nicht versetzt oder schon einmal per Nachprüfung versetzt wurde.[^ni_weschvo]',
            'Geprüft wird schriftlich und mündlich (etwa 15 Minuten), in Fächern ohne schriftliche Arbeiten nur mündlich (etwa 20 Minuten). Bestanden heißt in jedem Teil mindestens »ausreichend«; im Zeugnis steht dann »ausreichend«.[^ni_weschvo]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Freiwillig zurücktreten geht auf Antrag der Eltern, über den die Klassenkonferenz entscheidet. Für das laufende Schuljahr muss der Antrag **vor dem 1. April** gestellt sein. In demselben und in zwei aufeinanderfolgenden Schuljahrgängen ist das nur einmal möglich, und nicht in einen Jahrgang, den das Kind schon wiederholt hat.[^ni_weschvo11]',
      },
      {
        type: 'p',
        text: 'Wer zweimal nacheinander oder in zwei aufeinanderfolgenden Schuljahrgängen nicht versetzt wird, **kann** an eine Schule einer anderen geeigneten Schulform überwiesen werden.[^ni_nschg] Dort geht es im nächsthöheren Schuljahrgang weiter.[^ni_weschvo]',
      },
    ],
    naechsteSchritte:
      'Für den freiwilligen Rücktritt zählt in Niedersachsen der 1. April. Wer nach dem Halbjahreszeugnis darüber nachdenkt, hat dafür gut zwei Monate.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Niedersachsen haben?',
        answer:
          'Eine ohne Ausgleich. Zwei Fünfen gehen mit zwei Ausgleichsfächern mit mindestens »befriedigend«; am Gymnasium gleichen sich Deutsch, Mathematik und Fremdsprachen nur untereinander aus.',
      },
      {
        question: 'Wann gibt es in Niedersachsen eine Nachprüfung?',
        answer:
          'Wenn ein Kind in den Schuljahrgängen 5 bis 9 wegen zwei Fünfen nicht versetzt wird und die Klassenkonferenz die Nachprüfung beschließt. Geprüft wird in einem der beiden Fächer.',
      },
      {
        question: 'Bis wann ist ein freiwilliger Rücktritt möglich?',
        answer:
          'Der Antrag muss vor dem 1. April gestellt sein, wenn er im laufenden Schuljahr gelten soll.',
      },
    ],
  },
  {
    slug: 'nordrhein-westfalen',
    name: 'Nordrhein-Westfalen',
    short: 'NRW',
    title: 'Versetzung NRW: Gymnasium, blauer Brief & Nachprüfung',
    description:
      'Versetzung NRW, Gymnasium: Eine schwache Note außerhalb der Hauptfächer ist erlaubt, sonst braucht es Ausgleich. Blauer Brief zehn Wochen vorher, Nachprüfung ab Klasse 7.',
    facts: {
      regel:
        'eine 5 in einem Nebenfach erlaubt; 5 in Deutsch, Mathe, Fremdsprache nur mit Ausgleich',
      chance: 'Nachprüfung ab Klasse 7 in einem Fach',
    },
    intro: [
      'In Nordrhein-Westfalen ist die Versetzung der Regelfall.[^nw_schulg] In der Erprobungsstufe gehen die Kinder ohne Versetzung von Klasse 5 in Klasse 6, und an der Gesamtschule wird in den Klassen 6 bis 9 nicht versetzt.[^nw_apo]',
      'Am Gymnasium gilt die Ausbildungs- und Prüfungsordnung Sekundarstufe I (APO-S I). Sie unterscheidet zwischen Deutsch, Mathematik und den beiden Fremdsprachen auf der einen und den übrigen Fächern auf der anderen Seite.[^nw_apo]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Versetzt wird, wer in allen Fächern mindestens »ausreichend« hat oder schwache Noten nach der APO-S I ausgleichen kann. Es zählen die Leistungen im zweiten Halbjahr; die Entwicklung im ganzen Schuljahr wird berücksichtigt.[^nw_apo] Am Gymnasium ab Klasse 7 heißt das:[^nw_apo]',
      },
      {
        type: 'ul',
        items: [
          'In den **übrigen Fächern** ist **eine Note unter »ausreichend«** ohne Ausgleich erlaubt.',
          '**Zwei** schwache Noten in den übrigen Fächern, davon eine Fünf, gehen mit Ausgleich durch mindestens »befriedigend« in einem Fach.',
          'Eine **Fünf in Deutsch, Mathematik oder einer der beiden Fremdsprachen** muss durch mindestens »befriedigend« in einem anderen dieser vier Fächer ausgeglichen werden; mehr als eine Fünf ist in dieser Gruppe nicht möglich.',
          'Kommt zu dieser Fünf noch eine schwache Note in einem übrigen Fach dazu, reicht es nicht.',
        ],
      },
    ],
    ausgleich: {
      heading: 'Der blaue Brief: Warnung zehn Wochen vorher',
      blocks: [
        {
          type: 'p',
          text: 'Steht die Versetzung schon zum Halbjahr auf der Kippe, wird das im Halbjahreszeugnis vermerkt.[^nw_apo] Werden die Leistungen in einem Fach erst danach nicht mehr ausreichend, müssen die Eltern schriftlich benachrichtigt werden, spätestens **zehn Wochen vor dem Versetzungstermin**.[^nw_schulg][^nw_apo]',
        },
        {
          type: 'callout',
          text: '**Wichtig:** Bleibt diese Benachrichtigung aus, obwohl sie nötig gewesen wäre, wird die Minderleistung in **einem** Fach bei der Versetzung nicht berücksichtigt. Bei volljährigen Schülerinnen und Schülern gilt das nicht.[^nw_schulg]',
        },
        {
          type: 'p',
          text: 'Zur Warnung gehört eine Lern- und Förderempfehlung, und die Schule bietet ein Beratungsgespräch an.[^nw_apo]',
        },
      ],
    },
    knapp: {
      heading: 'Nachprüfung ab Klasse 7',
      blocks: [
        {
          type: 'p',
          text: 'Reicht in **einem Fach** die Verbesserung von »mangelhaft« auf »ausreichend« für die Versetzung, kann das Kind ab Klasse 7 eine Nachprüfung ablegen. Das Fach wählt das Kind.[^nw_apo]',
        },
        {
          type: 'ul',
          items: [
            'Die Schule teilt die Möglichkeit mit dem Zeugnis mit und berät vor den Sommerferien.[^nw_apo]',
            'Geprüft wird in der **letzten Woche vor Unterrichtsbeginn**, mündlich und in Fächern mit Klassenarbeiten auch schriftlich. Stoff ist das letzte Halbjahr.[^nw_apo]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt die Klasse; eine zweite Wiederholung ist in der Regel nicht zulässig.[^nw_schulg]',
      },
      {
        type: 'p',
        text: 'Freiwillig wiederholen geht einmal, ebenso das Zurücktreten bis spätestens zum Ende des ersten Halbjahres; darüber entscheidet die Versetzungskonferenz.[^nw_apo]',
      },
    ],
    naechsteSchritte:
      'Kommt in NRW ein blauer Brief, bleiben zehn Wochen bis zur Versetzungskonferenz. Nutzen Sie das Beratungsgespräch, das die Schule mit der Lern- und Förderempfehlung anbietet.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in NRW auf dem Gymnasium haben?',
        answer:
          'In den übrigen Fächern ist eine schwache Note ohne Ausgleich erlaubt. Eine Fünf in Deutsch, Mathematik oder einer der beiden Fremdsprachen braucht dagegen ein »befriedigend« in einem anderen dieser Fächer.',
      },
      {
        question: 'Was passiert, wenn kein blauer Brief kam?',
        answer:
          'Einen Anspruch auf Versetzung gibt das nicht. War die Benachrichtigung aber nötig, wird die Minderleistung in einem Fach bei der Entscheidung nicht berücksichtigt.',
      },
      {
        question: 'Wann ist die Nachprüfung in NRW?',
        answer:
          'In der letzten Woche vor Beginn des neuen Schuljahres. Möglich ist sie ab Klasse 7, wenn die Verbesserung in einem Fach von 5 auf 4 für die Versetzung reicht.',
      },
    ],
  },
  {
    slug: 'rheinland-pfalz',
    name: 'Rheinland-Pfalz',
    short: 'RLP',
    title: 'Versetzung RLP: Gymnasium, Ausgleich & Nachprüfung',
    description:
      'Versetzung RLP, Gymnasium: Eine Fünf ist ohne Ausgleich erlaubt, weitere Fünfen und Sechsen gleichen Zweien und Einsen aus. Nachprüfung in Klasse 6 bis 9.',
    facts: {
      regel: 'eine 5 erlaubt; weitere 5 oder 6 mit Ausgleich',
      chance: 'Nachprüfung Kl. 6–9; Rückmeldung binnen 3 Kalendertagen',
    },
    intro: [
      'In Rheinland-Pfalz regelt die Übergreifende Schulordnung die Versetzung für mehrere Schularten zugleich; für das Gymnasium hat sie eigene Ausgleichsregeln.[^rp_uescho]',
      'Versetzt wird am Gymnasium, wer keine Note unter »ausreichend« hat oder nur in einem einzigen Fach eine Fünf.[^rp_uescho]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Hat das Kind mehr schwache Noten, wird es versetzt, wenn sie alle ausgeglichen sind. Eine Versetzung auf Probe gibt es nicht; die Klassenkonferenz entscheidet unter Vorsitz der Schulleitung.[^rp_uescho]',
      },
      {
        type: 'callout',
        text: '**Kein Ausgleich** ist möglich bei Noten unter »ausreichend« in vier Fächern, oder schon in drei Fächern, wenn mehr als eines davon Deutsch, Mathematik oder eine der Pflichtfremdsprachen ist.[^rp_uescho]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            'Eine **Sechs** gleicht eine **Eins** aus, oder zwei Zweien; Sechsen werden vor Fünfen ausgeglichen.[^rp_uescho]',
            'Eine **Fünf** gleicht mindestens eine **Zwei** aus, oder zwei Dreien.[^rp_uescho]',
            'Ab Klasse 6 lassen sich schwache Noten in **Deutsch, Mathematik und den beiden Pflichtfremdsprachen** nur durch diese Fächer ausgleichen.[^rp_uescho]',
            'Für die übrigen Fächer zählen auch Wahlfächer wie eine weitere Fremdsprache, Naturwissenschaften oder Informatik.[^rp_uescho]',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Nachprüfung in Klasse 6 bis 9',
      blocks: [
        {
          type: 'p',
          text: 'Gewarnt wird mit einem Vermerk im Halbjahreszeugnis. Zeigt sich die Gefährdung erst später, kommt spätestens **zwei Monate vor dem letzten Unterrichtstag** eine schriftliche Mitteilung mit Gesprächsangebot.[^rp_uescho]',
        },
        {
          type: 'p',
          text: 'Reicht in **einem Fach** die Verbesserung um eine Notenstufe für die Versetzung, kann die Versetzungskonferenz eine Nachprüfung zulassen, am Gymnasium in den Klassen 6 bis 9, in besonderen Fällen auch in zwei Fächern.[^rp_uescho]',
        },
        {
          type: 'ul',
          items: [
            'Die Eltern werden schriftlich informiert und müssen **innerhalb von drei Kalendertagen** mitteilen, ob und in welchem Fach ihr Kind antritt.[^rp_uescho]',
            'Geprüft wird schriftlich im Umfang einer Klassenarbeit, gegebenenfalls auch mündlich (in der Regel 15 Minuten), über den Stoff des letzten Schuljahres, **spätestens am letzten Tag der Sommerferien**.[^rp_uescho]',
            'Die Noten im Jahreszeugnis bleiben unverändert; die Versetzung wird vermerkt.[^rp_uescho]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt. **Zweimal nicht versetzt** in derselben oder in zwei aufeinanderfolgenden Klassenstufen heißt: Das Kind muss das Gymnasium verlassen. Auf Antrag der Eltern kann die Schulleitung eine Ausnahme gestatten.[^rp_uescho]',
      },
      {
        type: 'p',
        text: 'Anträge, die besondere Umstände wie Krankheit oder einen Schulwechsel geltend machen, müssen spätestens **einen Monat vor dem letzten Unterrichtstag** gestellt werden.[^rp_uescho]',
      },
    ],
    naechsteSchritte:
      'Die drei Kalendertage für die Nachprüfung in RLP sind kurz. Klären Sie schon vor der Zeugniskonferenz mit der Fachlehrkraft, welches Fach in Frage käme.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in RLP am Gymnasium haben?',
        answer:
          'Eine ohne Ausgleich. Jede weitere Fünf braucht eine Zwei oder zwei Dreien als Ausgleich, in Deutsch, Mathematik und den Pflichtfremdsprachen nur aus diesen Fächern.',
      },
      {
        question: 'Wie schnell muss man sich für die Nachprüfung entscheiden?',
        answer:
          'Innerhalb von drei Kalendertagen, nachdem die schriftliche Mitteilung der Schule angekommen ist.',
      },
      {
        question: 'Wann ist die Nachprüfung in Rheinland-Pfalz?',
        answer: 'Spätestens am letzten Tag der Sommerferien.',
      },
    ],
  },
  {
    slug: 'saarland',
    name: 'Saarland',
    inLand: 'im Saarland',
    title: 'Versetzung Saarland: Gymnasium, Ausgleich & Rücktritt',
    description:
      'Versetzung Saarland, Gymnasium (G9): ab Klasse 6, mit Ausgleich nach schriftlichen und nichtschriftlichen Fächern. Freiwilliger Rücktritt einmal bis Klasse 10.',
    facts: {
      regel:
        'alle Fächer mind. 4; sonst Ausgleich je nach schriftlichem oder nichtschriftlichem Fach',
      chance: 'einmal freiwillig zurücktreten; keine Versetzung auf Probe',
    },
    intro: [
      'Das Saarland hat für das neunjährige Gymnasium seit August 2023 eine eigene Zeugnis- und Versetzungsordnung für die Klassen 5 bis 10. Sie unterscheidet **schriftliche Fächer** (Deutsch, Mathematik, die Fremdsprachen und die schriftlichen Fächer des Zweigs) von den nichtschriftlichen.[^sl_zvo]',
      'Klasse 5 und 6 bilden die Orientierungsphase: Von Klasse 5 nach 6 steigen alle ohne Versetzungsentscheidung auf.[^sl_zvo]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Ab Klasse 6 ist versetzt, wer **keine Note unter »ausreichend«** hat.[^sl_zvo] In den Klassen 6 und 7 gilt außerdem:[^sl_zvo]',
      },
      {
        type: 'ul',
        items: [
          'Eine Fünf in einem schriftlichen **und** eine in einem nichtschriftlichen Fach lassen sich durch »befriedigend« in drei Fächern ausgleichen, davon eines schriftlich.',
          'Eine Sechs in höchstens einem Fach lässt sich durch »gut« in einem schriftlichen und einem nichtschriftlichen Fach ausgleichen.',
          'Nicht versetzt wird, wer in **zwei oder mehr schriftlichen Fächern** unter »ausreichend« liegt, in drei oder mehr Fächern, oder in zwei Fächern, wenn eine davon »ungenügend« ist.',
        ],
      },
      {
        type: 'p',
        text: 'In den Klassen 8 bis 10 kommt der Stundenumfang dazu: Beim Ausgleich können zwei Fächer mit je einer Wochenstunde an die Stelle eines nichtschriftlichen Fachs mit mindestens zwei Wochenstunden treten.[^sl_zvo]',
      },
    ],
    ausgleich: {
      heading: 'Wann die Konferenz anders entscheiden kann',
      blocks: [
        {
          type: 'p',
          text: 'Die Rechnung allein ist keine Garantie: Die Versetzung **kann versagt werden**, wenn ein schriftliches Fach (oder zwei nichtschriftliche) »mangelhaft« sind und die Mehrzahl der übrigen Fächer nur schwach ausreichend ist.[^sl_zvo]',
        },
        {
          type: 'p',
          text: 'Umgekehrt kann die Klassenkonferenz bei längerer Krankheit, besonders ungünstigen häuslichen Verhältnissen, unverschuldetem Schulwechsel oder erwiesener einseitiger Begabung abweichend versetzen, oder die Entscheidung bis zum Ende des ersten Halbjahres aussetzen.[^sl_zvo] Eine Versetzung auf Probe ist unzulässig.[^sl_zvo]',
        },
      ],
    },
    knapp: {
      heading: '»Versetzung gefährdet« im Halbjahreszeugnis',
      blocks: [
        {
          type: 'p',
          text: 'Ist die Versetzung nach dem ersten Halbjahr gefährdet, steht im Halbjahreszeugnis **»Versetzung gefährdet«** oder **»Versetzung sehr gefährdet«**. Zeigt sich die Gefahr erst im zweiten Halbjahr, bekommen die Eltern spätestens **zwei Monate vor dem letzten Unterrichtstag** eine schriftliche Mitteilung. Ein Recht auf Versetzung entsteht nicht, wenn die Warnung fehlt.[^sl_zvo]',
        },
        {
          type: 'p',
          text: '**Freiwillig zurücktreten** kann ein Kind bis zum Ende von Klasse 10, einmal in der ganzen Schulzeit. In den Klassen 6 bis 10 beantragen die Eltern das **innerhalb einer Woche nach Ausgabe des Halbjahres- oder Jahreszeugnisses**.[^sl_zvo]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt. Wer **zweimal** in derselben oder in zwei aufeinanderfolgenden Klassenstufen nicht versetzt wurde, oder nach einem freiwilligen Rücktritt wieder nicht, muss in der Regel das Gymnasium verlassen. Die Klassenkonferenz kann ausnahmsweise eine weitere Wiederholung erlauben, wenn das Kind die Gründe nicht zu vertreten hat.[^sl_zvo]',
      },
      {
        type: 'p',
        text: 'Wer nicht in Klasse 7 versetzt wird, kann Klasse 6 am Gymnasium wiederholen, sofern Klasse 5 oder 6 nicht schon wiederholt wurde; sonst geht es an einer Gemeinschaftsschule weiter.[^sl_zvo]',
      },
    ],
    naechsteSchritte:
      'Steht im saarländischen Halbjahreszeugnis »Versetzung gefährdet«, läuft ab der Ausgabe eine Woche für einen möglichen Rücktritt. Besprechen Sie das gleich mit der Klassenleitung.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man im Saarland am Gymnasium haben?',
        answer:
          'Bei einer Fünf in einem schriftlichen Fach kann die Konferenz die Versetzung versagen, wenn die meisten übrigen Fächer nur schwach ausreichend sind. Zwei Fünfen, eine schriftlich und eine nichtschriftlich, gehen mit Ausgleich; Fünfen in zwei schriftlichen Fächern führen zur Nichtversetzung.',
      },
      {
        question: 'Was bedeutet »Versetzung sehr gefährdet«?',
        answer:
          'Das ist der stärkere der beiden Vermerke, mit denen das Halbjahreszeugnis vor einer Nichtversetzung warnt. Müsste ein Kind bei Nichtversetzung die Schule verlassen, steht zusätzlich ein Hinweis darauf.',
      },
      {
        question: 'Kann man im Saarland freiwillig zurücktreten?',
        answer:
          'Ja, einmal bis zum Ende von Klasse 10, auf Antrag der Eltern innerhalb einer Woche nach dem Halbjahres- oder Jahreszeugnis.',
      },
    ],
  },
  {
    slug: 'sachsen',
    name: 'Sachsen',
    title: 'Versetzung Sachsen: Gymnasium, Ausgleich & Wiederholung',
    description:
      'Versetzung Sachsen, Gymnasium: Jede Sechs verhindert die Versetzung, jede Fünf braucht Ausgleich. Keine Nachprüfung; nach drei Nichtversetzungen Schulwechsel.',
    facts: {
      regel: 'jede 5 braucht Ausgleich; eine 6 ist nicht ausgleichbar',
      chance: 'keine Nachprüfung; Versetzung aus wichtigem Grund',
    },
    intro: [
      'Sachsen ist bei der Versetzung am Gymnasium strenger als die meisten Länder: Eine Fünf ist nur mit Ausgleich in Ordnung, eine Sechs lässt sich gar nicht ausgleichen.[^sn_sogya]',
      'Maßgeblich ist die Schulordnung Gymnasien Abiturprüfung (SOGYA) in der ab 1. August 2026 geltenden Fassung, für die Klassen 5 bis 10.[^sn_sogya]',
    ],
    regeln: [
      {
        type: 'p',
        text: 'Versetzt wird, wer in allen Fächern mindestens »ausreichend« hat oder seine Fünfen ausgleichen kann. Ausgeglichen werden höchstens zwei Fächer.[^sn_sogya]',
      },
      {
        type: 'p',
        text: 'Die Klassenkonferenz entscheidet unter Vorsitz der Schulleitung. Aus wichtigem Grund, etwa nach langer Krankheit, kann sie ausnahmsweise versetzen; eine Versetzung auf Probe gibt es nicht.[^sn_sogya]',
      },
    ],
    ausgleich: {
      blocks: [
        { type: 'p', text: 'Wie eine Fünf ausgeglichen wird, hängt vom Fach ab:[^sn_sogya]' },
        {
          type: 'ul',
          items: [
            '**Hauptfächer-Gruppe** (Deutsch, Sorbisch, Mathematik, Englisch, zweite Fremdsprache, Geschichte, Biologie, Chemie, Physik; je nach Profil auch die vertiefte dritte Fremdsprache, Musik oder Sport): Eine Fünf gleicht eine **Eins oder Zwei** in einem dieser Fächer aus, und das nur einmal.',
            '**Übrige Fächer:** Eine Fünf gleicht eine **Drei oder besser** in einem anderen Fach aus.',
            '**Eine Sechs** lässt sich in keinem Fach ausgleichen.',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Keine Nachprüfung in Sachsen',
      blocks: [
        {
          type: 'p',
          text: 'Eine Nachprüfung, mit der man die Versetzung im Sommer noch erreichen könnte, sieht die SOGYA nicht vor.[^sn_sogya] Entscheidend ist deshalb das Jahreszeugnis selbst und damit das zweite Halbjahr.',
        },
        {
          type: 'p',
          text: 'Wer freiwillig wiederholen möchte, stellt einen Antrag, den die Schulleitung genehmigt. Aber: Die freiwillige Wiederholung **gilt als Wiederholung wegen Nichtversetzung**, die Versetzung wird zurückgenommen.[^sn_sogya]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt die Klassenstufe.[^sn_sogya] Das Gymnasium muss verlassen, wer **zweimal in derselben Klassenstufe**, in **zwei aufeinanderfolgenden** Klassenstufen oder **insgesamt dreimal** nicht versetzt wurde.[^sn_schulg]',
      },
      {
        type: 'p',
        text: 'Weil die freiwillige Wiederholung mitzählt, kann sie bei dieser Rechnung den Ausschlag geben.[^sn_sogya]',
      },
    ],
    naechsteSchritte:
      'Ohne Nachprüfung zählt in Sachsen jede Note im Jahreszeugnis. Schauen Sie nach dem Halbjahreszeugnis, welche Fächer als Ausgleich überhaupt in Frage kommen.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Sachsen am Gymnasium haben?',
        answer:
          'Ohne Ausgleich keine. Mit Ausgleich höchstens zwei; eine Fünf in der Hauptfächer-Gruppe nur einmal und nur durch eine Eins oder Zwei in dieser Gruppe.',
      },
      {
        question: 'Gibt es in Sachsen eine Nachprüfung?',
        answer: 'Nein, die Schulordnung für Gymnasien sieht keine Nachprüfung zur Versetzung vor.',
      },
      {
        question: 'Wann muss man in Sachsen das Gymnasium verlassen?',
        answer:
          'Wenn ein Kind zweimal in derselben Klassenstufe, in zwei aufeinanderfolgenden Klassenstufen oder insgesamt dreimal nicht versetzt wurde. Eine freiwillige Wiederholung zählt dabei mit.',
      },
    ],
  },
  {
    slug: 'sachsen-anhalt',
    name: 'Sachsen-Anhalt',
    title: 'Versetzung Sachsen-Anhalt: Kernfächer & Leistungsfeststellung',
    description:
      'Versetzung Sachsen-Anhalt: Eine Fünf außerhalb von Deutsch, Mathe und erster Fremdsprache ist erlaubt. Zusätzliche Leistungsfeststellung bis zum dritten Schultag.',
    facts: {
      regel: 'eine 5 in einem sonstigen Fach erlaubt; 5 im Kernfach nur mit Ausgleich',
      chance: 'zusätzliche Leistungsfeststellung bis zum 3. Unterrichtstag',
    },
    intro: [
      'Sachsen-Anhalt regelt die Versetzung für die allgemeinbildenden Schulen in einer gemeinsamen Versetzungsverordnung. Kernfächer sind in der Sekundarstufe I **Deutsch, Mathematik und die erste Fremdsprache**.[^st_versetzvo]',
    ],
    regeln: [
      {
        type: 'ul',
        items: [
          '**Alle Fächer mindestens »ausreichend«**: versetzt.[^st_versetzvo]',
          '**Eine Fünf in einem sonstigen Fach** (nicht Deutsch, Mathematik, erste Fremdsprache), sonst nichts: versetzt, ohne Ausgleich.[^st_versetzvo]',
          '**Eine Fünf in einem Kernfach**, gegebenenfalls plus eine in einem sonstigen Fach, oder **zwei Fünfen in sonstigen Fächern**: versetzt, wenn alle ausgeglichen sind.[^st_versetzvo]',
          '**Zwei Fünfen in Kernfächern** oder eine Sechs: nicht versetzt.[^st_versetzvo]',
        ],
      },
      { type: 'p', text: 'Eine Versetzung auf Probe ist unzulässig.[^st_versetzvo]' },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            'Eine Fünf in einem **Kernfach** gleicht nur ein anderes Kernfach mit mindestens »befriedigend« aus.[^st_versetzvo]',
            'Eine Fünf in einem **sonstigen Fach** gleicht ein anderes Fach mit mindestens »befriedigend« aus.[^st_versetzvo]',
          ],
        },
        {
          type: 'p',
          text: 'Abweichend versetzt werden kann bei Schulwechsel, Krankheit, Schwangerschaft oder besonderen Belastungen.[^st_versetzvo]',
        },
      ],
    },
    knapp: {
      heading: 'Zusätzliche Leistungsfeststellung',
      blocks: [
        {
          type: 'p',
          text: 'Ist die Versetzung nach dem Halbjahr gefährdet, steht das im Halbjahreszeugnis. Zeigt es sich später, informiert die Schule spätestens **zehn Wochen vor der Ausgabe der Jahreszeugnisse** schriftlich und bietet ein Beratungsgespräch mit Fördermaßnahmen an.[^st_versetzvo]',
        },
        {
          type: 'p',
          text: 'Was andere Länder Nachprüfung nennen, heißt in Sachsen-Anhalt **zusätzliche Leistungsfeststellung**. Sie ist möglich, wenn die Verbesserung einer Fünf oder Sechs in **einem einzigen Fach** um eine Notenstufe für die Versetzung genügt.[^st_versetzvo]',
        },
        {
          type: 'ul',
          items: [
            'Die Eltern stellen den Antrag, die Klassenkonferenz beschließt.[^st_versetzvo]',
            'Die Feststellung findet **spätestens bis zum dritten Unterrichtstag** des neuen Schuljahres statt, schriftlich wie eine Klassenarbeit oder praktisch, höchstens 45 Minuten.[^st_versetzvo]',
          ],
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Zurücktreten geht bis spätestens eine Woche nach dem Halbjahreszeugnis, freiwillig wiederholen am Schuljahresende nach Beschluss der Klassenkonferenz. Beides zusammen geht **nur einmal** in der ganzen Schulzeit und zählt als Wiederholung.[^st_versetzvo]',
      },
      {
        type: 'p',
        text: 'Dieselbe Klasse ein zweites Mal oder nach einer Wiederholung auch die nächste zu wiederholen, ist nicht zulässig. Dann entscheidet die Klassenkonferenz über andere Wege, zum Beispiel einen anderen Bildungsgang.[^st_versetzvo] Gymnasiasten können auf Antrag auch in den nächsthöheren Jahrgang der Sekundarschule versetzt werden, wenn sie deren Bedingungen erfüllen.[^st_versetzvo]',
      },
    ],
    naechsteSchritte:
      'Eine spätere Warnung kommt in Sachsen-Anhalt spätestens zehn Wochen vor dem Jahreszeugnis, und die zweite Chance liegt erst am Anfang des neuen Schuljahres. Planen Sie das Lernen in den Ferien entsprechend.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Sachsen-Anhalt haben?',
        answer:
          'Eine in einem sonstigen Fach ohne Ausgleich. Zwei Fünfen gehen mit Ausgleich, aber höchstens eine davon in Deutsch, Mathematik oder der ersten Fremdsprache.',
      },
      {
        question: 'Gibt es in Sachsen-Anhalt eine Nachprüfung?',
        answer:
          'Ja, als zusätzliche Leistungsfeststellung in einem Fach, spätestens bis zum dritten Unterrichtstag des neuen Schuljahres.',
      },
      {
        question: 'Wie oft darf man in Sachsen-Anhalt freiwillig wiederholen?',
        answer:
          'Zurücktreten oder freiwillig wiederholen geht während der ganzen Schulzeit nur einmal, und es zählt als Wiederholung.',
      },
    ],
  },
  {
    slug: 'schleswig-holstein',
    name: 'Schleswig-Holstein',
    title: 'Versetzung Schleswig-Holstein: Aufsteigen mit Vorbehalt',
    description:
      'Versetzung Schleswig-Holstein, Gymnasium: In Klasse 8 und 9 steigt man ohne Versetzung auf, notfalls mit Vorbehalt. Versetzt wird nach Klasse 6 und vor der Oberstufe.',
    facts: {
      regel: 'Versetzung nach Klasse 6 und ab Klasse 9; Klasse 8 und 9 Aufsteigen',
      chance: 'Aufstieg mit Vorbehalt; Wiederholen auf Antrag',
    },
    intro: [
      'Am Gymnasium in Schleswig-Holstein gibt es nicht jedes Jahr eine Versetzung. Seit Oktober 2024 gilt die Landesverordnung über Gymnasien (GymVO).[^sh_gymvo]',
      'Von Klasse 5 nach 6 und in die Klassen 8 und 9 steigen die Kinder ohne Versetzungsbeschluss auf. Versetzungsentscheidungen fallen am Ende von Klasse 6 und dann wieder ab dem Ende von Klasse 9.[^sh_gymvo]',
    ],
    regeln: [
      {
        type: 'p',
        text: '**Versetzung in Klasse 7:** höchstens ein Fach schlechter als »ausreichend«, keine Sechs. Eine Fünf in Deutsch, Mathematik oder erster Fremdsprache muss so ausgeglichen sein, dass der Schnitt dieser drei Fächer mindestens 4,0 beträgt. Die Klassenkonferenz kann auch sonst versetzen, wenn sie dem Kind das Gymnasium zutraut.[^sh_gymvo]',
      },
      {
        type: 'p',
        text: 'Wer trotz Förderung nicht in Klasse 7 versetzt werden kann, wechselt in Klasse 7 der Gemeinschaftsschule (Schrägversetzung).[^sh_gymvo]',
      },
      {
        type: 'p',
        text: '**Vor der Oberstufe:** Dieselbe Regel gilt für den Übergang in die Einführungsphase, im neunjährigen Gymnasium nach Klasse 10, im achtjährigen nach Klasse 9. Im neunjährigen Gymnasium wird außerdem am Ende von Klasse 9 nach einer Prognose versetzt. Mit der Versetzung in Klasse 10 erwirbt das Kind den Ersten allgemeinbildenden Schulabschluss, mit der Versetzung in Klasse 11 den Mittleren Schulabschluss.[^sh_gymvo]',
      },
      {
        type: 'p',
        text: 'Entschieden wird in der Klassenkonferenz; die oder der Vorsitzende des Klassenelternbeirats ist mit beratender Stimme eingeladen.[^sh_schulg65]',
      },
    ],
    ausgleich: {
      heading: 'Klasse 8 und 9: Aufsteigen mit Vorbehalt',
      blocks: [
        {
          type: 'p',
          text: 'In die Klassen 8 und 9 steigen alle ohne Versetzungsbeschluss auf. Die Klassenkonferenz kann den Aufstieg aber mit einem **Vorbehalt** verbinden: Dann muss das Kind zum Halbjahr in die vorherige Klasse zurück, wenn die Leistungen bis dahin noch genauso schwach sind.[^sh_gymvo]',
        },
        {
          type: 'ul',
          items: [
            'Der Vorbehalt **ist zu verfügen**, wenn mehr als ein Fach unter »ausreichend« liegt, eine Sechs dabei ist oder der Schnitt in Deutsch, Mathematik und erster Fremdsprache schlechter als 4,0 ist. Im Einzelfall kann die Konferenz davon absehen.[^sh_gymvo]',
            'Zusammen mit dem Vorbehalt legt die Konferenz **Fördermaßnahmen** fest.[^sh_gymvo]',
            'Bei sehr schwachen Zeugnissen am Ende von Klasse 7 und 8, etwa mehr als drei Fächern unter »ausreichend«, soll die Konferenz gleich die Wiederholung beschließen.[^sh_gymvo]',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Nach einer Wiederholung: Schrägversetzung',
      blocks: [
        {
          type: 'p',
          text: 'Hat ein Kind eine Klasse wiederholt, freiwillig oder per Beschluss, und zeigt das Zeugnis wieder das Bild, bei dem ein Vorbehalt fällig wäre, wird es in die nächste Klasse der **Gemeinschaftsschule** schrägversetzt.[^sh_gymvo]',
        },
        { type: 'p', text: 'Eine Nachprüfung sieht die GymVO nicht vor.[^sh_gymvo]' },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Die Eltern können zum Ende jedes Schuljahres beantragen, dass ihr Kind eine Klasse wiederholt; die Klassenkonferenz entscheidet. In den Klassen 8 und 9 kann die Konferenz eine Wiederholung auch empfehlen, ob das Kind wiederholt, entscheiden dann die Eltern.[^sh_gymvo]',
      },
      {
        type: 'p',
        text: 'In der Orientierungsstufe (Klasse 5 und 6) ist Wiederholen nur in begründeten Ausnahmefällen einmalig möglich; zum Halbjahr von Klasse 6 kann ein Kind einmal nach Klasse 5 zurücktreten. Die letzte Klasse vor der Oberstufe kann einmal wiederholt werden; wer Klasse 10 im neunjährigen Gymnasium ohne Erfolg wiederholt hat, wird entlassen.[^sh_gymvo]',
      },
    ],
    naechsteSchritte:
      'Steht im Zeugnis ein Vorbehalt, entscheidet in Schleswig-Holstein das nächste Halbjahreszeugnis. Fragen Sie nach den Fördermaßnahmen, die die Konferenz dazu festgelegt hat.',
    faqs: [
      {
        question: 'Kann man in Schleswig-Holstein am Gymnasium sitzenbleiben?',
        answer:
          'In die Klassen 8 und 9 steigen alle ohne Versetzung auf, aber die Konferenz kann einen Vorbehalt verfügen oder bei sehr schwachen Leistungen die Wiederholung beschließen. Versetzungsentscheidungen gibt es nach Klasse 6 und vor der Oberstufe.',
      },
      {
        question: 'Was bedeutet Aufsteigen mit Vorbehalt?',
        answer:
          'Das Kind geht in die nächste Klasse, muss aber zum Halbjahr zurücktreten, wenn die Leistungen dann noch dasselbe schwache Bild zeigen.',
      },
      {
        question: 'Was ist eine Schrägversetzung?',
        answer:
          'Der Wechsel in die nächsthöhere Klasse der Gemeinschaftsschule, zum Beispiel wenn ein Kind nicht in Klasse 7 versetzt wird oder nach einer Wiederholung erneut schwache Leistungen hat.',
      },
    ],
  },
  {
    slug: 'thueringen',
    name: 'Thüringen',
    title: 'Versetzung Thüringen: Gymnasium, Ausgleich & Rücktritt',
    description:
      'Versetzung Thüringen: Nach Klasse 5 rückt man auf, ab Klasse 6 ist eine Fünf ohne Ausgleich erlaubt. Rücktritt bis eine Woche nach dem Halbjahreszeugnis.',
    facts: {
      regel: 'eine 5 erlaubt; zwei 5 oder eine 6 mit Ausgleich',
      chance: 'Rücktritt bis eine Woche nach dem Halbjahreszeugnis',
    },
    intro: [
      'In Thüringen gibt es nach Klasse 5 keine Versetzung: Die Kinder rücken an Regelschule und Gymnasium in Klasse 6 auf.[^th_schulo51] Danach entscheidet die Klassenkonferenz am Ende jedes Schuljahres.[^th_schulo51][^th_schulg49]',
    ],
    regeln: [
      { type: 'p', text: 'Versetzt wird in den Klassen 6 bis 10, wer[^th_schulo51]' },
      {
        type: 'ul',
        items: [
          'in allen Fächern mindestens »ausreichend« hat, **oder**',
          'höchstens **eine Fünf** hat, alle anderen mindestens »ausreichend«, ohne Ausgleich, **oder**',
          'höchstens **eine Sechs** oder **zwei Fünfen** hat und sie ausgleichen kann.',
        ],
      },
      {
        type: 'p',
        text: 'Die zweite Fremdsprache zählt in Klasse 6 noch nicht für die Versetzung.[^th_schulo51] Aus besonderen Gründen, etwa nach längerer Krankheit oder bei Aufnahme während des Schuljahres, kann die Klassenkonferenz auch abweichend versetzen.[^th_schulo52]',
      },
    ],
    ausgleich: {
      blocks: [
        {
          type: 'ul',
          items: [
            'Eine **Fünf** gleichen zwei Dreien oder eine Zwei (oder Eins) aus.[^th_schulo51]',
            'Eine **Sechs** gleichen zwei Zweien oder eine Eins aus.[^th_schulo51]',
            'Noten in **Deutsch, Mathematik und der ersten Fremdsprache**, am Gymnasium ab Klasse 7 auch der zweiten, lassen sich nur durch diese Fächer ausgleichen.[^th_schulo51]',
          ],
        },
      ],
    },
    knapp: {
      heading: 'Gefährdungsvermerk und Rücktritt',
      blocks: [
        {
          type: 'p',
          text: 'Am Gymnasium wird in den Klassen 6 bis 10 im Halbjahreszeugnis vermerkt, wenn die Versetzung gefährdet ist.[^th_schulo60]',
        },
        {
          type: 'p',
          text: 'Wer zurücktreten will, muss schnell sein: Den Antrag stellen die Eltern **spätestens eine Woche nach dem Halbjahreszeugnis**, und nur, wenn die Klassenstufe noch nicht wiederholt wurde. Am Ende des freiwillig wiederholten Jahres gibt es keine neue Versetzungsentscheidung.[^th_schulg49]',
        },
        {
          type: 'p',
          text: 'Eine Nachprüfung ist in den Versetzungsregeln der Thüringer Schulordnung nicht vorgesehen.[^th_schulo51]',
        },
      ],
    },
    wiederholen: [
      {
        type: 'p',
        text: 'Wer nicht versetzt wird, wiederholt die Klassenstufe.[^th_schulg49] Über einen Rücktritt entscheidet die Schulleitung nach Anhörung der Klassenkonferenz; zu bewilligen ist er, wenn das Kind dann besser gefördert werden kann.[^th_schulo55]',
      },
      {
        type: 'p',
        text: 'Wiederholen geht während der Zeit an allgemeinbildenden Schulen nur zweimal, davon einmal in der gymnasialen Oberstufe; Ausnahmen kann das Ministerium zulassen.[^th_schulg49]',
      },
    ],
    naechsteSchritte:
      'Für den Rücktritt bleibt in Thüringen nur eine Woche nach dem Halbjahreszeugnis. Lesen Sie das Zeugnis also gleich auf den Gefährdungsvermerk hin.',
    faqs: [
      {
        question: 'Wie viele Fünfen darf man in Thüringen haben?',
        answer:
          'Eine ohne Ausgleich. Zwei Fünfen oder eine Sechs gehen nur mit Ausgleich, in Deutsch, Mathematik und den Fremdsprachen nur durch diese Fächer.',
      },
      {
        question: 'Wird man in Thüringen von Klasse 5 nach 6 versetzt?',
        answer: 'Nein, nach Klasse 5 rücken die Kinder ohne Versetzungsentscheidung auf.',
      },
      {
        question: 'Bis wann kann man in Thüringen zurücktreten?',
        answer:
          'Spätestens eine Woche nach Ausgabe des Halbjahreszeugnisses, auf Antrag der Eltern.',
      },
    ],
  },
]
