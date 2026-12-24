import type { RatgeberBody } from '../registry'

const body: RatgeberBody = {
  intro: [
    '**Kurz gesagt:** Geld für gute Noten schadet nicht zwangsläufig, macht Noten aber nach der Studienlage im Durchschnitt auch kaum besser. Wenn Ihr Kind gern lernt, lassen Sie es lieber. Wenn Sie belohnen möchten, dann klein, für Anstrengung und Verbesserung statt nur für Einsen – und nach einer Regel, die Ihr Kind mitbestimmt hat.',
    'Vorweg: Bonifatus ist eine App für Notenbelohnungen. Gerade deshalb stehen hier auch die Ergebnisse, die gegen Belohnungen sprechen.',
  ],
  sections: [
    {
      id: 'entscheidung',
      heading: 'Ja oder nein? Eine Entscheidungshilfe',
      blocks: [
        {
          type: 'p',
          text: 'Die Studien geben kein allgemeines Ja oder Nein her. Es kommt auf Ihr Kind an. Die Tabelle ist unsere Einschätzung auf Grundlage der Forschung, die weiter unten steht:',
        },
        {
          type: 'table',
          head: ['Ihre Situation', 'Unser Rat'],
          rows: [
            [
              'Ihr Kind lernt gern und aus eigenem Antrieb',
              '**Eher nein.** Es gibt wenig zu gewinnen und etwas zu verlieren. Zeigen Sie Interesse und loben Sie konkret.',
            ],
            [
              'Ihr Kind könnte mehr, findet aber keinen Anfang',
              '**Möglich.** Belohnen Sie, was es selbst in der Hand hat: regelmäßiges Üben, ein gelesenes Buch, eine verbesserte Note.',
            ],
            [
              'Ihr Kind lernt viel, die Noten bleiben schwach',
              '**Nein.** Hier fehlt kein Anreiz, sondern Unterstützung. Sprechen Sie mit den Lehrkräften.',
            ],
            [
              'Ihr Kind hat Prüfungsangst oder steht unter Druck',
              '**Nein.** Geld kann den Druck erhöhen.',
            ],
            [
              'Sie möchten ein gutes Halbjahr einfach feiern',
              '**Ja, ohne Tarif.** Eine Überraschung oder ein Ausflug nach dem Zeugnis ist unproblematisch.',
            ],
            [
              'Geschwister vergleichen, jedes Zeugnis wird verhandelt',
              '**Eine Regel kann helfen** – vorher vereinbart, klein und für alle nach denselben Grundsätzen.',
            ],
          ],
        },
      ],
    },
    {
      id: 'pro-contra',
      heading: 'Geld für gute Noten: Argumente dafür und dagegen',
      blocks: [
        {
          type: 'table',
          head: ['Dafür spricht', 'Dagegen spricht'],
          rows: [
            [
              'Anstrengung wird sichtbar anerkannt.',
              'Vorher versprochene Belohnungen können das eigene Interesse schwächen.[^1]',
            ],
            [
              'Manche Kinder reagieren deutlich auf Anreize, auch wenn der Durchschnitt es nicht tut.[^4]',
              'Im Durchschnitt verbessern sich die Leistungen kaum.[^3][^4]',
            ],
            [
              'Eine feste Regel erspart die Verhandlung am Zeugnistag.',
              'Wer die Note bezahlt, bewertet das Ergebnis, nicht den Weg dorthin.',
            ],
            [
              'Kinder können über eigenes Geld entscheiden.',
              'Kinder mit Lernschwierigkeiten gehen trotz Mühe leer aus.',
            ],
          ],
        },
      ],
    },
    {
      id: 'einwand',
      heading: 'Der stärkste Einwand: Belohnungen können Motivation verdrängen',
      blocks: [
        {
          type: 'p',
          text: 'Wer etwas aus Interesse tut, ist intrinsisch motiviert; wer es für eine Belohnung tut, extrinsisch. Eine Meta-Analyse von Edward Deci, Richard Koestner und Richard Ryan wertete 1999 dazu 128 Studien aus:[^1]',
        },
        {
          type: 'ul',
          items: [
            '**Greifbare, vorher versprochene Belohnungen** senkten die Bereitschaft, sich in der freien Zeit weiter mit einer Aufgabe zu beschäftigen – bei Kindern tendenziell stärker als bei Studierenden.',
            '**Unerwartete Belohnungen** hatten keinen messbaren Effekt.',
            '**Positives Feedback**, also ernst gemeintes Lob, steigerte die Motivation.',
          ],
        },
        {
          type: 'p',
          text: 'Für eine Notenregel ist das unbequem, denn ein fester Betrag pro Note ist genau so eine erwartete, greifbare Belohnung. Unumstritten ist das Ergebnis nicht: Judy Cameron und W. David Pierce fanden in ihrer eigenen Meta-Analyse nur unter engen Bedingungen einen kleinen negativen Effekt.[^2] Viele der Experimente waren zudem kurz und fanden im Labor statt. Ein Schulhalbjahr ist etwas anderes.',
        },
      ],
    },
    {
      id: 'feldstudie',
      heading: 'Was passiert, wenn Schüler tatsächlich Geld bekommen?',
      blocks: [
        {
          type: 'p',
          text: 'Mehrere Studien haben genau das ausprobiert. Wer eine Belohnung bekommen konnte, entschied dabei der Zufall:',
        },
        {
          type: 'table',
          head: ['Wer und wofür', 'Ergebnis'],
          rows: [
            [
              '**USA, 203 Schulen** in Chicago, Dallas und New York: Geld je nach Stadt für Noten, Testergebnisse oder gelesene Bücher[^3]',
              'Im Durchschnitt kein nachweisbarer Effekt auf staatliche Tests. Besser wurden nur englischsprachige Kinder, die fürs Lesen bezahlt wurden.',
            ],
            [
              '**England, 63 Schulen,** über 10.000 Jugendliche: bis zu 80 Pfund je Fünf-Wochen-Abschnitt oder ein Ausflug für Anwesenheit, Verhalten, Mitarbeit und Hausaufgaben[^4]',
              'Im Durchschnitt kaum ein Effekt auf die Abschlussprüfungen. Die Hälfte, die am stärksten ansprach, verbesserte sich spürbar.',
            ],
            [
              '**USA, Coshocton (Ohio),** Klassen 3 bis 6: Geld für bestandene standardisierte Tests[^5]',
              'Etwas bessere Ergebnisse in Mathematik, keine Verbesserung in Lesen, Gesellschaftskunde und Naturwissenschaften.',
            ],
          ],
        },
        {
          type: 'p',
          text: 'Zwei Beobachtungen aus der US-Studie helfen Eltern weiter. Erstens fand der Autor Roland Fryer kaum Hinweise darauf, dass die Bezahlung das eigene Interesse gesenkt hätte. Zweitens wussten viele Kinder nicht, wie sie sich verbessern könnten: Gefragt, was ihnen beim nächsten Test mehr Geld bringen würde, nannten sie Tricks wie „die Fragen genauer lesen“ – aber niemand nannte, mehr zu lernen oder um Hilfe zu bitten.[^3] Seine vorsichtige Deutung: Belohnungen wirken eher bei Dingen, die Kinder direkt beeinflussen können.',
        },
      ],
    },
    {
      id: 'deutschland',
      heading: 'Und in Deutschland? Was ein Schulexperiment zeigt',
      blocks: [
        {
          type: 'p',
          text: '**Mathetest an weiterführenden Schulen.** Valentin Wagner und Gerhard Riener verglichen bei 2.113 Kindern der Klassen 5 und 6, was vor einem Mathetest anspornt: eine Medaille, ein Lobbrief an die Eltern oder eine Belohnung nach Wahl. Geld war nicht dabei. An Gymnasien verdrängten vorgegebene Belohnungen die eigene Motivation; an anderen Schulformen konnten sie die Leistung verbessern. Durften die Kinder selbst wählen, waren sie eher bereit, sich vorzubereiten, und der negative Effekt an Gymnasien fiel schwächer aus.[^6]',
        },
        {
          type: 'p',
          text: '**Nicht jedes Kind reagiert gleich.** Dazu passt eine neuere Studie: Ein Forschungsteam um Jonas Radl ließ 1.360 Kinder der 5. Klasse einfache, aber anstrengende Aufgaben unter verschiedenen Belohnungsbedingungen lösen. Wie sehr sie sich anstrengten, hing etwas von der sozialen Herkunft ab – am stärksten ohne Belohnung. Gab es etwas zu gewinnen, wurde der insgesamt eher kleine Unterschied deutlich geringer.[^7]',
        },
        {
          type: 'p',
          text: 'Beide Studien maßen einzelne Aufgaben, keine Zeugnisnoten. Sie sprechen aber dafür, auf das einzelne Kind zu schauen, statt auf ein Rezept für alle zu setzen – und es mitbestimmen zu lassen.',
        },
      ],
    },
    {
      id: 'risiko-klein-halten',
      heading: 'Wenn Sie belohnen: sechs Regeln',
      blocks: [
        {
          type: 'p',
          text: 'Knapp 60 Prozent der Eltern belohnen das Zeugnis in irgendeiner Form, 21 Prozent mit Geld.[^8] Gehören Sie dazu, halten diese Regeln das Risiko klein:',
        },
        {
          type: 'ol',
          items: [
            '**Gemeinsam aushandeln.** Lassen Sie Ihr Kind mitentscheiden, was zählt und was es dafür gibt.',
            '**Verbesserung und Anstrengung zählen lassen**, nicht nur Bestnoten.',
            '**Den Weg besprechen.** Was genau will Ihr Kind anders machen? Ohne Antwort hilft auch Geld nicht.',
            '**Klein halten und vom Taschengeld trennen.** Das Deutsche Jugendinstitut rät, Taschengeld nicht als Belohnung für Noten einzusetzen und nicht zur Strafe zu kürzen.[^9] Einen Maßstab für die Höhe finden Sie unter [Zeugnisgeld: Wie viel ist fair?](/ratgeber/zeugnisgeld)',
            '**Keine Abzüge.** Schwache Noten sind ein Anlass für Unterstützung.',
            '**Immer mit Lob verbinden.** Sagen Sie, was Ihnen aufgefallen ist – nicht nur, was es dafür gibt.',
          ],
        },
        { type: 'cta' },
        {
          type: 'p',
          text: 'Sie möchten lieber ganz auf Geld verzichten? Ideen dafür sammelt der Ratgeber [Belohnen ohne Geld](/ratgeber/belohnen-ohne-geld).',
        },
      ],
    },
  ],
  cta: {
    title: 'Wenn Sie sich für eine Regel entscheiden',
    text: 'Im Zeugnisgeld-Rechner sehen Sie, was eine Regel pro Note, pro Verbesserung oder pauschal ergibt – mit Obergrenze und als Satz, den Sie Ihrem Kind vorlesen können.',
  },
  faqs: [
    {
      question: 'Ist Geld für gute Noten schädlich?',
      answer:
        'Nicht zwangsläufig. In Laborstudien schwächten vorher versprochene Belohnungen das eigene Interesse, bei Kindern tendenziell stärker. In einer großen Studie an US-Schulen fand sich dieser Effekt kaum – die Leistungen verbesserten sich durch Geld im Durchschnitt aber auch nicht.',
    },
    {
      question: 'Was wirkt besser als Geld?',
      answer:
        'Konkretes, ehrliches Lob, Interesse an dem, was Ihr Kind lernt, und Unterstützung bei Schwierigkeiten. Positives Feedback steigerte in der Meta-Analyse von Deci, Koestner und Ryan die Motivation.',
    },
    {
      question: 'Soll man Anstrengung oder Noten belohnen?',
      answer:
        'Eher Anstrengung und Verbesserung, denn darauf hat Ihr Kind direkten Einfluss. Ein Garant ist auch das nicht: In einer englischen Studie mit über 10.000 Jugendlichen wurden Anwesenheit, Mitarbeit und Hausaufgaben belohnt, und nur ein Teil von ihnen verbesserte sich.',
    },
    {
      question: 'Vorher vereinbaren oder spontan belohnen?',
      answer:
        'Das ist ein echter Zielkonflikt. Überraschungen schwächten die Motivation in Studien nicht, versprochene Belohnungen schon eher. Eine vereinbarte Regel ist dafür berechenbar und vermeidet Streit am Zeugnistag.',
    },
    {
      question: 'Sollte mein Kind die Belohnung selbst aussuchen?',
      answer:
        'Vieles spricht dafür. In einem Experiment an deutschen Schulen waren Kinder, die ihre Belohnung wählen durften, eher bereit, für den Test zu lernen. Den Rahmen, also Höhe und Obergrenze, legen Sie als Eltern fest.',
    },
  ],
  sources: [
    {
      text: 'Deci, E. L., Koestner, R. & Ryan, R. M. (1999): A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. Psychological Bulletin, 125(6), 627–668.',
      url: 'https://doi.org/10.1037/0033-2909.125.6.627',
    },
    {
      text: 'Cameron, J. & Pierce, W. D. (1994): Reinforcement, reward, and intrinsic motivation: A meta-analysis. Review of Educational Research, 64(3), 363–423.',
      url: 'https://doi.org/10.3102/00346543064003363',
    },
    {
      text: 'Fryer, R. G. (2011): Financial Incentives and Student Achievement: Evidence from Randomized Trials. The Quarterly Journal of Economics, 126(4), 1755–1798.',
      url: 'https://www.povertyactionlab.org/sites/default/files/research-paper/919_Financialincentives_and_student_Fryer_2011.pdf',
    },
    {
      text: 'Burgess, S., Metcalfe, R. & Sadoff, S. (2021): Understanding the response to financial and non-financial incentives in education: Field experimental evidence using high-stakes assessments. Economics of Education Review, 85, 102195.',
      url: 'https://doi.org/10.1016/j.econedurev.2021.102195',
    },
    {
      text: 'Bettinger, E. P. (2012): Paying to Learn: The Effect of Financial Incentives on Elementary School Test Scores. The Review of Economics and Statistics, 94(3), 686–698.',
      url: 'https://doi.org/10.1162/rest_a_00217',
    },
    {
      text: 'Wagner, V. & Riener, G. (2015): Peers or Parents? On Non-Monetary Incentives in Schools. DICE Discussion Paper Nr. 203, Heinrich-Heine-Universität Düsseldorf (Arbeitspapier).',
      url: 'https://www.hhu.de/fileadmin/redaktion/DUP/Info_PDFs/Reihen/Wirtschaftswissenschaften/DICE_DP/203_Wagner_Riener.pdf',
    },
    {
      text: 'Radl, J., Foley, W., Kröger, L. et al. (2026): The Social Origins of Effort: How Incentives Reduce Socioeconomic Disparities among Children. American Sociological Review, 91(1), 89–122.',
      url: 'https://doi.org/10.1177/00031224251401933',
    },
    {
      text: 'Studienkreis: „Belohnung zum Zeugnis“ – repräsentative forsa-Umfrage unter rund 1.000 Eltern von Schulkindern zwischen 10 und 18 Jahren, 2018.',
      url: 'https://www.studienkreis.de/infothek/journal/belohnung-zum-zeugnis/',
    },
    {
      text: 'Chabursky, S. & Langmeyer, A. (2025): Taschengeld und Gelderziehung. Eine Expertise mit aktualisierten Empfehlungen zum Thema Taschengeld. Deutsches Jugendinstitut, München.',
      url: 'https://www.dji.de/fileadmin/user_upload/dasdji/publikationen/Broschueren_2025/Expertise_Taschengeld_ChaburskyLangmeyer2025_aktualisiert.pdf',
    },
  ],
  related: ['zeugnisgeld', 'belohnen-ohne-geld', 'zeugnis-gespraech-fuehren'],
}

export default body
