// Abi-Schnitt-Rechner: the Gesamtqualifikation and Abiturdurchschnittsnote as the KMK
// defines them (Vereinbarung zur Gestaltung der gymnasialen Oberstufe und der
// Abiturprüfung, Beschluss vom 07.07.1972 i. d. F. vom 06.06.2024):
//   Ziff. 9.2   Note 1 = 15/14/13 Punkte … Note 5 = 3/2/1, Note 6 = 0
//   Anlage 2    exam with an additional oral exam: PF = (2s + m) / 3, not rounded
//   Anlage 3    Block I  E_I = P / S · 40, rounded half up to a whole number
//               Block II 4 exams × 5 or 5 exams × 4, each product rounded half up
//   Anlage 4    N = 5⅔ − E / 180, table from 300 (4,0) to 823–900 (1,0)
//   Ziff. 9.5.2 / 9.5.7 / 9.5.8  max 600 + 300; at least 300 in all, 200 in Block I,
//               100 in Block II.

export const BLOCK_I_MAX = 600
export const BLOCK_II_MAX = 300
export const TOTAL_MIN = 300
export const BLOCK_I_MIN = 200
export const BLOCK_II_MIN = 100
export const TOTAL_MAX = BLOCK_I_MAX + BLOCK_II_MAX

/** Round half up ("ab der Dezimalen 5 wird aufgerundet"), robust against float noise. */
export function roundHalfUp(n: number): number {
  return Math.floor(Math.round(n * 1e6) / 1e6 + 0.5)
}

export function isPoints(n: number | null | undefined): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 15
}

/**
 * Block I from the sum of the points P and the number of half-year results S
 * (results counted twice are counted twice in both). Null when the input can't be real.
 */
export function blockI(pointSum: number | null, results: number | null): number | null {
  if (pointSum === null || results === null) return null
  if (!Number.isFinite(pointSum) || !Number.isFinite(results)) return null
  if (results <= 0 || pointSum < 0 || pointSum > results * 15) return null
  return roundHalfUp((pointSum / results) * 40)
}

/** Result of one exam subject: the written (or only) result, or (2s + m) / 3 with an added oral exam. */
export function examResult(main: number | null, extraOral: number | null = null): number | null {
  if (!isPoints(main)) return null
  if (extraOral === null) return main
  if (!isPoints(extraOral)) return null
  return (2 * main + extraOral) / 3
}

export type ExamCount = 4 | 5

/** Factor per exam so that Block II has 300 points at most: 4 exams × 5, 5 exams × 4. */
export function examFactor(count: ExamCount): 4 | 5 {
  return count === 4 ? 5 : 4
}

/** Block II from the exam results (null entries are left out, so partial input gives a partial sum). */
export function blockII(results: readonly (number | null)[], count: ExamCount): number {
  const factor = examFactor(count)
  return results
    .slice(0, count)
    .reduce<number>((sum, r) => (r === null ? sum : sum + roundHalfUp(r * factor)), 0)
}

/**
 * Abiturdurchschnittsnote from the total E (Anlage 4). The table cuts the formula off after
 * the first decimal (822 → 1,1; 823 → 1,0); below 300 points there is no Abitur (null).
 * Integer arithmetic: N = (3060 − 3E) / 540, so 10·N = (3060 − 3E) / 54.
 */
export function abiturNote(total: number): number | null {
  if (!Number.isFinite(total) || total < TOTAL_MIN) return null
  const e = Math.min(total, TOTAL_MAX)
  const tenths = Math.floor((3060 - 3 * e) / 54 + 1e-9)
  return Math.max(10, tenths) / 10
}

/** Fewest total points that still give `note` (e.g. 1,0 → 823, 2,0 → 643, 4,0 → 300). */
export function minTotalFor(note: number): number | null {
  for (let e = TOTAL_MIN; e <= TOTAL_MAX; e++) {
    const n = abiturNote(e)
    if (n !== null && n <= note + 1e-9) return e
  }
  return null
}

/** The Anlage 4 table as rows: note → [from, to] points. */
export function noteTable(): { note: number; from: number; to: number }[] {
  const rows: { note: number; from: number; to: number }[] = []
  for (let e = TOTAL_MAX; e >= TOTAL_MIN; e--) {
    const note = abiturNote(e) as number
    const last = rows.at(-1)
    if (last && last.note === note) last.from = e
    else rows.push({ note, from: e, to: e })
  }
  return rows
}

/**
 * Grade for an average number of points, consistent with Anlage 4 (a points average p
 * corresponds to E = 60·p): (17 − p) / 3, cut off after one decimal, at best 1,0.
 * 0 points is a 6 (Ziff. 9.2: "Note 6 entspricht 0 Punkten"), not the formula's 5,6.
 * The tolerance keeps float noise from an exact boundary (11,6 → 1,8, not 1,7).
 */
export function noteFromAveragePoints(avg: number): number | null {
  if (!isPoints(avg)) return null
  if (avg === 0) return 6
  const tenths = Math.floor(((17 - avg) * 10) / 3 + 1e-9)
  return Math.min(60, Math.max(10, tenths)) / 10
}

/** Ziff. 9.2: points → grade with tendency. */
export const POINTS_KEY: readonly { points: number; mark: string }[] = [
  { points: 15, mark: '1+' },
  { points: 14, mark: '1' },
  { points: 13, mark: '1−' },
  { points: 12, mark: '2+' },
  { points: 11, mark: '2' },
  { points: 10, mark: '2−' },
  { points: 9, mark: '3+' },
  { points: 8, mark: '3' },
  { points: 7, mark: '3−' },
  { points: 6, mark: '4+' },
  { points: 5, mark: '4' },
  { points: 4, mark: '4−' },
  { points: 3, mark: '5+' },
  { points: 2, mark: '5' },
  { points: 1, mark: '5−' },
  { points: 0, mark: '6' },
]

export interface AbiturResult {
  blockI: number | null
  blockII: number
  total: number | null
  note: number | null
  /** Minimums of Ziff. 9.5.2/9.5.7/9.5.8 that the entered totals miss (course-level rules aren't checked). */
  missing: ('blockI' | 'blockII' | 'total')[]
}

export function abiturResult(blockIPoints: number | null, blockIIPoints: number): AbiturResult {
  if (blockIPoints === null)
    return { blockI: null, blockII: blockIIPoints, total: null, note: null, missing: [] }
  const total = blockIPoints + blockIIPoints
  const missing: AbiturResult['missing'] = []
  if (blockIPoints < BLOCK_I_MIN) missing.push('blockI')
  if (blockIIPoints < BLOCK_II_MIN) missing.push('blockII')
  if (total < TOTAL_MIN) missing.push('total')
  return {
    blockI: blockIPoints,
    blockII: blockIIPoints,
    total,
    note: missing.length ? null : abiturNote(total),
    missing,
  }
}

/**
 * What the exams must bring for a target grade, given Block I: the Block II points needed
 * (never less than the Block II minimum of 100), and the average exam result in simple
 * weighting that gives them.
 */
export function neededForTarget(
  blockIPoints: number,
  target: number,
  count: ExamCount
): { blockII: number; perExam: number } | 'impossible' {
  const minTotal = minTotalFor(target)
  if (minTotal === null || blockIPoints < BLOCK_I_MIN) return 'impossible'
  const needed = Math.max(BLOCK_II_MIN, minTotal - blockIPoints)
  if (needed > BLOCK_II_MAX) return 'impossible'
  return { blockII: needed, perExam: needed / (count * examFactor(count)) }
}

// ── The Länder on the page (official sources in content/tools/abitur.ts) ─────
// Only Länder whose current rules were read in the official text are listed; for the
// others the calculator applies the KMK frame and asks for the number of exams.

export interface LandRule {
  id: string
  name: string
  exams: ExamCount
  /** Typical S (number of half-year results incl. doubles), shown as a hint. */
  resultsHint: string
  /** Default for S in the form, if the Land has a single value. */
  resultsDefault: number | null
}

export const ABITUR_LAENDER: readonly LandRule[] = [
  {
    id: 'by',
    name: 'Bayern',
    exams: 5,
    resultsHint: '40 Halbjahresleistungen, keine doppelt gewichtet: S = 40.',
    resultsDefault: 40,
  },
  {
    id: 'bw',
    name: 'Baden-Württemberg',
    exams: 5,
    resultsHint: '40 Kurse, die 8 Kurse zweier Leistungsfächer zählen doppelt: S = 48.',
    resultsDefault: 48,
  },
  {
    id: 'nw',
    name: 'Nordrhein-Westfalen',
    exams: 4,
    resultsHint:
      '27 bis 32 Grundkurse einfach, 8 Leistungskurse doppelt: S = Zahl der Grundkurse + 16 (43 bis 48).',
    resultsDefault: null,
  },
]
