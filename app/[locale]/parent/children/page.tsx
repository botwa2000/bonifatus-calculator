'use client'

import { useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { useLocale } from 'next-intl'
import { resolveLocalized } from '@/lib/i18n'
import { formatTermType } from '@/lib/format-term-type'
import { bonusColorClass } from '@/lib/utils/grade-helpers'
import { formatInviteCode } from '@/lib/connections/invite-code'

const QRCode = dynamic(() => import('qrcode.react').then((mod) => mod.QRCodeSVG), { ssr: false })

type Connection = {
  id: string
  parentId: string
  childId: string
  invitationStatus: string
  invitedAt: string
  respondedAt?: string | null
  child?: {
    id: string
    fullName: string
    role?: string
    schoolName?: string | null
    schoolTown?: string | null
    email?: string | null
  }
}

type Invite = {
  id: string
  code: string
  status: string
  expiresAt: string
  createdAt?: string
  childId?: string | null
}

type ChildGradeSummary = {
  savedTerms: number
  totalBonus: number
  lastUpdated?: string
}

type TermPreview = {
  id: string
  school_year: string
  term_type: string
  term_name?: string | null
  total_bonus_points: number
  created_at: string
  subject_count: number
  class_level: number
  subject_grades: Array<{
    id: string
    grade_value: string | null
    grade_numeric: number | null
    grade_normalized_100: number | null
    grade_quality_tier: string | null
    subject_weight: number | null
    bonus_points: number | null
    subjects?: { name?: string | Record<string, string> | null } | null
  }>
}

type GradesChild = {
  relationshipId: string
  child?: { id: string; fullName?: string | null }
  terms: Array<{
    id: string
    school_year: string
    term_type: string
    term_name?: string | null
    total_bonus_points: number | null
    created_at: string
    subject_grades?: Array<unknown>
  }>
}

type GradesResponse = {
  success: boolean
  children?: GradesChild[]
  error?: string
}

export default function ParentChildrenPage() {
  const t = useTranslations('parent')
  const tc = useTranslations('common')
  const tCalc = useTranslations('calculator')
  const locale = useLocale()

  const [connections, setConnections] = useState<Connection[]>([])
  const [invites, setInvites] = useState<Invite[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [activeCode, setActiveCode] = useState<Invite | null>(null)
  const [removingId, setRemovingId] = useState<string | null>(null)
  const [revokingId, setRevokingId] = useState<string | null>(null)
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [gradeSummaries, setGradeSummaries] = useState<Record<string, ChildGradeSummary>>({})
  const [gradePreviews, setGradePreviews] = useState<Record<string, TermPreview[]>>({})
  const [pendingPoints, setPendingPoints] = useState<Record<string, number>>({})
  const [gradesLoaded, setGradesLoaded] = useState(false)
  const [expandedTerm, setExpandedTerm] = useState<Record<string, string | null>>({})

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 15000)
    return () => clearInterval(timer)
  }, [])

  const activeInvites = useMemo(
    () => invites.filter((i) => i.status === 'pending' && new Date(i.expiresAt).getTime() > nowMs),
    [invites, nowMs]
  )

  const loadConnections = async () => {
    setLoading(true)
    setGradesLoaded(false)
    setError(null)
    try {
      const [connRes, gradesRes, unsettledRes] = await Promise.all([
        fetch('/api/connections/list'),
        fetch('/api/parent/children/grades'),
        fetch('/api/parent/children/unsettled-grades'),
      ])
      const [connJson, gradesJson, unsettledJson] = await Promise.all([
        connRes.json(),
        gradesRes.json() as Promise<GradesResponse>,
        unsettledRes.json(),
      ])

      if (!connRes.ok || !connJson.success) {
        throw new Error(connJson.error || 'Failed to load connections')
      }
      setConnections(connJson.asParent || [])
      setInvites(connJson.invites || [])
      const newestPending = (connJson.invites || []).find(
        (i: Invite) => i.status === 'pending' && new Date(i.expiresAt) > new Date()
      )
      setActiveCode(newestPending || null)

      if (gradesRes.ok && (gradesJson as GradesResponse).success) {
        const summaries: Record<string, ChildGradeSummary> = {}
        const previews: Record<string, TermPreview[]> = {}
        ;((gradesJson as GradesResponse).children || []).forEach((child: GradesChild) => {
          const terms = child.terms || []
          const totalBonus = terms.reduce(
            (acc: number, term) => acc + (Number(term.total_bonus_points) || 0),
            0
          )
          const lastUpdated = terms
            .map((t) => t.created_at)
            .filter(Boolean)
            .sort()
            .pop()
          const childKey = child.child?.id || child.relationshipId
          summaries[childKey] = {
            savedTerms: terms.length,
            totalBonus,
            lastUpdated,
          }
          previews[childKey] = terms
            .slice()
            .sort(
              (a, b) =>
                new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
            )
            .slice(0, 3)
            .map((t) => ({
              id: t.id,
              school_year: t.school_year,
              term_type: t.term_type,
              term_name: t.term_name,
              total_bonus_points: Number(t.total_bonus_points ?? 0),
              created_at: t.created_at,
              subject_count: (t.subject_grades || []).length,
              class_level: Number((t as Record<string, unknown>).class_level ?? 0),
              subject_grades: (t.subject_grades || []) as TermPreview['subject_grades'],
            }))
        })
        setGradeSummaries(summaries)
        setGradePreviews(previews)
      }

      // Compute pending (unsettled) points per child from both calc and quick grades
      if (unsettledRes.ok && unsettledJson?.success) {
        const pending: Record<string, number> = {}
        for (const child of unsettledJson.children || []) {
          pending[child.childId] = (child.grades || []).reduce(
            (sum: number, g: { bonusPoints: number }) => sum + (Number(g.bonusPoints) || 0),
            0
          )
        }
        setPendingPoints(pending)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load connections')
    } finally {
      setLoading(false)
      setGradesLoaded(true)
    }
  }

  useEffect(() => {
    loadConnections()
  }, [])

  /** Returns the live invite, or with `replace` revokes it and issues a new one. */
  const handleCreateInvite = async (replace = false) => {
    setCreating(true)
    setError(null)
    setMessage(null)
    try {
      const res = await fetch('/api/connections/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ replace }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error('create failed')
      setActiveCode(data.invite)
      setInvites((prev) => [
        data.invite,
        ...prev
          .filter((i) => i.id !== data.invite.id)
          .map((i) => (replace && i.status === 'pending' ? { ...i, status: 'cancelled' } : i)),
      ])
      if (!data.reused) setMessage(t('newInviteGenerated'))
    } catch {
      setError(t('inviteFailed'))
    } finally {
      setCreating(false)
    }
  }

  const handleRevoke = async (inviteId: string) => {
    setRevokingId(inviteId)
    setError(null)
    setMessage(null)
    try {
      const res = await fetch('/api/connections/invite/revoke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inviteId }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error('revoke failed')
      setInvites((prev) => prev.map((i) => (i.id === inviteId ? { ...i, status: 'cancelled' } : i)))
      setActiveCode((cur) => (cur?.id === inviteId ? null : cur))
      setMessage(t('inviteRevoked'))
    } catch {
      setError(t('revokeFailed'))
    } finally {
      setRevokingId(null)
    }
  }

  const handleRemove = async (relationshipId: string) => {
    setRemovingId(relationshipId)
    setError(null)
    setMessage(null)
    try {
      const res = await fetch('/api/connections/remove', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ relationshipId }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to remove connection')
      }
      setConnections((prev) => prev.filter((c) => c.id !== relationshipId))
      setMessage(t('connectionRemoved'))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove connection')
    } finally {
      setRemovingId(null)
    }
  }

  const hasConnections = connections.length > 0

  const formatDate = (value?: string | null) => {
    if (!value) return '-'
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) return '-'
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const weightedAverage = (subjects: TermPreview['subject_grades']) => {
    if (!subjects.length) return 0
    let totalWeight = 0
    let totalScore = 0
    subjects.forEach((sg) => {
      const weight = Number(sg.subject_weight ?? 1)
      // Use grade_numeric (native scale) to avoid round-trip error through non-linear normalized_100
      const score =
        sg.grade_numeric != null ? Number(sg.grade_numeric) : Number(sg.grade_normalized_100 ?? 0)
      totalWeight += weight
      totalScore += score * weight
    })
    if (totalWeight === 0) return 0
    return totalScore / totalWeight
  }

  const sortSubjects = (subjects: TermPreview['subject_grades']) =>
    [...subjects].sort((a, b) => {
      const nameA = resolveLocalized(a.subjects?.name, locale) || ''
      const nameB = resolveLocalized(b.subjects?.name, locale) || ''
      return nameA.localeCompare(nameB)
    })

  const TIER_META: Record<string, { label: string; color: string; dot: string }> = {
    best: {
      label: t('tierBest'),
      color: 'text-green-600 dark:text-green-400',
      dot: 'bg-green-500',
    },
    second: {
      label: t('tierSecond'),
      color: 'text-indigo-600 dark:text-indigo-400',
      dot: 'bg-indigo-500',
    },
    third: {
      label: t('tierThird'),
      color: 'text-amber-600 dark:text-amber-400',
      dot: 'bg-amber-500',
    },
    below: { label: t('tierBelow'), color: 'text-red-600 dark:text-red-400', dot: 'bg-red-500' },
  }
  const TIER_ORDER = ['best', 'second', 'third', 'below']

  function buildTermStats(term: TermPreview) {
    const byTier: Record<string, { count: number; totalBonus: number; bonusEach: number }> = {}
    for (const sg of term.subject_grades) {
      const tier = sg.grade_quality_tier || 'below'
      const bonus = Number(sg.bonus_points ?? 0)
      if (!byTier[tier]) byTier[tier] = { count: 0, totalBonus: 0, bonusEach: bonus }
      byTier[tier].count++
      byTier[tier].totalBonus += bonus
      // bonusEach = representative per-subject bonus for uniform-weight tiers
      byTier[tier].bonusEach = byTier[tier].totalBonus / byTier[tier].count
    }
    return byTier
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
          {t('connectedChildren')}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-300">{t('childrenPageDesc')}</p>
      </header>

      {error && (
        <div className="rounded-xl border border-error-200 bg-error-50 text-error-700 px-4 py-3">
          {error}
        </div>
      )}
      {message && (
        <div className="rounded-xl border border-success-200 bg-success-50 text-success-700 px-4 py-3">
          {message}
        </div>
      )}

      <div className="grid lg:grid-cols-[7fr_4fr] gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                {t('connectedChildren')}
              </h2>
              <button
                onClick={loadConnections}
                className="text-sm font-semibold text-primary-600 dark:text-primary-300 hover:underline"
              >
                {tc('refresh')}
              </button>
            </div>
            {loading ? (
              <p className="text-sm text-neutral-500">{tc('loading')}</p>
            ) : !hasConnections ? (
              <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900/60 px-4 py-6 space-y-3 text-center">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{t('noChildren')}</p>
                <button
                  onClick={() => handleCreateInvite(false)}
                  disabled={creating}
                  className="inline-flex justify-center rounded-lg bg-gradient-to-r from-primary-600 to-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-button disabled:opacity-60"
                >
                  {creating ? t('generating') : t('generateInvite')}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {connections.map((connection) => {
                  const savedTerms =
                    gradesLoaded && gradeSummaries[connection.childId]
                      ? gradeSummaries[connection.childId].savedTerms
                      : '-'
                  const pendingBonus =
                    gradesLoaded && pendingPoints[connection.childId] !== undefined
                      ? Number(pendingPoints[connection.childId] || 0).toFixed(2)
                      : '-'
                  const lastUpdated =
                    gradesLoaded && gradeSummaries[connection.childId]
                      ? formatDate(gradeSummaries[connection.childId].lastUpdated)
                      : '-'

                  return (
                    <div
                      key={connection.id}
                      className="rounded-2xl border border-neutral-100 dark:border-neutral-800 px-4 py-4 bg-neutral-50/80 dark:bg-neutral-900/70"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-1 flex-1">
                              <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                                {connection.child?.fullName || t('child')}
                              </p>
                              {(connection.child?.schoolTown || connection.child?.schoolName) && (
                                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                                  {[connection.child.schoolTown, connection.child.schoolName]
                                    .filter(Boolean)
                                    .join(' · ')}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-3 text-xs text-neutral-600 dark:text-neutral-400">
                                <span className="font-semibold text-primary-600 dark:text-primary-300">
                                  {connection.invitationStatus || t('statusAccepted')}
                                </span>
                                <span>
                                  {t('connectedSince', {
                                    date: formatDate(
                                      connection.respondedAt || connection.invitedAt
                                    ),
                                  })}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 text-xs">
                                <span className="rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-200 px-2 py-1">
                                  {t('savedResultsCount', { count: savedTerms })}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-1 ${(pendingPoints[connection.childId] ?? 0) > 0 ? 'bg-green-50 text-green-700 dark:bg-green-900/40 dark:text-green-200' : 'bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200'}`}
                                >
                                  {t('pendingBonus', {
                                    value: pendingBonus,
                                    count: pendingPoints[connection.childId] ?? 0,
                                  })}
                                </span>
                                <span className="rounded-full bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 px-2 py-1">
                                  {t('updated', { date: lastUpdated })}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleRemove(connection.id)}
                              disabled={removingId === connection.id}
                              className="shrink-0 px-3 py-1.5 rounded-lg border border-error-200 dark:border-error-800 text-sm font-semibold text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors disabled:opacity-50"
                            >
                              {removingId === connection.id ? '...' : t('breakConnection')}
                            </button>
                          </div>

                          <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950/60 p-3 space-y-2">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                                {t('savedResults')}
                              </p>
                            </div>
                            {!gradesLoaded ? (
                              <p className="text-xs text-neutral-500">{t('loadingSavedResults')}</p>
                            ) : (gradePreviews[connection.childId] || []).length === 0 ? (
                              <p className="text-xs text-neutral-500">{t('noSavedResults')}</p>
                            ) : (
                              <div className="space-y-2">
                                {(gradePreviews[connection.childId] || []).map((term) => {
                                  const isOpen = expandedTerm[connection.childId] === term.id
                                  const subjects = sortSubjects(term.subject_grades)
                                  const avg = weightedAverage(subjects)
                                  return (
                                    <div
                                      key={term.id}
                                      className="rounded-md border border-neutral-100 dark:border-neutral-800 px-3 py-2 text-xs space-y-1 bg-neutral-50/60 dark:bg-neutral-900/60"
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <div className="space-y-0.5">
                                          <p className="font-semibold text-neutral-900 dark:text-white">
                                            {term.school_year} ·{' '}
                                            {formatTermType(term.term_type, tCalc)}
                                            {term.term_name ? ` · ${term.term_name}` : ''}
                                          </p>
                                          <p className="text-neutral-500">
                                            {t('subjects', { count: term.subject_count })} ·{' '}
                                            {t('avg', { value: avg.toFixed(2) })} ·{' '}
                                            {t('bonusLabel', {
                                              value: term.total_bonus_points.toFixed(2),
                                            })}
                                          </p>
                                        </div>
                                        <button
                                          onClick={() =>
                                            setExpandedTerm((prev) => ({
                                              ...prev,
                                              [connection.childId]: isOpen ? null : term.id,
                                            }))
                                          }
                                          className="text-xs font-semibold text-primary-600 dark:text-primary-300"
                                        >
                                          {isOpen ? tc('hide') : tc('view')}
                                        </button>
                                      </div>
                                      {isOpen && (
                                        <div className="space-y-1.5 pt-1">
                                          {/* Grade stats + bonus breakdown */}
                                          {subjects.length > 0 &&
                                            (() => {
                                              const stats = buildTermStats(term)
                                              return (
                                                <div className="rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 px-3 py-2 space-y-1.5 text-[11px]">
                                                  <p className="font-semibold text-neutral-700 dark:text-neutral-300 text-xs">
                                                    {t('gradeBreakdown', {
                                                      level: term.class_level,
                                                    })}
                                                  </p>
                                                  <div className="space-y-1">
                                                    {TIER_ORDER.filter((tier) => stats[tier]).map(
                                                      (tier) => {
                                                        const s = stats[tier]
                                                        const meta = TIER_META[tier]
                                                        return (
                                                          <div
                                                            key={tier}
                                                            className="flex items-center justify-between gap-2"
                                                          >
                                                            <div className="flex items-center gap-1.5">
                                                              <span
                                                                className={`w-2 h-2 rounded-full flex-shrink-0 ${meta.dot}`}
                                                              />
                                                              <span
                                                                className={`font-medium ${meta.color}`}
                                                              >
                                                                {meta.label}
                                                              </span>
                                                              <span className="text-neutral-500">
                                                                {t('subjects', { count: s.count })}
                                                              </span>
                                                            </div>
                                                            <span className="text-neutral-600 dark:text-neutral-300 font-mono">
                                                              {s.count} × {s.bonusEach.toFixed(2)} ={' '}
                                                              <span className="font-semibold">
                                                                {s.totalBonus.toFixed(2)}
                                                              </span>
                                                            </span>
                                                          </div>
                                                        )
                                                      }
                                                    )}
                                                  </div>
                                                  <div className="border-t border-neutral-200 dark:border-neutral-700 pt-1 flex items-center justify-between">
                                                    <span className="text-neutral-500">
                                                      {t('formulaLine', {
                                                        level: term.class_level,
                                                      })}
                                                    </span>
                                                    <span className="font-semibold text-primary-600 dark:text-primary-300">
                                                      {t('totalLabel')}:{' '}
                                                      {t('totalPts', {
                                                        pts: term.total_bonus_points.toFixed(2),
                                                        count: term.total_bonus_points,
                                                      })}
                                                    </span>
                                                  </div>
                                                </div>
                                              )
                                            })()}
                                          {subjects.length === 0 ? (
                                            <p className="text-neutral-500">
                                              {t('noSubjectsRecorded')}
                                            </p>
                                          ) : (
                                            subjects.map((sg) => {
                                              const name = resolveLocalized(
                                                sg.subjects?.name,
                                                locale
                                              )
                                              return (
                                                <div
                                                  key={sg.id}
                                                  className="flex items-center justify-between rounded border border-neutral-200 dark:border-neutral-800 px-2 py-1 bg-white dark:bg-neutral-950 text-[11px]"
                                                >
                                                  <div className="space-y-0.5">
                                                    <p className="font-semibold text-neutral-900 dark:text-white">
                                                      {name || t('child')}
                                                    </p>
                                                    <p className="text-neutral-500">
                                                      {t('gradeValue', {
                                                        value: sg.grade_value ?? '-',
                                                        weight: Number(
                                                          sg.subject_weight ?? 1
                                                        ).toFixed(1),
                                                      })}
                                                    </p>
                                                  </div>
                                                  <div className="text-right text-neutral-700 dark:text-neutral-200">
                                                    <p>
                                                      {t('norm', {
                                                        value: Number(
                                                          sg.grade_normalized_100 ?? 0
                                                        ).toFixed(1),
                                                      })}
                                                    </p>
                                                    <p className="text-primary-600 dark:text-primary-300">
                                                      {t('bonusPts', {
                                                        value: Number(sg.bonus_points ?? 0).toFixed(
                                                          2
                                                        ),
                                                      })}
                                                    </p>
                                                  </div>
                                                </div>
                                              )
                                            })
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                {t('pendingInvites')}
              </h2>
              <span className="text-xs text-neutral-500">
                {t('activeCount', { count: activeInvites.length })}
              </span>
            </div>
            {activeInvites.length === 0 ? (
              <p className="text-sm text-neutral-500">{t('noPendingInvites')}</p>
            ) : (
              <div className="space-y-2">
                {activeInvites.map((invite) => (
                  <div
                    key={invite.id}
                    className="flex items-center justify-between rounded-lg border border-neutral-100 dark:border-neutral-800 px-3 py-2 text-sm"
                  >
                    <div>
                      <p className="font-semibold font-mono text-neutral-900 dark:text-white">
                        {t('codeLabel', { code: formatInviteCode(invite.code) })}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {t('expires', { date: new Date(invite.expiresAt).toLocaleString(locale) })}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRevoke(invite.id)}
                      disabled={revokingId === invite.id}
                      className="rounded-lg border border-error-300 dark:border-error-800 px-3 py-1 text-xs font-semibold text-error-700 dark:text-error-300 hover:bg-error-50 dark:hover:bg-error-900/30 disabled:opacity-60"
                    >
                      {t('revokeInvite')}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              {t('inviteChild')}
            </h2>
            <button
              onClick={() => handleCreateInvite(false)}
              disabled={creating}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-sm font-semibold shadow-button disabled:opacity-60"
            >
              {creating ? t('creating') : t('generateCode')}
            </button>
          </div>
          {activeCode ? (
            <div className="space-y-3">
              <div className="text-sm text-neutral-600 dark:text-neutral-300">
                {t('shareCode', { date: new Date(activeCode.expiresAt).toLocaleString(locale) })}
              </div>
              <div className="font-mono text-3xl font-bold tracking-wider text-center text-primary-600 dark:text-primary-300">
                {formatInviteCode(activeCode.code)}
              </div>
              <div className="flex items-center justify-center">
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-3 bg-white">
                  <QRCode
                    value={`${window.location.origin}/${locale}/invite?code=${activeCode.code}`}
                    size={160}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(formatInviteCode(activeCode.code))
                    window.bonifatusTrack?.('invite_share', { mode: 'copy', source: 'children' })
                    setMessage(t('codeCopied'))
                  }}
                  className="flex-1 rounded-lg border border-neutral-300 dark:border-neutral-700 px-3 py-2 text-sm font-semibold text-neutral-800 dark:text-white"
                >
                  {t('copyCode')}
                </button>
                <button
                  onClick={() => handleCreateInvite(true)}
                  disabled={creating}
                  className="flex-1 rounded-lg border border-neutral-300 dark:border-neutral-700 px-3 py-2 text-sm font-semibold text-neutral-800 dark:text-white"
                >
                  {t('newCode')}
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-500">{t('generateCodeOrQr')}</p>
          )}
          <div className="rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900/60 p-4 space-y-2 text-sm text-neutral-700 dark:text-neutral-200">
            <p className="font-semibold text-neutral-900 dark:text-white">{t('howToConnect')}</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>{t('step1')}</li>
              <li>{t('step2')}</li>
              <li>{t('step3')}</li>
              <li>{t('step4')}</li>
            </ol>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {t('connectionRequired')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
