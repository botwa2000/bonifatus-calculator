// Prozent-in-Note-Rechner. Two official keys and one key the reader sets:
//  - abitur: KMK Oberstufenvereinbarung, Anlage 1 (Bewertungsraster für die schriftliche
//    Abiturprüfung in Fächern mit Bildungsstandards): minimum share for 15 … 0 Notenpunkte.
//  - ihk: IHK-Notenschlüssel for Zwischen- and Abschlussprüfungen (100–92 sehr gut,
//    91–81 gut, 80–67 befriedigend, 66–50 ausreichend, 49–30 mangelhaft, 29–0 ungenügend).
//  - custom: minimum percentages for grades 1–5, prefilled with example values that the
//    page labels as examples. Schools set their own keys; there is no nationwide one.

import { POINTS_KEY } from '@/lib/tools/abitur'

/** Minimum percentage per Notenpunkt (Anlage 1), 15 first. */
export const ABITUR_KEY: readonly { points: number; min: number }[] = [
  { points: 15, min: 95 },
  { points: 14, min: 90 },
  { points: 13, min: 85 },
  { points: 12, min: 80 },
  { points: 11, min: 75 },
  { points: 10, min: 70 },
  { points: 9, min: 65 },
  { points: 8, min: 60 },
  { points: 7, min: 55 },
  { points: 6, min: 50 },
  { points: 5, min: 45 },
  { points: 4, min: 40 },
  { points: 3, min: 33 },
  { points: 2, min: 27 },
  { points: 1, min: 20 },
  { points: 0, min: 0 },
]

/** Minimum points (of 100) per grade, IHK key. Boundaries are whole points. */
export const IHK_KEY: readonly { grade: number; min: number }[] = [
  { grade: 1, min: 92 },
  { grade: 2, min: 81 },
  { grade: 3, min: 67 },
  { grade: 4, min: 50 },
  { grade: 5, min: 30 },
  { grade: 6, min: 0 },
]

export const GRADE_NAMES: Record<number, string> = {
  1: 'sehr gut',
  2: 'gut',
  3: 'befriedigend',
  4: 'ausreichend',
  5: 'mangelhaft',
  6: 'ungenügend',
}

/** Example key for the custom mode: minimum percentages for grades 1–5 (6 below). */
export const EXAMPLE_CUSTOM_KEY: readonly number[] = [87.5, 75, 62.5, 50, 25]

export function isPercent(n: number | null | undefined): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 100
}

/** Share in percent from achieved and maximum points; null when it can't be computed. */
export function percentOf(achieved: number | null, max: number | null): number | null {
  if (achieved === null || max === null || !Number.isFinite(achieved) || !Number.isFinite(max))
    return null
  if (max <= 0 || achieved < 0 || achieved > max) return null
  return (achieved / max) * 100
}

// Tiny tolerance: 85 % entered as 17 of 20 must not fall to 84.999… → 12 points.
const EPS = 1e-9

export function abiturPoints(percent: number): number | null {
  if (!isPercent(percent)) return null
  return ABITUR_KEY.find((row) => percent + EPS >= row.min)?.points ?? 0
}

export function abiturMark(points: number): string {
  return POINTS_KEY.find((row) => row.points === points)?.mark ?? ''
}

/**
 * IHK grade. The key is defined on whole points (91 is "gut", 92 "sehr gut"), so a share
 * between two whole points belongs to the lower one: 91.6 → gut.
 */
export function ihkGrade(percent: number): number | null {
  if (!isPercent(percent)) return null
  const whole = Math.floor(percent + EPS)
  return IHK_KEY.find((row) => whole >= row.min)?.grade ?? 6
}

/**
 * Custom key: `mins` are the minimum percentages for grades 1–5, which must fall from
 * grade 1 to grade 5. Returns null for an invalid key.
 */
export function isValidCustomKey(mins: readonly (number | null)[]): mins is number[] {
  if (mins.length !== 5 || mins.some((m) => !isPercent(m))) return false
  for (let i = 1; i < mins.length; i++)
    if ((mins[i] as number) >= (mins[i - 1] as number)) return false
  return true
}

export function customGrade(percent: number, mins: readonly (number | null)[]): number | null {
  if (!isPercent(percent) || !isValidCustomKey(mins)) return null
  const i = mins.findIndex((m) => percent + EPS >= m)
  return i === -1 ? 6 : i + 1
}
