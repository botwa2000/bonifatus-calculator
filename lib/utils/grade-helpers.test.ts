import { describe, expect, it } from 'vitest'
import { abiturNote } from '@/lib/tools/abitur'
import { convertPoints15ToGrade6, formatSecondaryAverage } from './grade-helpers'

// abiturNote is checked row by row against KMK Anlage 4 in lib/tools/abitur.test.ts.
describe('convertPoints15ToGrade6 follows the KMK table (cut off, not rounded)', () => {
  it('matches Anlage 4 for every total from 300 to 900 (average = E / 60)', () => {
    for (let e = 300; e <= 900; e++) {
      expect(convertPoints15ToGrade6(e / 60)).toBe(abiturNote(e))
    }
  })

  it('cuts off instead of rounding', () => {
    expect(convertPoints15ToGrade6(11.4)).toBe(1.8) // rounding gave 1.9
    expect(convertPoints15ToGrade6(10.5)).toBe(2.1) // rounding gave 2.2
    expect(convertPoints15ToGrade6(11.6)).toBe(1.8)
  })

  it('keeps the ends of the scale', () => {
    expect(convertPoints15ToGrade6(15)).toBe(1.0)
    expect(convertPoints15ToGrade6(0)).toBe(6.0)
    expect(convertPoints15ToGrade6(-1)).toBe(6.0)
    expect(convertPoints15ToGrade6(1)).toBe(5.3)
  })

  it('formats the secondary average', () => {
    expect(formatSecondaryAverage('DE_GYMNASIUM', 11.4)).toBe('(≈ 1.8)')
    expect(formatSecondaryAverage('DE_1_6', 2)).toBeNull()
  })
})
