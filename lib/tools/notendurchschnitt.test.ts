import { describe, expect, it } from 'vitest'
import {
  bavariaEligibility,
  calculateAverage,
  GRADE_MARKS,
  markValue,
  subjectGrade,
  tendencyStep,
  truncate2,
} from './notendurchschnitt'

describe('tendencies', () => {
  it('resolves + and − with the chosen step; + is better', () => {
    const third = tendencyStep('third')
    expect(markValue('2+', third)).toBeCloseTo(5 / 3)
    expect(markValue('2-', third)).toBeCloseTo(7 / 3)
    expect(markValue('2', third)).toBe(2)
    expect(markValue('3-', tendencyStep('quarter'))).toBe(3.25)
    expect(markValue('1+', tendencyStep('point3'))).toBeCloseTo(0.7)
    expect(markValue('6', third)).toBe(6)
  })

  it('matches the Oberstufe key with ⅓: 2+ / 2 / 2− = 12 / 11 / 10 points via (17 − P) / 3', () => {
    const third = tendencyStep('third')
    expect(markValue('2+', third)).toBeCloseTo((17 - 12) / 3)
    expect(markValue('2-', third)).toBeCloseTo((17 - 10) / 3)
    expect(markValue('1+', third)).toBeCloseTo((17 - 15) / 3)
  })

  it('offers 16 marks from 1+ to 6, every one a valid grade', () => {
    expect(GRADE_MARKS).toHaveLength(16)
    const avg = calculateAverage(
      GRADE_MARKS.map((m) => ({ name: m, grade: markValue(m, tendencyStep('third')), weight: 1 }))
    )
    expect(avg.counted).toBe(16)
  })
})

describe('subjectGrade (written and oral)', () => {
  it('weights the two averages', () => {
    // written 2 and 3 → 2.5; oral 1 → 1; 2 : 1 → 2.5·⅔ + 1·⅓ = 2
    const r = subjectGrade([2, 3], [1], 2 / 3)
    expect(r.written).toBe(2.5)
    expect(r.oral).toBe(1)
    expect(r.exact).toBeCloseTo(2)
    expect(r.basis).toBe('both')
  })

  it('falls back to the one area that has grades', () => {
    expect(subjectGrade([], [2, 3], 0.5)).toMatchObject({ exact: 2.5, basis: 'oral' })
    expect(subjectGrade([], [], 0.5)).toMatchObject({ exact: null, basis: 'none' })
  })
})

describe('calculateAverage', () => {
  it('averages entered grades and ignores empty or invalid ones', () => {
    const r = calculateAverage([
      { name: 'Deutsch', grade: 2, weight: 1 },
      { name: 'Mathe', grade: 3, weight: 1 },
      { name: 'Englisch', grade: 1, weight: 1 },
      { name: 'Sport', grade: null, weight: 1 },
      { name: 'Kunst', grade: 7, weight: 1 },
    ])
    expect(r.exact).toBe(2)
    expect(r.counted).toBe(3)
  })

  it('weights subjects', () => {
    const r = calculateAverage([
      { name: 'Deutsch', grade: 2, weight: 2 },
      { name: 'Mathe', grade: 3, weight: 2 },
      { name: 'Englisch', grade: 2, weight: 1 },
      { name: 'Sport', grade: 1, weight: 1 },
    ])
    expect(r.exact).toBeCloseTo(13 / 6)
    expect(r.truncated).toBe(2.16)
  })

  it('returns nulls when nothing is entered', () => {
    expect(calculateAverage([{ name: 'Deutsch', grade: null, weight: 1 }]).exact).toBeNull()
  })
})

describe('truncate2 and the Bavarian thresholds', () => {
  it('cuts off instead of rounding, as the Grundschulordnung values 2,33 and 2,66 imply', () => {
    expect(truncate2(7 / 3)).toBe(2.33)
    expect(truncate2(8 / 3)).toBe(2.66)
    expect(truncate2(2)).toBe(2)
    expect(truncate2(0.29 * 10)).toBe(2.9)
  })

  it('classifies the three-subject average', () => {
    expect(bavariaEligibility(truncate2((2 + 2 + 3) / 3))).toBe('gymnasium')
    expect(bavariaEligibility(truncate2((2 + 3 + 3) / 3))).toBe('realschule')
    expect(bavariaEligibility(truncate2((3 + 3 + 3) / 3))).toBe('none')
  })
})
