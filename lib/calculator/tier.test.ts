import { describe, expect, it } from 'vitest'
import fixture from './__fixtures__/grading-systems.json'
import { deriveTier, percentValue } from './tier'
import { calculateBonus, type CalculatorInput } from './engine'

// The live grading systems (grading_systems on prod, Dec 2026, with migration 0031's
// min_percent bands). The app's test (mobile/test/grade_tier_test.dart) reads this file too.
type FixtureSystem = {
  code: string
  scaleType: string
  gradeDefinitions: Array<{ grade: string; quality_tier: string; min_percent?: number }>
}
const systems: FixtureSystem[] = fixture
const byCode = (code: string) => {
  const s = systems.find((x) => x.code === code)
  if (!s) throw new Error(`no system ${code}`)
  return s
}
const ca = byCode('CA_PERCENT')
const india = byCode('IN_PERCENT')
const percentSystems = systems.filter((s) => s.scaleType === 'percentage')

/** deriveTier as the engine had it before percentage bands (commit 3a15536). */
function previousDeriveTier(
  system: { gradeDefinitions: Array<{ grade?: string; quality_tier?: string }> },
  grade: string
) {
  const cleaned = grade.trim().replace(/^0+([1-9])/, '$1')
  const def = system.gradeDefinitions.find((g) => g.grade?.toLowerCase() === cleaned.toLowerCase())
  if (def?.quality_tier) return def.quality_tier
  return 'below'
}

describe('percentage scales score typed numbers by value band', () => {
  it('Canada (Ontario bands): boundary values', () => {
    expect(deriveTier(ca, '0')).toBe('below')
    expect(deriveTier(ca, '49')).toBe('below')
    expect(deriveTier(ca, '50')).toBe('below') // D, a pass but the lowest tier
    expect(deriveTier(ca, '85')).toBe('best')
    expect(deriveTier(ca, '100')).toBe('best')
  })

  it('Canada: the edges between tiers', () => {
    expect(deriveTier(ca, '59.9')).toBe('below')
    expect(deriveTier(ca, '60')).toBe('third')
    expect(deriveTier(ca, '69')).toBe('third')
    expect(deriveTier(ca, '70')).toBe('second')
    expect(deriveTier(ca, '79.5')).toBe('second')
    expect(deriveTier(ca, '80')).toBe('best')
  })

  it('India (CBSE bands): boundary values', () => {
    expect(deriveTier(india, '0')).toBe('below')
    expect(deriveTier(india, '49')).toBe('third') // C2 41–50
    expect(deriveTier(india, '50')).toBe('third')
    expect(deriveTier(india, '85')).toBe('best')
    expect(deriveTier(india, '100')).toBe('best')
  })

  it('India: the edges between tiers', () => {
    expect(deriveTier(india, '32')).toBe('below')
    expect(deriveTier(india, '33')).toBe('third')
    expect(deriveTier(india, '60')).toBe('third')
    expect(deriveTier(india, '61')).toBe('second')
    expect(deriveTier(india, '80')).toBe('second')
    expect(deriveTier(india, '81')).toBe('best')
  })

  it('accepts the forms canonicalGrade accepts', () => {
    expect(deriveTier(ca, '85 %')).toBe('best')
    expect(deriveTier(ca, '85%')).toBe('best')
    expect(deriveTier(ca, '85,5')).toBe('best')
    expect(deriveTier(ca, ' 085 ')).toBe('best')
  })

  it('a number outside 0–100 or no number has no band', () => {
    expect(deriveTier(ca, '101')).toBe('below')
    expect(deriveTier(ca, '-5')).toBe('below')
    expect(deriveTier(ca, 'abc')).toBe('below')
    expect(deriveTier(ca, '')).toBe('below')
    expect(percentValue('100.5')).toBeNull()
  })

  it("every percentage grade's own value lies in a band of its own tier", () => {
    for (const s of percentSystems) {
      for (const d of s.gradeDefinitions) {
        expect(deriveTier(s, String(d.min_percent)), `${s.code} ${d.grade}`).toBe(d.quality_tier)
      }
    }
  })

  it('letter grades on a percentage scale keep their tier', () => {
    for (const s of percentSystems) {
      for (const d of s.gradeDefinitions) {
        expect(deriveTier(s, d.grade)).toBe(d.quality_tier)
      }
    }
  })

  it('every percentage system has a band from 0', () => {
    for (const s of percentSystems) {
      expect(
        s.gradeDefinitions.some((d) => d.min_percent === 0),
        s.code
      ).toBe(true)
    }
  })
})

describe('regression: every other input scores exactly as before', () => {
  const inputs = (s: (typeof systems)[number]) => [
    ...s.gradeDefinitions.flatMap((d) => [d.grade, d.grade.toLowerCase(), ` ${d.grade} `]),
    ...['0', '00', '01', '1', '2', '5', '7', '10', '15', '20', '50', '85', '100'],
    ...['', 'x', 'A++', '1.5', '2,5', '-1', '101'],
  ]

  for (const s of systems) {
    it(`${s.code}: same tier as before for its grades and stray input`, () => {
      for (const g of inputs(s)) {
        const before = previousDeriveTier(s, g)
        const isBandedNumber = s.scaleType === 'percentage' && percentValue(g) !== null
        const isGradeName =
          before !== 'below' || s.gradeDefinitions.some((d) => d.grade === g.trim())
        if (isBandedNumber && !isGradeName) continue // the fix: covered above
        expect(deriveTier(s, g), `${s.code} "${g}"`).toBe(before)
      }
    })
  }
})

describe('engine', () => {
  const factors: CalculatorInput['factors'] = {
    defaults: [
      ['grade_tier', 'best', '2'],
      ['grade_tier', 'second', '1'],
      ['grade_tier', 'third', '0'],
      ['grade_tier', 'below', '-1'],
    ].map(([factorType, factorKey, factorValue], i) => ({
      id: String(i),
      factorType,
      factorKey,
      factorValue,
      description: null,
      createdAt: null,
      updatedAt: null,
    })) as unknown as CalculatorInput['factors']['defaults'],
  }
  const run = (system: (typeof systems)[number], grades: string[]) =>
    calculateBonus({
      gradingSystem: system as unknown as CalculatorInput['gradingSystem'],
      factors,
      classLevel: 7,
      termType: 'semester_2',
      subjects: grades.map((grade, i) => ({ subjectId: String(i), grade })),
    })

  it('85 % on the Canadian scale earns the best-tier bonus, not a penalty', () => {
    const r = run(ca, ['85'])
    expect(r.breakdown[0].tier).toBe('best')
    expect(r.breakdown[0].bonus).toBe(14) // class 7 × term 1 × best 2
    expect(r.breakdown[0].normalized).toBe(85)
  })

  it('a mixed Indian report card', () => {
    const r = run(india, ['95', '72', '45', '20', 'A2'])
    expect(r.breakdown.map((b) => b.tier)).toEqual(['best', 'second', 'third', 'below', 'best'])
    expect(r.total).toBe(7 * (2 + 1 + 0 - 1 + 2))
  })
})
