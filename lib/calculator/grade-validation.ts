/**
 * Which grade values a grading system accepts. Mirrored in the app by
 * `GradingSystem.canonicalGrade` (mobile/lib/models/calculator_config.dart): keep both
 * in step.
 *
 * A value is valid when it names one of the system's grades (case-insensitive,
 * leading zeros and a decimal comma allowed: "03" → "3", "5,5" → "5.5", "a" → "A"), or,
 * on a percentage scale, when it is a number from 0 to 100 ("87", "87.5", "87 %"). A
 * system without a grade list takes any number from its minValue to its maxValue.
 */
export type GradeSystemLike = {
  scaleType?: string | null
  gradeDefinitions?: unknown
  minValue?: number | string | null
  maxValue?: number | string | null
}

type GradeDef = { grade?: string | null }

function definitions(system: GradeSystemLike): GradeDef[] {
  return Array.isArray(system.gradeDefinitions) ? (system.gradeDefinitions as GradeDef[]) : []
}

/** The grade as the system spells it, or null when the system has no such grade. */
export function canonicalGrade(system: GradeSystemLike, input: string): string | null {
  const cleaned = input
    .trim()
    .replace(',', '.')
    .replace(/^0+([1-9])/, '$1')
  if (!cleaned) return null

  const defs = definitions(system)
  const def = defs.find(
    (d) => typeof d.grade === 'string' && d.grade.toLowerCase() === cleaned.toLowerCase()
  )
  if (def?.grade) return def.grade

  const m = /^(\d{1,3}(?:\.\d+)?)\s*%?$/.exec(cleaned)
  if (!m) return null
  const value = Number(m[1])
  if (system.scaleType === 'percentage') {
    return value >= 0 && value <= 100 ? String(value) : null
  }
  if (defs.length === 0 && system.minValue != null && system.maxValue != null) {
    const min = Number(system.minValue)
    const max = Number(system.maxValue)
    return value >= Math.min(min, max) && value <= Math.max(min, max) ? String(value) : null
  }
  return null
}

export type InvalidGradeResponse = {
  success: false
  error: 'Invalid grade'
  code: 'invalid_grade'
  grades: string[]
}

export function invalidGradeBody(grades: string[]): InvalidGradeResponse {
  return { success: false, error: 'Invalid grade', code: 'invalid_grade', grades }
}

/**
 * Canonicalises each subject's grade. Grades that are not valid in the system are
 * returned in `invalid`, except a grade equal to what `keep` says is already stored
 * for that subject: an edit must not fail because of an older entry it leaves as is.
 */
export function canonicalSubjectGrades<T extends { subjectId: string; grade: string }>(
  system: GradeSystemLike,
  subjects: T[],
  keep?: Map<string, string>
): { subjects: T[]; invalid: string[] } {
  const invalid: string[] = []
  const out = subjects.map((s) => {
    const canonical = canonicalGrade(system, s.grade)
    if (canonical !== null) return { ...s, grade: canonical }
    if (keep?.get(s.subjectId) !== s.grade) invalid.push(s.grade)
    return s
  })
  return { subjects: out, invalid }
}
