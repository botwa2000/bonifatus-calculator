import { describe, expect, it } from 'vitest'
import type { SettlementPackage } from '@/lib/db/queries/settlements'
import { settlementPackageLabel } from './settlement-label'

const tCalc = (key: string) => ({ semester1: '1. Halbjahr', semester2: '2. Halbjahr' })[key] ?? key

const base: SettlementPackage = {
  type: 'grade_period',
  id: 'x',
  label: 'English fallback',
  childId: 'c',
  childName: 'Maxim',
  itemCount: 1,
  totalPoints: 5,
  items: [],
}

describe('settlementPackageLabel', () => {
  it('localizes a monthly period', () => {
    const pkg = {
      ...base,
      periodUnit: 'monthly',
      periodStart: '2026-12-01',
      periodEnd: '2026-12-31',
    }
    expect(settlementPackageLabel(pkg, 'de', tCalc)).toBe('Dezember 2026')
    expect(settlementPackageLabel(pkg, 'en', tCalc)).toBe('December 2026')
  })

  it('localizes weekly and quarterly ranges', () => {
    const week = {
      ...base,
      periodUnit: 'weekly',
      periodStart: '2026-11-30',
      periodEnd: '2026-12-06',
    }
    expect(settlementPackageLabel(week, 'de', tCalc)).toMatch(/30\. Nov.*6\. Dez\.? 2026/)
    const q = {
      ...base,
      periodUnit: 'quarterly',
      periodStart: '2026-10-01',
      periodEnd: '2026-12-31',
    }
    expect(settlementPackageLabel(q, 'de', tCalc)).toMatch(/Okt.*Dez.*2026/)
  })

  it('builds a report card label from the term type, preferring a custom name', () => {
    const rc = {
      ...base,
      type: 'report_card' as const,
      schoolYear: '2025/26',
      termType: 'semester_2',
    }
    expect(settlementPackageLabel(rc, 'de', tCalc)).toBe('2025/26 · 2. Halbjahr')
    expect(settlementPackageLabel({ ...rc, termName: 'Zeugnis Juli' }, 'de', tCalc)).toBe(
      'Zeugnis Juli'
    )
  })

  it('falls back to the server label when structured fields are missing', () => {
    expect(settlementPackageLabel(base, 'de', tCalc)).toBe('English fallback')
  })
})
