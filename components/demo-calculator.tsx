'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { resolveLocalized } from '@/lib/i18n'
import { useRouter } from '@/i18n/navigation'
import { Button, Select, Accordion, FormField, Tooltip, SubjectCombobox } from '@/components/ui'
import { formatSecondaryAverage } from '@/lib/utils/grade-helpers'

type GradeDefinition = {
  grade?: string
  normalized_100?: number
  numeric_value?: number
  quality_tier?: string
}

type GradingSystem = {
  id: string
  code: string | null
  name: string | Record<string, string> | null
  description: string | Record<string, string> | null
  countryCode: string | null
  scaleType: string
  bestIsHighest: boolean
  minValue: number | null
  maxValue: number | null
  passingThreshold: number | null
  gradeDefinitions: GradeDefinition[] | null
  displayOrder: number | null
  isActive: boolean
  createdAt: string | null
  updatedAt: string | null
}

type Factor = {
  factorType: string
  factorKey: string
  factorValue: number
  description: string | null
}

type Subject = {
  id: string
  name: string | Record<string, string>
  categoryId?: string
  isCoreSubject?: boolean
}

type SubjectEntry = {
  id: string
  subjectId?: string
  subjectName: string
  grade: string
  weight: number
  isCoreSubject?: boolean
}

type TermTypeConfig = {
  groups: Array<{ code: string; name: Record<string, string> }>
  types: Array<{ code: string; group: string; name: Record<string, string> }>
} | null

export type CalculatorConfig = {
  gradingSystems: GradingSystem[]
  bonusFactorDefaults: Factor[]
  subjects: Subject[]
  categories: Array<{ id: string; name: string | Record<string, string> }>
  termTypes: TermTypeConfig
}

type CalculationResult = {
  total: number
  averageNormalized: number
  subjectCount: number
  breakdown: Array<{
    subject: string
    normalized: number
    tier: string
    bonus: number
  }>
}

type CalculatorDraft = {
  gradingSystemId?: string
  classLevel: number
  termType: string
  schoolYear: string
  termName?: string
  subjects: SubjectEntry[]
  updatedAt: number
}

// resolveLocalized imported from @/lib/i18n

function getFactorValue(factors: Factor[], type: string, key: string, fallback?: number) {
  const found = factors.find((f) => f.factorType === type && f.factorKey === key)
  return found ? Number(found.factorValue) : fallback
}

function cleanGradeInput(grade: string): string {
  return grade.trim().replace(/^0+([1-9])/, '$1')
}

function deriveTierFromDefinitions(system: GradingSystem, grade: string) {
  const cleaned = cleanGradeInput(grade)
  const def = system.gradeDefinitions?.find(
    (g) => (g.grade ?? '').toLowerCase() === cleaned.toLowerCase()
  )
  if (def?.quality_tier) return def.quality_tier
  return 'below'
}

function normalizeGrade(system: GradingSystem, grade: string) {
  if (!grade) return 0
  const cleaned = cleanGradeInput(grade)
  if (system.scaleType === 'percentage') {
    const val = Number(cleaned)
    if (Number.isNaN(val)) return 0
    return Math.min(Math.max(val, 0), 100)
  }

  const def = system.gradeDefinitions?.find(
    (g) => (g.grade ?? '').toLowerCase() === cleaned.toLowerCase()
  )
  if (def?.normalized_100 != null) return Number(def.normalized_100)

  return 0
}

function convertNormalizedToScale(system: GradingSystem | null, normalized: number) {
  if (!system) return normalized
  const min = Number(system.minValue ?? 0)
  const max = Number(system.maxValue ?? 100)
  if (max === min) return normalized
  if (system.bestIsHighest === false) {
    return max - (normalized / 100) * (max - min)
  }
  return min + (normalized / 100) * (max - min)
}

// NEW SIMPLIFIED FORMULA: class_level × term_factor × grade_factor, floored at 0
function calculateBonus(
  system: GradingSystem | null,
  factors: Factor[],
  classLevel: number,
  termType: string,
  subjects: SubjectEntry[]
): CalculationResult {
  if (!system)
    return {
      total: 0,
      averageNormalized: 0,
      subjectCount: subjects.length,
      breakdown: [],
    }

  let totalWeightedNormalized = 0
  let totalWeight = 0

  // Class level factor equals the class number (5th class = 5, 10th class = 10)
  const classLevelFactor =
    getFactorValue(factors, 'class_level', `class_${classLevel}`, classLevel) ?? classLevel

  // Get term factor from DB
  const termFactor = getFactorValue(factors, 'term_type', termType, 1) ?? 1

  // Grade factors from DB (grade_tier: best, second, third, below)
  const getGradeFactor = (tier: string) => {
    return getFactorValue(factors, 'grade_tier', tier) ?? 0
  }

  // A row without a grade is not part of the report card yet. Scoring it would
  // count it as the worst tier (negative bonus) and drag the average to the
  // bottom of the scale.
  const graded = subjects.filter((s) => cleanGradeInput(s.grade ?? '') !== '')

  const breakdown = graded.map((subject) => {
    const normalized = normalizeGrade(system, subject.grade)
    const tier = deriveTierFromDefinitions(system, subject.grade)
    const gradeFactor = getGradeFactor(tier)
    const weight = Number(subject.weight) || 1

    // Formula: class_level_factor × term_factor × grade_factor × weight
    const bonus = classLevelFactor * termFactor * gradeFactor * weight

    totalWeightedNormalized += normalized * weight
    totalWeight += weight

    return {
      subject: subject.subjectName,
      normalized,
      tier,
      bonus,
    }
  })

  const rawSum = breakdown.reduce((acc, item) => acc + item.bonus, 0)
  const total = Math.max(0, rawSum)
  const averageNormalized =
    totalWeight > 0 ? Number((totalWeightedNormalized / totalWeight).toFixed(2)) : 0
  return {
    total,
    averageNormalized,
    subjectCount: graded.length,
    breakdown,
  }
}

function getSampleData(
  config: CalculatorConfig,
  locale: string,
  currentSystem: GradingSystem | null,
  fallbackSubjectName: (n: number) => string
): {
  systemId?: string
  classLevel: number
  termType: string
  subjects: SubjectEntry[]
} {
  const pickRandom = <T,>(arr: T[]): T | undefined =>
    arr.length ? arr[Math.floor(Math.random() * arr.length)] : undefined
  // Keep the visitor's grading system (already defaulted from their locale):
  // a German visitor must not get a 1–7 scale. Prefer core subjects, which are
  // the ones every report card has.
  const sampleSystem = currentSystem ?? pickRandom(config.gradingSystems)
  const core = config.subjects.filter((s) => s.isCoreSubject)
  const subjectPool = core.length >= 3 ? core : config.subjects
  const shuffled = [...subjectPool].sort(() => Math.random() - 0.5)
  const sampleSubjects = shuffled.slice(0, Math.min(5, shuffled.length))

  const randomGrade = (system: GradingSystem | undefined) => {
    if (!system) return ''
    if (system.scaleType === 'percentage') {
      return Math.floor(60 + Math.random() * 40).toString()
    }
    // Draw from the better half of the scale so the example looks like a
    // typical report card rather than a string of failing grades.
    const defs = [...(system.gradeDefinitions || [])].sort(
      (a, b) => Number(b.normalized_100 ?? 0) - Number(a.normalized_100 ?? 0)
    )
    if (defs.length) {
      return pickRandom(defs.slice(0, Math.max(1, Math.ceil(defs.length / 2))))?.grade || ''
    }
    return ''
  }

  return {
    systemId: sampleSystem?.id,
    classLevel: Math.floor(3 + Math.random() * 8),
    termType: 'semester_2',
    subjects: sampleSubjects.map((s, idx) => ({
      id: `${idx}`,
      subjectId: s.id,
      subjectName: resolveLocalized(s.name, locale) || fallbackSubjectName(idx + 1),
      grade: randomGrade(sampleSystem),
      weight: 1, // Always 1 for demo
      isCoreSubject: s.isCoreSubject ?? false,
    })),
  }
}

function guessCountryCode() {
  if (typeof navigator === 'undefined') return undefined
  const locale = navigator.language || ''
  const parts = locale.split('-')
  if (parts.length > 1) return parts[1]?.toUpperCase()
  return undefined
}

type DemoCalculatorProps = {
  /** Config loaded on the server: the form renders in the server HTML, with no fetch on mount. */
  initialConfig?: CalculatorConfig
  allowSample?: boolean
  isDemo?: boolean // Demo mode: weights are fixed at 1 and not editable
  onSaved?: (payload: {
    termId?: string
    totalBonusPoints: number
    schoolYear: string
    termType: string
    termName?: string
  }) => void
  initialData?: {
    termId?: string
    gradingSystemId: string
    classLevel: number
    termType: string
    schoolYear: string
    termName?: string
    subjects: SubjectEntry[]
  }
}

export function DemoCalculator({
  allowSample = true,
  isDemo = true,
  onSaved,
  initialData,
  initialConfig,
}: DemoCalculatorProps = {}) {
  const locale = useLocale()
  const router = useRouter()
  const t = useTranslations('calculator')
  const tc = useTranslations('common')
  // grade_tier keys from the DB (best/second/third/below) → localized labels
  const tierLabel = (tier: string) => {
    switch (tier) {
      case 'best':
        return t('tierBest')
      case 'second':
        return t('tierSecond')
      case 'third':
        return t('tierThird')
      default:
        return t('tierBelow')
    }
  }
  const currentYear = new Date().getFullYear()
  const defaultSchoolYear = `${currentYear}-${currentYear + 1}`

  const [settingsOpen, setSettingsOpen] = useState(true)
  const [subjectsOpen, setSubjectsOpen] = useState(true)
  const [resultsOpen, setResultsOpen] = useState(true)

  const [config, setConfig] = useState<CalculatorConfig>(
    initialConfig ?? {
      gradingSystems: [],
      bonusFactorDefaults: [],
      subjects: [],
      categories: [],
      termTypes: null,
    }
  )
  const [loading, setLoading] = useState(!initialConfig)
  const [error, setError] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [preferredSystemId, setPreferredSystemId] = useState<string | undefined>(undefined)
  const [suggestedSystemId, setSuggestedSystemId] = useState<string | undefined>(undefined)
  const [draftRestored, setDraftRestored] = useState(false)
  const [draftStatus, setDraftStatus] = useState<string | null>(null)

  const [selectedSystemId, setSelectedSystemId] = useState<string | undefined>(
    initialData?.gradingSystemId
  )
  const [classLevel, setClassLevel] = useState(initialData?.classLevel ?? 1)
  const [termType, setTermType] = useState(initialData?.termType ?? 'semester_2')
  const [schoolYear, setSchoolYear] = useState(initialData?.schoolYear ?? defaultSchoolYear)
  const [termName, setTermName] = useState(initialData?.termName ?? '')
  const [subjectRows, setSubjectRows] = useState<SubjectEntry[]>(
    initialData?.subjects?.length
      ? initialData.subjects
      : [
          {
            id: '0',
            subjectId: undefined,
            subjectName: '',
            grade: '',
            weight: 1,
          },
        ]
  )
  const [editingTermId, setEditingTermId] = useState<string | undefined>(initialData?.termId)
  const draftLoadedRef = useRef(false)
  const draftSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const draftKey = useMemo(() => `calculator-draft-${userEmail || 'guest'}`, [userEmail])
  const defaultSystemKey = useMemo(
    () => `calculator-default-system-${userEmail || 'guest'}`,
    [userEmail]
  )
  const selectedSubjectIds = useMemo(
    () => new Set(subjectRows.map((r) => r.subjectId).filter(Boolean) as string[]),
    [subjectRows]
  )

  const sortedGradingSystems = useMemo(
    () =>
      config.gradingSystems
        .slice()
        .sort(
          (a, b) =>
            (a.displayOrder ?? 0) - (b.displayOrder ?? 0) ||
            resolveLocalized(a.name, locale).localeCompare(resolveLocalized(b.name, locale))
        ),
    [config.gradingSystems, locale]
  )

  const selectedSystem = useMemo(
    () => sortedGradingSystems.find((g) => g.id === selectedSystemId) || sortedGradingSystems[0],
    [sortedGradingSystems, selectedSystemId]
  )

  useEffect(() => {
    // Pick the grading system: the one being edited, the visitor's saved default,
    // a guess from the browser's country, else the first.
    function applyConfig(data: CalculatorConfig) {
      const countryGuess = guessCountryCode()
      const storedDefault =
        typeof window !== 'undefined' ? localStorage.getItem(defaultSystemKey) : null
      const countrySuggested = countryGuess
        ? data.gradingSystems.find(
            (gs: GradingSystem) =>
              (gs.countryCode || '').toUpperCase() === (countryGuess || '').toUpperCase()
          )?.id
        : undefined
      if (storedDefault) {
        setPreferredSystemId(storedDefault)
      }
      if (countrySuggested) {
        setSuggestedSystemId(countrySuggested)
      }
      const resolvedSystemId =
        initialData?.gradingSystemId ||
        storedDefault ||
        countrySuggested ||
        data.gradingSystems[0]?.id
      if (resolvedSystemId) {
        setSelectedSystemId(resolvedSystemId)
      }
    }

    async function loadConfig() {
      if (initialConfig) {
        applyConfig(initialConfig)
        return
      }
      try {
        const res = await fetch('/api/config/calculator')
        if (!res.ok) throw new Error('Failed to load calculator config')
        const data = await res.json()
        if (!data.success) throw new Error(data.error || 'Failed to load calculator config')
        const loaded: CalculatorConfig = {
          gradingSystems: data.gradingSystems || [],
          bonusFactorDefaults: data.bonusFactorDefaults || [],
          subjects: data.subjects || [],
          categories: data.categories || [],
          termTypes: data.termTypes || null,
        }
        setConfig(loaded)
        applyConfig(loaded)
      } catch (err) {
        console.error('[calculator] config load failed', err)
        setError('load-failed')
      } finally {
        setLoading(false)
      }
    }

    async function loadUser() {
      try {
        const { getSession } = await import('next-auth/react')
        const session = await getSession()
        setUserEmail(session?.user?.email ?? null)
      } catch {
        setUserEmail(null)
      }
    }

    loadConfig()
    loadUser()
  }, [])

  useEffect(() => {
    draftLoadedRef.current = false
  }, [draftKey])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const storedDefault = localStorage.getItem(defaultSystemKey)
    if (storedDefault) {
      setPreferredSystemId(storedDefault)
      if (!selectedSystemId) {
        setSelectedSystemId(storedDefault)
      }
    }
  }, [defaultSystemKey])

  useEffect(() => {
    if (!initialData) return
    setEditingTermId(initialData.termId)
    setSelectedSystemId(initialData.gradingSystemId)
    setClassLevel(initialData.classLevel)
    setTermType(initialData.termType)
    setSchoolYear(initialData.schoolYear)
    setTermName(initialData.termName ?? '')
    setSubjectRows(
      initialData.subjects.map((s, idx) => ({
        ...s,
        id: s.id || `${idx}`,
      }))
    )
  }, [initialData])

  useEffect(() => {
    if (selectedSystemId) return
    const candidate =
      initialData?.gradingSystemId ||
      preferredSystemId ||
      suggestedSystemId ||
      sortedGradingSystems[0]?.id
    if (candidate) {
      setSelectedSystemId(candidate)
    }
  }, [initialData, preferredSystemId, selectedSystemId, sortedGradingSystems, suggestedSystemId])

  useEffect(() => {
    if (draftLoadedRef.current) return
    if (initialData) return // scan prefill or edit — never override with draft
    if (loading) return
    if (typeof window === 'undefined') return
    const raw = localStorage.getItem(draftKey)
    if (!raw) return
    try {
      const parsed: CalculatorDraft = JSON.parse(raw)
      setSelectedSystemId(
        parsed.gradingSystemId || selectedSystemId || sortedGradingSystems[0]?.id || undefined
      )
      setClassLevel(parsed.classLevel || classLevel)
      setTermType(parsed.termType || termType)
      setSchoolYear(parsed.schoolYear || schoolYear)
      setTermName(parsed.termName || '')
      if (parsed.subjects?.length) {
        setSubjectRows(parsed.subjects.map((s) => ({ ...s, weight: isDemo ? 1 : s.weight })))
      }
      setDraftRestored(true)
      setDraftStatus(t('draftRestored'))
      setSettingsOpen(false)
      draftLoadedRef.current = true
    } catch {
      // ignore parse errors
    }
  }, [draftKey, initialData, loading, sortedGradingSystems, isDemo])

  const calcResult = useMemo(
    () =>
      calculateBonus(
        selectedSystem ?? null,
        config.bonusFactorDefaults,
        classLevel,
        termType,
        subjectRows
      ),
    [selectedSystem, config.bonusFactorDefaults, classLevel, termType, subjectRows]
  )

  useEffect(() => {
    if (loading) return
    if (typeof window === 'undefined') return
    if (draftSaveTimer.current) {
      clearTimeout(draftSaveTimer.current)
    }
    draftSaveTimer.current = setTimeout(() => {
      const draft: CalculatorDraft = {
        gradingSystemId: selectedSystemId,
        classLevel,
        termType,
        schoolYear,
        termName,
        subjects: subjectRows,
        updatedAt: Date.now(),
      }
      try {
        localStorage.setItem(draftKey, JSON.stringify(draft))
        setDraftStatus(t('draftSaved'))
      } catch {
        // ignore storage errors
      }
    }, 600)
    return () => {
      if (draftSaveTimer.current) {
        clearTimeout(draftSaveTimer.current)
      }
    }
  }, [classLevel, draftKey, loading, schoolYear, selectedSystemId, subjectRows, termName, termType])

  const addRow = () => {
    setSubjectRows((prev) => [
      ...prev,
      { id: crypto.randomUUID(), subjectName: '', grade: '', weight: 1 },
    ])
  }

  const resolveSubjectId = (name: string | undefined) => {
    if (!name) return undefined
    const found = config.subjects.find(
      (s) => resolveLocalized(s.name, locale).toLowerCase() === name.trim().toLowerCase()
    )
    return found?.id
  }

  const updateRow = (id: string, field: keyof SubjectEntry, value: string | number) => {
    setSubjectRows((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)))
  }

  const removeRow = (id: string) => {
    setSubjectRows((prev) => prev.filter((row) => row.id !== id))
  }

  const applySample = () => {
    const sample = getSampleData(config, locale, selectedSystem ?? null, (n) =>
      t('subjectN', { n })
    )
    setSelectedSystemId(sample.systemId)
    setClassLevel(sample.classLevel)
    setTermType(sample.termType)
    setSubjectRows(sample.subjects.map((s) => ({ ...s, subjectId: s.subjectId })))
  }

  // Unused rows (no subject, no grade) are ignored on save, so they must not
  // disable the button either.
  const isEmptyRow = (row: SubjectEntry) =>
    !row.subjectId && !row.subjectName && cleanGradeInput(row.grade ?? '') === ''
  const canSave =
    !!userEmail &&
    !!selectedSystem &&
    subjectRows.some((row) => !isEmptyRow(row)) &&
    subjectRows.every(
      (row) => isEmptyRow(row) || row.subjectId || resolveSubjectId(row.subjectName)
    )

  const handleSetDefaultSystem = () => {
    if (!selectedSystem) return
    try {
      localStorage.setItem(defaultSystemKey, selectedSystem.id)
      setPreferredSystemId(selectedSystem.id)
      setDraftStatus(t('savedAsDefault'))
    } catch {
      setSaveError(t('couldNotStoreDefault'))
    }
  }

  const handleSave = async () => {
    setSaveMessage(null)
    setSaveError(null)
    if (!userEmail) {
      router.push('/register')
      return
    }
    if (!selectedSystem) {
      setSaveError(t('selectSystemFirst'))
      return
    }
    // A row with neither subject nor grade is just an unused slot — skip it.
    const filledRows = subjectRows.filter((row) => !isEmptyRow(row))
    if (filledRows.some((row) => cleanGradeInput(row.grade ?? '') === '')) {
      setSaveError(t('gradeMissing'))
      return
    }
    const subjectPayload = filledRows.map((row) => {
      const sid = row.subjectId || resolveSubjectId(row.subjectName || '')
      return {
        subjectId: sid || '',
        subjectName: row.subjectName,
        grade: row.grade,
        weight: row.weight,
      }
    })
    if (subjectPayload.some((s) => !s.subjectId)) {
      setSaveError(t('pickSubjects'))
      return
    }
    setSaving(true)
    try {
      const endpoint = editingTermId ? '/api/grades/update' : '/api/grades/save'
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          termId: editingTermId,
          gradingSystemId: selectedSystem.id,
          classLevel,
          termType,
          schoolYear,
          termName: termName || undefined,
          subjects: subjectPayload,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setSaveError(data.code === 'invalid_grade' ? tc('invalidGrade') : t('saveFailed'))
        return
      }
      setSaveMessage(t('saved'))
      setEditingTermId(undefined)
      try {
        localStorage.removeItem(draftKey)
        setDraftRestored(false)
        setDraftStatus(null)
      } catch {
        // ignore storage cleanup errors
      }
      onSaved?.({
        termId: data.termId,
        totalBonusPoints: data.totalBonusPoints,
        schoolYear,
        termType,
        termName: termName || undefined,
      })
    } catch (err) {
      console.error('[calculator] save failed', err)
      setSaveError(t('saveFailed'))
    } finally {
      setSaving(false)
    }
  }

  // Select options
  const gradingSystemOptions = sortedGradingSystems.map((gs) => ({
    value: gs.id,
    label: resolveLocalized(gs.name, locale),
  }))

  const termTypeGroups = useMemo(() => {
    if (!config.termTypes?.groups || !config.termTypes?.types) return null
    return config.termTypes.groups.map((group) => ({
      code: group.code,
      label: resolveLocalized(group.name, locale),
      types: config
        .termTypes!.types.filter((tt) => tt.group === group.code)
        .map((tt) => ({
          value: tt.code,
          label: resolveLocalized(tt.name, locale),
        })),
    }))
  }, [config.termTypes, locale])

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-3xl mx-auto">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
        <div className="text-xs text-neutral-600 dark:text-neutral-400">
          {userEmail ? (
            <span className="font-semibold text-neutral-800 dark:text-white">
              {t('loggedInAs', { email: userEmail })}{' '}
              <span className="font-normal text-neutral-600 dark:text-neutral-400">
                {t('savesToProfile')}
              </span>
            </span>
          ) : (
            t('demoMode')
          )}
        </div>
        {allowSample && (
          <button
            onClick={applySample}
            className="text-sm font-semibold text-primary-600 dark:text-primary-300 hover:underline"
          >
            {t('loadSample')}
          </button>
        )}
      </div>

      {loading && <p className="text-neutral-600 dark:text-neutral-300">{t('loadingSettings')}</p>}
      {error && <p className="text-sm text-red-600 dark:text-red-400 mb-4">{t('loadFailed')}</p>}

      {!loading && !error && selectedSystem && (
        <div className="space-y-4">
          <Accordion
            title={t('settings')}
            open={settingsOpen}
            onToggle={() => setSettingsOpen((v) => !v)}
          >
            <div className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <Select
                    label={t('gradingSystem')}
                    tooltip={t('gradingSystemTooltip')}
                    value={selectedSystem?.id}
                    onChange={(e) => setSelectedSystemId(e.target.value)}
                    options={gradingSystemOptions}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={handleSetDefaultSystem}
                      className="rounded-full border border-neutral-300 px-3 py-1 font-semibold text-neutral-700 transition hover:border-primary-400 hover:text-primary-700 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-primary-500 dark:hover:text-primary-200"
                    >
                      {t('setAsDefault')}
                    </button>
                    {preferredSystemId && preferredSystemId === selectedSystem?.id && (
                      <span className="rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-700 dark:bg-primary-900/30 dark:text-primary-200">
                        {t('default')}
                      </span>
                    )}
                  </div>
                </div>
                <div className="space-y-3">
                  <FormField label={t('classLevel')} tooltip={t('classLevelTooltip')}>
                    <input
                      type="number"
                      min={1}
                      max={13}
                      step={1}
                      value={classLevel}
                      onChange={(e) => setClassLevel(Number(e.target.value) || 1)}
                      className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                  </FormField>
                  <FormField label={t('termType')} tooltip={t('termTypeTooltip')}>
                    <select
                      value={termType}
                      onChange={(e) => setTermType(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    >
                      {termTypeGroups ? (
                        termTypeGroups.map((group) => (
                          <optgroup key={group.code} label={group.label}>
                            {group.types.map((tt) => (
                              <option key={tt.value} value={tt.value}>
                                {tt.label}
                              </option>
                            ))}
                          </optgroup>
                        ))
                      ) : (
                        <>
                          <option value="semester_2">{t('final')}</option>
                          <option value="semester_1">{t('midterm')}</option>
                        </>
                      )}
                    </select>
                  </FormField>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <FormField label={t('schoolYear')} tooltip={t('schoolYearTooltip')}>
                  <input
                    value={schoolYear}
                    onChange={(e) => setSchoolYear(e.target.value)}
                    placeholder={t('schoolYearPlaceholder')}
                    className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-4 py-3 text-neutral-900 dark:text-white focus:border-primary-500 focus:ring-4 focus:ring-primary-100 outline-none transition-all"
                  />
                </FormField>
                <FormField label={t('termName')} tooltip={t('termNameTooltip')}>
                  <input
                    value={termName}
                    onChange={(e) => setTermName(e.target.value)}
                    placeholder={t('termNamePlaceholder')}
                    className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-4 py-3 text-neutral-900 dark:text-white focus:border-primary-500 focus:ring-4 focus:ring-primary-100 outline-none transition-all"
                  />
                </FormField>
              </div>
            </div>
          </Accordion>

          <Accordion
            title={t('subjectsAndGrades')}
            open={subjectsOpen}
            onToggle={() => setSubjectsOpen((v) => !v)}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                  {t('subjectRows')}
                </h4>
                <button
                  onClick={addRow}
                  className="text-sm font-semibold text-primary-600 dark:text-primary-300 hover:underline"
                >
                  {t('addSubject')}
                </button>
              </div>

              {/* Column headers */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-3 px-3 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                <div className="lg:col-span-5 flex items-center gap-1">
                  {t('subject')}
                  <Tooltip content={t('subjectTooltip')} />
                </div>
                <div className="lg:col-span-3 flex items-center gap-1">
                  {t('grade')}
                  <Tooltip content={t('gradeTooltip')} />
                </div>
                <div className="lg:col-span-3 flex items-center gap-1">
                  {t('weight')}
                  <Tooltip content={t('weightTooltip')} />
                </div>
                <div className="lg:col-span-1"></div>
              </div>

              <div className="space-y-2">
                {subjectRows.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-3 overflow-visible"
                  >
                    <div className="lg:col-span-5 space-y-2">
                      <div className="lg:hidden flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">
                        {t('subject')}
                        <Tooltip content={t('subjectTooltip')} />
                      </div>
                      <div className="flex items-center gap-2">
                        <SubjectCombobox
                          subjects={config.subjects}
                          categories={config.categories}
                          value={row.subjectId}
                          onChange={(subjectId, subjectLabel, isCoreSubject) => {
                            setSubjectRows((prev) =>
                              prev.map((p) =>
                                p.id === row.id
                                  ? {
                                      ...p,
                                      subjectId,
                                      subjectName: subjectLabel,
                                      isCoreSubject: isCoreSubject ?? false,
                                    }
                                  : p
                              )
                            )
                          }}
                          disabledSubjectIds={selectedSubjectIds}
                          placeholder={row.subjectName || t('searchSubject')}
                          locale={locale}
                          className="flex-1"
                        />
                        {row.isCoreSubject && (
                          <span className="shrink-0 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 px-1.5 py-0.5 text-[10px] font-semibold uppercase">
                            {t('core')}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="lg:col-span-3">
                      <div className="lg:hidden flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">
                        {t('grade')}
                        <Tooltip content={t('gradeTooltip')} />
                      </div>
                      {selectedSystem?.scaleType === 'percentage' ? (
                        <input
                          type="number"
                          min={0}
                          max={100}
                          placeholder="e.g. 85"
                          value={row.grade}
                          onChange={(e) => updateRow(row.id, 'grade', e.target.value)}
                          className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-neutral-900 dark:text-white focus:border-primary-500 outline-none transition-all"
                        />
                      ) : selectedSystem?.gradeDefinitions?.length ? (
                        <select
                          value={row.grade}
                          onChange={(e) => updateRow(row.id, 'grade', e.target.value)}
                          className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-neutral-900 dark:text-white focus:border-primary-500 outline-none transition-all"
                        >
                          <option value="">{t('selectGrade')}</option>
                          {selectedSystem?.gradeDefinitions?.map((g) => (
                            <option key={g.grade ?? ''} value={g.grade ?? ''}>
                              {g.grade ?? ''}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          placeholder={t('grade')}
                          value={row.grade}
                          onChange={(e) => updateRow(row.id, 'grade', e.target.value)}
                          className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-neutral-900 dark:text-white focus:border-primary-500 outline-none transition-all"
                        />
                      )}
                    </div>
                    <div className="lg:col-span-3">
                      <div className="lg:hidden flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1">
                        {t('weight')}
                        <Tooltip content={t('weightTooltip')} />
                      </div>
                      {isDemo ? (
                        <div className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 px-3 py-2 text-neutral-500 dark:text-neutral-400 cursor-not-allowed">
                          1
                        </div>
                      ) : (
                        <input
                          type="number"
                          min={0.1}
                          step={0.1}
                          value={row.weight}
                          onChange={(e) => updateRow(row.id, 'weight', Number(e.target.value) || 1)}
                          className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-neutral-900 dark:text-white focus:border-primary-500 outline-none transition-all"
                        />
                      )}
                    </div>
                    <div className="lg:col-span-1 flex justify-end">
                      <button
                        onClick={() => removeRow(row.id)}
                        className="text-sm text-neutral-500 hover:text-red-500"
                        aria-label={t('removeSubject')}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Accordion>

          <Accordion
            title={t('results')}
            open={resultsOpen}
            onToggle={() => setResultsOpen((v) => !v)}
          >
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {t('bonusTotal')}
                  </p>
                  <p className="text-3xl font-bold text-primary-600 dark:text-primary-300">
                    {calcResult.total.toFixed(2)} {tc('pts')}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {calcResult.subjectCount > 0 &&
                      (() => {
                        const avgRaw = convertNormalizedToScale(
                          selectedSystem,
                          calcResult.averageNormalized
                        )
                        const max = selectedSystem?.maxValue
                        const scaleLabel = max ? ` / ${Number(max)}` : ''
                        const secondary = formatSecondaryAverage(selectedSystem?.code, avgRaw)
                        return t('subjectsAvg', {
                          count: calcResult.subjectCount,
                          avg: avgRaw.toFixed(2),
                          scale: scaleLabel + (secondary ? ` ${secondary}` : ''),
                        })
                      })()}
                  </p>
                </div>
                {userEmail ? (
                  <Button onClick={handleSave} disabled={saving || !canSave} isLoading={saving}>
                    {t('saveTerm')}
                  </Button>
                ) : (
                  <Button onClick={() => router.push('/register')}>{t('saveAndTrack')}</Button>
                )}
              </div>
              <div className="mt-3 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                {calcResult.breakdown.map((item, idx) => (
                  <div key={`${item.subject}-${idx}`} className="flex justify-between">
                    <span>
                      {t('tier', {
                        subject: item.subject || t('subject'),
                        tier: tierLabel(item.tier),
                      })}
                    </span>
                    <span className="font-semibold">
                      {item.bonus.toFixed(2)} {tc('pts')}
                    </span>
                  </div>
                ))}
                {calcResult.breakdown.length === 0 && (
                  <p className="text-neutral-500">{t('addSubjectsToSee')}</p>
                )}
              </div>
              <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-500">{t('formula')}</p>
              {saveError && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{saveError}</p>
              )}
              {saveMessage && (
                <p className="mt-2 text-sm text-green-600 dark:text-green-400">{saveMessage}</p>
              )}
              {draftRestored && (
                <p className="mt-1 text-xs text-secondary-700 dark:text-secondary-300">
                  {t('draftRestored')}
                </p>
              )}
              {draftStatus && (
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{draftStatus}</p>
              )}
            </div>
          </Accordion>
        </div>
      )}
    </div>
  )
}
