import { describe, expect, it } from 'vitest'
import { canonicalGrade, canonicalSubjectGrades } from './grade-validation'

const defs = (...grades: string[]) => grades.map((grade) => ({ grade }))

// Shapes of the live grading systems (grading_systems, Dec 2026).
const de16 = {
  scaleType: 'numeric',
  gradeDefinitions: defs(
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
    '6'
  ),
}
const ch = { scaleType: 'numeric', gradeDefinitions: defs('6', '5.5', '5', '4.5', '4', '1') }
const usLetter = { scaleType: 'letter', gradeDefinitions: defs('A+', 'A', 'A-', 'B', 'F') }
const caPercent = { scaleType: 'percentage', gradeDefinitions: defs('A+', 'A', 'B', 'F') }
const gym = { scaleType: 'numeric', gradeDefinitions: defs('15', '10', '1', '0') }

describe('canonicalGrade', () => {
  it('accepts the grades of the system', () => {
    expect(canonicalGrade(de16, '1')).toBe('1')
    expect(canonicalGrade(de16, '2+')).toBe('2+')
    expect(canonicalGrade(de16, '5-')).toBe('5-')
    expect(canonicalGrade(gym, '0')).toBe('0')
    expect(canonicalGrade(gym, '15')).toBe('15')
  })

  it('returns the spelling of the system', () => {
    expect(canonicalGrade(usLetter, 'a-')).toBe('A-')
    expect(canonicalGrade(de16, ' 03 ')).toBe('3')
    expect(canonicalGrade(ch, '5,5')).toBe('5.5')
  })

  it('rejects values that are no grade of the system', () => {
    expect(canonicalGrade(de16, 'A')).toBeNull()
    expect(canonicalGrade(de16, '7')).toBeNull()
    expect(canonicalGrade(de16, '0')).toBeNull()
    expect(canonicalGrade(de16, '2.5')).toBeNull()
    expect(canonicalGrade(de16, '')).toBeNull()
    expect(canonicalGrade(de16, '   ')).toBeNull()
    expect(canonicalGrade(usLetter, '1')).toBeNull()
    expect(canonicalGrade(usLetter, 'E')).toBeNull()
    expect(canonicalGrade(ch, '5.25')).toBeNull()
    expect(canonicalGrade(gym, '16')).toBeNull()
    expect(canonicalGrade(gym, '00')).toBeNull()
  })

  it('takes percentages from 0 to 100 on a percentage scale', () => {
    expect(canonicalGrade(caPercent, 'A')).toBe('A')
    expect(canonicalGrade(caPercent, '87')).toBe('87')
    expect(canonicalGrade(caPercent, '87,5')).toBe('87.5')
    expect(canonicalGrade(caPercent, '87 %')).toBe('87')
    expect(canonicalGrade(caPercent, '0')).toBe('0')
    expect(canonicalGrade(caPercent, '100')).toBe('100')
    expect(canonicalGrade(caPercent, '101')).toBeNull()
    expect(canonicalGrade(caPercent, '-5')).toBeNull()
    expect(canonicalGrade(caPercent, 'Z')).toBeNull()
  })

  it('takes no percentages on other scales', () => {
    expect(canonicalGrade(usLetter, '87')).toBeNull()
  })

  it('takes a number in range for a system without a grade list', () => {
    const plain = { scaleType: 'numeric', gradeDefinitions: [], minValue: 1, maxValue: 6 }
    expect(canonicalGrade(plain, '3')).toBe('3')
    expect(canonicalGrade(plain, '2,5')).toBe('2.5')
    expect(canonicalGrade(plain, '7')).toBeNull()
    expect(canonicalGrade(plain, 'A')).toBeNull()
    expect(canonicalGrade({ scaleType: 'numeric', gradeDefinitions: null }, '1')).toBeNull()
  })
})

describe('canonicalSubjectGrades', () => {
  const subjects = [
    { subjectId: 'math', grade: '1' },
    { subjectId: 'art', grade: 'a' },
  ]

  it('canonicalises valid grades and lists invalid ones', () => {
    const r = canonicalSubjectGrades(de16, subjects)
    expect(r.invalid).toEqual(['a'])
    expect(
      canonicalSubjectGrades(usLetter, [{ subjectId: 'art', grade: 'b' }]).subjects[0].grade
    ).toBe('B')
  })

  it('lets an already stored grade through unchanged', () => {
    const keep = new Map([['art', 'a']])
    const r = canonicalSubjectGrades(de16, subjects, keep)
    expect(r.invalid).toEqual([])
    expect(r.subjects[1].grade).toBe('a')
  })

  it('still rejects a changed grade of a stored subject', () => {
    const keep = new Map([['art', 'B']])
    expect(canonicalSubjectGrades(de16, subjects, keep).invalid).toEqual(['a'])
  })
})
