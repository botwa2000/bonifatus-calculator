import type { SettlementPackage } from '@/lib/db/queries/settlements'
import { formatTermType } from '@/lib/format-term-type'

/** Parse a "YYYY-MM-DD" date as a local calendar day (no UTC shift). */
function parseDay(value: string | undefined): Date | null {
  const m = value?.match(/^(\d{4})-(\d{2})-(\d{2})/)
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null
}

/**
 * The package's title in the page's language. The server's `label` is an
 * English fallback, used only when the structured fields are missing.
 */
export function settlementPackageLabel(
  pkg: SettlementPackage,
  locale: string,
  tCalc: (key: string) => string
): string {
  if (pkg.type === 'report_card') {
    if (pkg.termName) return pkg.termName
    if (!pkg.termType || !pkg.schoolYear) return pkg.label
    return `${pkg.schoolYear} · ${formatTermType(pkg.termType, tCalc)}`
  }

  const start = parseDay(pkg.periodStart)
  const end = parseDay(pkg.periodEnd)
  if (!start || !end) return pkg.label

  switch (pkg.periodUnit) {
    case 'monthly':
      return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(start)
    case 'quarterly':
      return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).formatRange(
        start,
        end
      )
    case 'weekly':
      return new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).formatRange(start, end)
    default:
      return pkg.label
  }
}
