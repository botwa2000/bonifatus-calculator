import { noteFromAveragePoints } from '@/lib/tools/abitur'

export function formatDate(input: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(input))
  } catch {
    return input
  }
}

export function calculateAge(dob?: string | null) {
  if (!dob) return null
  const parsed = new Date(dob)
  if (Number.isNaN(parsed.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - parsed.getFullYear()
  const m = today.getMonth() - parsed.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < parsed.getDate())) {
    age -= 1
  }
  if (age < 0 || age > 150) return null
  return age
}

export type GradingSystemInfo = {
  name?: string | Record<string, string> | null
  code?: string | null
  scale_type?: string | null
  min_value?: number | null
  max_value?: number | null
  best_is_highest?: boolean | null
} | null

export function convertNormalizedToScale(
  system: GradingSystemInfo | undefined,
  normalized: number
) {
  if (!system) return normalized
  const min = Number(system.min_value ?? 0)
  const max = Number(system.max_value ?? 100)
  if (max === min) return normalized
  if (system.best_is_highest === false) {
    return max - (normalized / 100) * (max - min)
  }
  return min + (normalized / 100) * (max - min)
}

/**
 * DE_GYMNASIUM average (0–15 Punkte) → grade 1–6, as the KMK table does it (Anlage 4 of the
 * Oberstufenvereinbarung): (17 − P) / 3, cut off after one decimal, never rounded
 * (11,4 → 1,8), at best 1,0. 0 points is a 6 (Ziff. 9.2). Same function as the
 * Abi-Schnitt-Rechner, so the two can never disagree.
 */
export function convertPoints15ToGrade6(avgPoints: number): number {
  return noteFromAveragePoints(Math.min(15, Math.max(0, avgPoints))) ?? 6.0
}

/**
 * Returns a bracketed secondary-scale label for grading systems that have a standard
 * university translation (e.g. DE_GYMNASIUM → 1-6), or null for all other systems.
 * Example: formatSecondaryAverage('DE_GYMNASIUM', 10.5) → "(≈ 2.1)"
 */
export function formatSecondaryAverage(
  systemCode: string | null | undefined,
  avgNative: number
): string | null {
  if (systemCode === 'DE_GYMNASIUM') {
    return `(≈ ${convertPoints15ToGrade6(avgNative).toFixed(1)})`
  }
  return null
}

export function deriveTier(normalized: number): string {
  if (normalized >= 80) return 'best'
  if (normalized >= 60) return 'second'
  if (normalized >= 40) return 'third'
  return 'below'
}

export function tierColor(tier: string): string {
  switch (tier) {
    case 'best':
      return '#22c55e'
    case 'second':
      return '#6366f1'
    case 'third':
      return '#f59e0b'
    case 'below':
      return '#ef4444'
    default:
      return '#6b7280'
  }
}

/** Tailwind class for a bonus point value.
 *  isTotal=true → never red (aggregate totals are net, not punishments) */
export function bonusColorClass(bonus: number, isTotal = false): string {
  if (bonus > 0) return 'text-green-600 dark:text-green-400'
  if (bonus < 0 && !isTotal) return 'text-red-600 dark:text-red-400'
  return 'text-amber-600 dark:text-amber-400'
}
