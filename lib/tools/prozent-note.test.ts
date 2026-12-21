import { describe, expect, it } from 'vitest'
import {
  abiturMark,
  abiturPoints,
  customGrade,
  EXAMPLE_CUSTOM_KEY,
  ihkGrade,
  isValidCustomKey,
  percentOf,
} from './prozent-note'

describe('percentOf', () => {
  it('turns achieved of maximum into a share', () => {
    expect(percentOf(17, 20)).toBe(85)
    expect(percentOf(0, 20)).toBe(0)
    expect(percentOf(21, 20)).toBeNull()
    expect(percentOf(5, 0)).toBeNull()
  })
})

describe('KMK Anlage 1 (Abitur)', () => {
  it('maps each minimum share to its Notenpunkte', () => {
    expect(abiturPoints(100)).toBe(15)
    expect(abiturPoints(95)).toBe(15)
    expect(abiturPoints(94.9)).toBe(14)
    expect(abiturPoints(85)).toBe(13)
    expect(abiturPoints(45)).toBe(5)
    expect(abiturPoints(44.9)).toBe(4)
    expect(abiturPoints(33)).toBe(3)
    expect(abiturPoints(20)).toBe(1)
    expect(abiturPoints(19.9)).toBe(0)
  })

  it('does not lose a point to float noise (17 of 20 = 85 %)', () => {
    expect(abiturPoints(percentOf(17, 20) as number)).toBe(13)
    expect(abiturPoints(percentOf(57, 60) as number)).toBe(15)
  })

  it('names the grade with tendency', () => {
    expect(abiturMark(13)).toBe('1−')
    expect(abiturMark(5)).toBe('4')
  })
})

describe('IHK key', () => {
  it('uses whole-point boundaries', () => {
    expect(ihkGrade(100)).toBe(1)
    expect(ihkGrade(92)).toBe(1)
    expect(ihkGrade(91.6)).toBe(2)
    expect(ihkGrade(81)).toBe(2)
    expect(ihkGrade(67)).toBe(3)
    expect(ihkGrade(50)).toBe(4)
    expect(ihkGrade(49)).toBe(5)
    expect(ihkGrade(30)).toBe(5)
    expect(ihkGrade(29)).toBe(6)
    expect(ihkGrade(0)).toBe(6)
  })
})

describe('custom key', () => {
  it('accepts only falling minimums for grades 1–5', () => {
    expect(isValidCustomKey(EXAMPLE_CUSTOM_KEY)).toBe(true)
    expect(isValidCustomKey([90, 80, 80, 50, 20])).toBe(false)
    expect(isValidCustomKey([90, 80, 70, 50])).toBe(false)
    expect(isValidCustomKey([90, 80, null, 50, 20])).toBe(false)
  })

  it('grades against the key', () => {
    expect(customGrade(87.5, EXAMPLE_CUSTOM_KEY)).toBe(1)
    expect(customGrade(87.4, EXAMPLE_CUSTOM_KEY)).toBe(2)
    expect(customGrade(50, EXAMPLE_CUSTOM_KEY)).toBe(4)
    expect(customGrade(24, EXAMPLE_CUSTOM_KEY)).toBe(6)
    expect(customGrade(50, [90, 80, 80, 50, 20])).toBeNull()
  })
})
