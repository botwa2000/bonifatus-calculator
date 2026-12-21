import { describe, expect, it } from 'vitest'
import {
  abiturNote,
  abiturResult,
  blockI,
  blockII,
  examResult,
  minTotalFor,
  neededForTarget,
  noteFromAveragePoints,
  noteTable,
  roundHalfUp,
} from './abitur'

// KMK Oberstufenvereinbarung (i. d. F. vom 06.06.2024), Anlage 4, copied row by row.
const ANLAGE_4: [number, number, number][] = [
  [900, 823, 1.0],
  [822, 805, 1.1],
  [804, 787, 1.2],
  [786, 769, 1.3],
  [768, 751, 1.4],
  [750, 733, 1.5],
  [732, 715, 1.6],
  [714, 697, 1.7],
  [696, 679, 1.8],
  [678, 661, 1.9],
  [660, 643, 2.0],
  [642, 625, 2.1],
  [624, 607, 2.2],
  [606, 589, 2.3],
  [588, 571, 2.4],
  [570, 553, 2.5],
  [552, 535, 2.6],
  [534, 517, 2.7],
  [516, 499, 2.8],
  [498, 481, 2.9],
  [480, 463, 3.0],
  [462, 445, 3.1],
  [444, 427, 3.2],
  [426, 409, 3.3],
  [408, 391, 3.4],
  [390, 373, 3.5],
  [372, 355, 3.6],
  [354, 337, 3.7],
  [336, 319, 3.8],
  [318, 301, 3.9],
  [300, 300, 4.0],
]

describe('abiturNote matches KMK Anlage 4 for every total', () => {
  it.each(ANLAGE_4)('%i–%i points → %f', (to, from, note) => {
    for (let e = from; e <= to; e++) expect(abiturNote(e)).toBe(note)
  })

  it('gives no note below 300 points', () => {
    expect(abiturNote(299)).toBeNull()
  })

  it('builds the same table', () => {
    expect(noteTable().map((r) => [r.to, r.from, r.note])).toEqual(ANLAGE_4)
  })

  it('finds the lowest total per note', () => {
    expect(minTotalFor(1.0)).toBe(823)
    expect(minTotalFor(2.0)).toBe(643)
    expect(minTotalFor(4.0)).toBe(300)
  })
})

describe('Anlage 3: Block I and Block II', () => {
  it('rounds half up', () => {
    expect(roundHalfUp(409.5)).toBe(410)
    expect(roundHalfUp(409.49)).toBe(409)
  })

  it('computes Block I as P / S · 40', () => {
    // BW Leitfaden Abitur 2028: 40 · 452 / 48 = 376.67 → 377
    expect(blockI(452, 48)).toBe(377)
    expect(blockI(600, 40)).toBe(600)
    expect(blockI(10, 0)).toBeNull()
    expect(blockI(800, 40)).toBeNull() // more than 15 points per result
  })

  it('combines written and additional oral exam 2 : 1 (Anlage 2), not rounded', () => {
    expect(examResult(10, 13)).toBe(11)
    expect(examResult(10, 11)).toBeCloseTo(31 / 3)
    expect(examResult(12)).toBe(12)
    expect(examResult(16)).toBeNull()
  })

  it('weights 4 exams × 5 and 5 exams × 4, rounding each product', () => {
    expect(blockII([15, 15, 15, 15], 4)).toBe(300)
    expect(blockII([15, 15, 15, 15, 15], 5)).toBe(300)
    // 31/3 · 4 = 41.33 → 41
    expect(blockII([31 / 3, 10, 10, 10, 10], 5)).toBe(41 + 160)
    expect(blockII([10, null, 10, null], 4)).toBe(100)
  })
})

describe('result and minimums', () => {
  it('flags missing minimums instead of giving a note', () => {
    expect(abiturResult(190, 150).missing).toEqual(['blockI'])
    expect(abiturResult(190, 150).note).toBeNull()
    expect(abiturResult(450, 90).missing).toEqual(['blockII'])
    expect(abiturResult(450, 200).note).toBe(2.0)
    expect(abiturResult(400, 188).note).toBe(2.4)
  })

  it('works out what the exams must bring', () => {
    // 1,0 needs 823; with 600 in Block I: 223 in Block II = 11.15 points per exam (5 × 4)
    expect(neededForTarget(600, 1.0, 5)).toEqual({ blockII: 223, perExam: 11.15 })
    expect(neededForTarget(450, 1.0, 5)).toBe('impossible')
    // the Block II minimum still applies
    expect(neededForTarget(600, 4.0, 4)).toEqual({ blockII: 100, perExam: 5 })
  })
})

describe('points average → grade', () => {
  it('is consistent with Anlage 4 (E = 60 · p)', () => {
    expect(noteFromAveragePoints(15)).toBe(1.0)
    expect(noteFromAveragePoints(11)).toBe(2.0)
    expect(noteFromAveragePoints(11.4)).toBe(1.8)
    expect(noteFromAveragePoints(5)).toBe(4.0)
    expect(noteFromAveragePoints(0)).toBe(6.0)
    expect(noteFromAveragePoints(11.6)).toBe(1.8)
    for (let p = 5; p <= 15; p += 0.1) {
      expect(noteFromAveragePoints(p)).toBe(abiturNote(Math.round(p * 60 * 1e6) / 1e6))
    }
  })
})
