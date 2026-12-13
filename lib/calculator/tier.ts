/**
 * The quality tier of a grade (best / second / third / below), which sets its bonus.
 * Used by the engine (lib/calculator/engine.ts) and the public calculator
 * (components/demo-calculator.tsx). Mirrored in the app by `GradingSystem.deriveTier`
 * (mobile/lib/models/calculator_config.dart): keep both in step.
 *
 * A grade the system names ("A", "2+", "15") has the tier of its definition. On a
 * percentage scale a number from 0 to 100 ("85", "85.5", "85 %") is scored by value
 * bands from the system's grade definitions: each grade covers from its `min_percent`
 * up to the next better grade's, and the number takes the tier of the grade whose band
 * holds it. Anything else is 'below'.
 */
export type GradeTier = 'best' | 'second' | 'third' | 'below'

export type TierDefinition = {
  grade?: string | null
  quality_tier?: string | null
  /** Lowest percentage of this grade's band (percentage scales). */
  min_percent?: number | null
}

export type TierSystemLike = {
  scaleType?: string | null
  gradeDefinitions?: unknown
}

const TIERS: readonly string[] = ['best', 'second', 'third', 'below']

function definitions(system: TierSystemLike): TierDefinition[] {
  return Array.isArray(system.gradeDefinitions) ? (system.gradeDefinitions as TierDefinition[]) : []
}

function asTier(value: string | null | undefined): GradeTier | undefined {
  return value && TIERS.includes(value) ? (value as GradeTier) : undefined
}

/** Trim and strip leading zeros ("03" → "3", "0" stays "0"), as the engine always has. */
function clean(grade: string): string {
  return grade.trim().replace(/^0+([1-9])/, '$1')
}

/** The number a percentage input stands for, or null when it is none from 0 to 100. */
export function percentValue(input: string): number | null {
  const m = /^(\d{1,3}(?:\.\d+)?)\s*%?$/.exec(clean(input).replace(',', '.'))
  if (!m) return null
  const value = Number(m[1])
  return value >= 0 && value <= 100 ? value : null
}

/** Tier of a percentage by the system's bands; undefined when the system has none. */
export function tierForPercent(system: TierSystemLike, value: number): GradeTier | undefined {
  let found: { min: number; tier: GradeTier } | undefined
  for (const d of definitions(system)) {
    const tier = asTier(d.quality_tier)
    if (d.min_percent == null || tier === undefined) continue
    const min = Number(d.min_percent)
    if (Number.isNaN(min) || min > value) continue
    if (!found || min > found.min) found = { min, tier }
  }
  return found?.tier
}

export function deriveTier(system: TierSystemLike, grade: string): GradeTier {
  const cleaned = clean(grade ?? '')
  if (!cleaned) return 'below'
  const lower = cleaned.toLowerCase()
  const def = definitions(system).find(
    (d) => typeof d.grade === 'string' && d.grade.toLowerCase() === lower
  )
  if (def) return asTier(def.quality_tier) ?? 'below'
  if (system.scaleType === 'percentage') {
    const value = percentValue(cleaned)
    if (value !== null) return tierForPercent(system, value) ?? 'below'
  }
  return 'below'
}
