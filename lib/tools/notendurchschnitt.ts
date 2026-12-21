// Notendurchschnitt-Rechner: (weighted) average of German grades 1–6 with tendencies
// (2+, 3−), the subject grade from written and oral grades, and the Bavarian Übertritt
// check (Grundschulordnung § 6 Abs. 5: Gymnasium from 2,33, Realschule from 2,66, average
// of Deutsch, Mathematik, Heimat- und Sachunterricht).

export interface GradeEntry {
  name: string
  /** Grade as a number (1–6; tendencies resolved, e.g. 1.67 for 2+); null while not entered. */
  grade: number | null
  /** Relative weight, e.g. 2 for a subject that counts double. */
  weight: number
}

export interface AverageResult {
  /** Exact weighted average, or null when nothing is entered. */
  exact: number | null
  /** Average cut off after two decimals (2.666… → 2.66), as on Bavarian Übertrittszeugnisse. */
  truncated: number | null
  counted: number
  totalWeight: number
}

/** 1+ resolves to 0.67 with a step of ⅓, so the lower bound is below 1. */
export function isValidGrade(n: number | null): n is number {
  return n !== null && Number.isFinite(n) && n >= 0.5 && n <= 6
}

/** Cut off (not round) after two decimals, robust against binary float noise. */
export function truncate2(n: number): number {
  return Math.floor(Math.round(n * 1e6) / 1e4) / 100
}

export function calculateAverage(entries: readonly GradeEntry[]): AverageResult {
  const valid = entries.filter((e) => isValidGrade(e.grade) && e.weight > 0)
  const totalWeight = valid.reduce((sum, e) => sum + e.weight, 0)
  if (totalWeight === 0) return { exact: null, truncated: null, counted: 0, totalWeight: 0 }
  const exact = valid.reduce((sum, e) => sum + (e.grade as number) * e.weight, 0) / totalWeight
  return { exact, truncated: truncate2(exact), counted: valid.length, totalWeight }
}

// ── Tendencies ────────────────────────────────────────────────────────────────
// There is no nationwide rule for what "+" and "−" are worth below the Oberstufe. The
// Oberstufe key (KMK Oberstufenvereinbarung Ziff. 9.2: Note 2 = 12/11/10 Punkte) splits
// each grade into thirds, so ⅓ is the default; 0.25 and 0.3 are offered because schools
// use other values. The page says so and tells readers to ask the teacher.

export const TENDENCY_STEPS = [
  { id: 'third', value: 1 / 3 },
  { id: 'quarter', value: 0.25 },
  { id: 'point3', value: 0.3 },
] as const
export type TendencyStepId = (typeof TENDENCY_STEPS)[number]['id']

/** The marks offered in the grade pickers, best first. 6 has no tendency. */
export const GRADE_MARKS = [
  '1+',
  '1',
  '1-',
  '2+',
  '2',
  '2-',
  '3+',
  '3',
  '3-',
  '4+',
  '4',
  '4-',
  '5+',
  '5',
  '5-',
  '6',
] as const
export type GradeMark = (typeof GRADE_MARKS)[number]

export function isGradeMark(s: string): s is GradeMark {
  return (GRADE_MARKS as readonly string[]).includes(s)
}

export function tendencyStep(id: TendencyStepId): number {
  return TENDENCY_STEPS.find((s) => s.id === id)?.value ?? 1 / 3
}

/** '2+' → 2 − step, '2-' → 2 + step, '2' → 2. "+" is better, so it lowers the number. */
export function markValue(mark: GradeMark, step: number): number {
  const base = Number(mark[0])
  if (mark.endsWith('+')) return base - step
  if (mark.endsWith('-')) return base + step
  return base
}

/** Display form with a real minus sign: '2-' → '2−'. */
export function markLabel(mark: GradeMark): string {
  return mark.replace('-', '−')
}

// ── Subject grade from written and oral grades ───────────────────────────────

/** Share of the written grades, e.g. 2/3 for "schriftlich : mündlich = 2 : 1". */
export const WRITTEN_SHARES = [
  { id: '1:1', written: 1 / 2 },
  { id: '2:1', written: 2 / 3 },
  { id: '60:40', written: 0.6 },
  { id: '40:60', written: 0.4 },
  { id: '1:2', written: 1 / 3 },
] as const
export type WrittenShareId = (typeof WRITTEN_SHARES)[number]['id']

export interface SubjectGradeResult {
  written: number | null
  oral: number | null
  /** Combined grade; with only one area filled in, that area's average. */
  exact: number | null
  truncated: number | null
  /** Which areas the result is based on. */
  basis: 'both' | 'written' | 'oral' | 'none'
}

function mean(values: readonly number[]): number | null {
  const valid = values.filter((v) => isValidGrade(v))
  return valid.length ? valid.reduce((a, b) => a + b, 0) / valid.length : null
}

export function subjectGrade(
  written: readonly number[],
  oral: readonly number[],
  writtenShare: number
): SubjectGradeResult {
  const w = mean(written)
  const o = mean(oral)
  if (w === null && o === null)
    return { written: null, oral: null, exact: null, truncated: null, basis: 'none' }
  const exact =
    w !== null && o !== null ? w * writtenShare + o * (1 - writtenShare) : ((w ?? o) as number)
  const basis = w !== null && o !== null ? 'both' : w !== null ? 'written' : 'oral'
  return { written: w, oral: o, exact, truncated: truncate2(exact), basis }
}

// ── Übertritt Bayern ─────────────────────────────────────────────────────────

export const BAVARIA_SUBJECTS = ['Deutsch', 'Mathematik', 'Heimat- und Sachunterricht'] as const
export const BAVARIA_GYMNASIUM = 2.33
export const BAVARIA_REALSCHULE = 2.66

export type BavariaEligibility = 'gymnasium' | 'realschule' | 'none'

/** Eligibility from the Gesamtdurchschnittsnote (lower is better). */
export function bavariaEligibility(truncated: number): BavariaEligibility {
  if (truncated <= BAVARIA_GYMNASIUM) return 'gymnasium'
  if (truncated <= BAVARIA_REALSCHULE) return 'realschule'
  return 'none'
}

export function formatGrade(n: number, digits = 2): string {
  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n)
}
