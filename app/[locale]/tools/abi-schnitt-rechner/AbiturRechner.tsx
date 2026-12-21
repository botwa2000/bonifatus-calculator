'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { abiturCopy } from '@/content/tools/abitur'
import {
  ABITUR_LAENDER,
  BLOCK_I_MAX,
  abiturNote,
  abiturResult,
  blockI,
  blockII,
  examResult,
  minTotalFor,
  neededForTarget,
  noteFromAveragePoints,
  type ExamCount,
} from '@/lib/tools/abitur'
import { formatGrade } from '@/lib/tools/notendurchschnitt'

const c = abiturCopy.form
const POINTS = Array.from({ length: 16 }, (_, i) => 15 - i)
const TARGETS = Array.from({ length: 31 }, (_, i) => Math.round((1 + i / 10) * 10) / 10)

const inputClass =
  'w-full rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 px-2 sm:px-3 py-2 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500'
const labelClass = 'block text-sm text-neutral-600 dark:text-neutral-300 mb-1'

type Tab = 'note' | 'convert'
interface Exam {
  main: number | null
  oral: number | null
}

/** Parses "11,4" or "11.4"; null for empty or invalid input. */
function parseNumber(s: string): number | null {
  const t = s.trim().replace(',', '.')
  if (!t) return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

function PointsSelect({
  label,
  value,
  onChange,
}: {
  label: string
  value: number | null
  onChange: (v: number | null) => void
}) {
  return (
    <select
      aria-label={label}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
      className={inputClass}
    >
      <option value="">{c.noValue}</option>
      {POINTS.map((p) => (
        <option key={p} value={p}>
          {p}
        </option>
      ))}
    </select>
  )
}

export function AbiturRechner() {
  const [tab, setTab] = useState<Tab>('note')
  const [land, setLand] = useState<string>(ABITUR_LAENDER[0].id)
  const [otherCount, setOtherCount] = useState<ExamCount>(5)
  const [mode, setMode] = useState<'ps' | 'direct'>('ps')
  const [pointSum, setPointSum] = useState('')
  const [results, setResults] = useState(String(ABITUR_LAENDER[0].resultsDefault ?? ''))
  const [direct, setDirect] = useState('')
  const [exams, setExams] = useState<Exam[]>(() =>
    Array.from({ length: 5 }, () => ({ main: null, oral: null }))
  )
  const [target, setTarget] = useState(1.5)
  const [avgInput, setAvgInput] = useState('')
  const [totalInput, setTotalInput] = useState('')

  const rule = ABITUR_LAENDER.find((l) => l.id === land)
  const count: ExamCount = rule ? rule.exams : otherCount

  const chooseLand = (id: string) => {
    setLand(id)
    const next = ABITUR_LAENDER.find((l) => l.id === id)
    if (next) setResults(next.resultsDefault === null ? '' : String(next.resultsDefault))
  }

  const p = parseNumber(pointSum)
  const s = parseNumber(results)
  const blockIPoints = useMemo(() => {
    if (mode === 'direct') {
      const d = parseNumber(direct)
      return d !== null && d >= 0 && d <= BLOCK_I_MAX ? Math.round(d) : null
    }
    return blockI(p, s)
  }, [mode, direct, p, s])
  const blockIInvalid = mode === 'ps' && p !== null && s !== null && s > 0 && blockIPoints === null

  const examResults = exams.slice(0, count).map((e) => examResult(e.main, e.oral))
  const entered = examResults.filter((r) => r !== null).length
  const blockIIPoints = blockII(examResults, count)
  const result = abiturResult(blockIPoints, blockIIPoints)
  const showResult = blockIPoints !== null && entered > 0
  const needed = blockIPoints === null ? null : neededForTarget(blockIPoints, target, count)

  const avg = parseNumber(avgInput)
  const avgNote = avg === null ? null : noteFromAveragePoints(avg)
  const total = parseNumber(totalInput)
  const totalNote = total === null ? null : abiturNote(total)

  // First result per tab and page view → `calculator_result` (no points are sent).
  const reported = useRef(new Set<Tab>())
  const hasResult = tab === 'note' ? showResult : avgNote !== null || totalNote !== null
  useEffect(() => {
    if (!hasResult || reported.current.has(tab)) return
    reported.current.add(tab)
    window.bonifatusTrack?.('calculator_result', { source: 'abitur', mode: tab })
  }, [hasResult, tab])

  const updateExam = (i: number, patch: Partial<Exam>) =>
    setExams((es) => es.map((e, j) => (j === i ? { ...e, ...patch } : e)))

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        className="grid grid-cols-2 gap-2 rounded-xl bg-neutral-100 dark:bg-neutral-900 p-1"
      >
        {(['note', 'convert'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-2 py-2 text-sm font-semibold transition-colors ${
              tab === t
                ? 'bg-white dark:bg-neutral-800 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300'
            }`}
          >
            {c.tabs[t]}
          </button>
        ))}
      </div>

      {tab === 'note' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <label>
              <span className={labelClass}>{c.landLabel}</span>
              <select
                value={land}
                onChange={(e) => chooseLand(e.target.value)}
                className={inputClass}
              >
                {ABITUR_LAENDER.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
                <option value="other">{c.otherLand}</option>
              </select>
            </label>
            {rule ? (
              <p className="text-sm text-neutral-600 dark:text-neutral-300 sm:pt-6">
                {rule.resultsHint} {c.landExams(rule.exams)}
              </p>
            ) : (
              <label>
                <span className={labelClass}>{c.examCountLabel}</span>
                <select
                  value={otherCount}
                  onChange={(e) => setOtherCount(Number(e.target.value) as ExamCount)}
                  className={inputClass}
                >
                  {([4, 5] as const).map((n) => (
                    <option key={n} value={n}>
                      {c.examCountOptions[n]}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          {!rule && <p className="text-sm text-neutral-600 dark:text-neutral-300">{c.otherHint}</p>}

          <fieldset className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
            <legend className="px-1 font-semibold text-neutral-900 dark:text-white">
              {c.blockITitle}
            </legend>
            <div className="flex gap-4 text-sm mb-3">
              {(['ps', 'direct'] as const).map((m) => (
                <label
                  key={m}
                  className="flex items-center gap-1.5 text-neutral-700 dark:text-neutral-200"
                >
                  <input
                    type="radio"
                    name="blockI-mode"
                    checked={mode === m}
                    onChange={() => setMode(m)}
                  />
                  {c.blockIModes[m]}
                </label>
              ))}
            </div>
            {mode === 'ps' ? (
              <div className="grid grid-cols-2 gap-3 items-end">
                <label>
                  <span className={labelClass}>{c.pointSumLabel}</span>
                  <input
                    inputMode="numeric"
                    value={pointSum}
                    onChange={(e) => setPointSum(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label>
                  <span className={labelClass}>{c.resultsLabel}</span>
                  <input
                    inputMode="numeric"
                    value={results}
                    onChange={(e) => setResults(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
            ) : (
              <label>
                <span className={labelClass}>{c.directLabel}</span>
                <input
                  inputMode="numeric"
                  value={direct}
                  onChange={(e) => setDirect(e.target.value)}
                  className={`${inputClass} sm:w-40`}
                />
              </label>
            )}
            {blockIInvalid && (
              <p className="mt-2 text-sm text-error-600 dark:text-error-400">{c.blockIInvalid}</p>
            )}
            {mode === 'ps' && blockIPoints !== null && p !== null && s !== null && (
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {c.blockIValue(blockIPoints, formatGrade(p / s, 2))}
              </p>
            )}
          </fieldset>

          <fieldset className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
            <legend className="px-1 font-semibold text-neutral-900 dark:text-white">
              {c.blockIITitle}
            </legend>
            <div className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-2">
              <span />
              <span>{c.examPoints}</span>
              <span>{c.extraOral}</span>
            </div>
            <ul className="space-y-2">
              {exams.slice(0, count).map((exam, i) => (
                <li key={i} className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-2 items-center">
                  <span className="text-sm text-neutral-900 dark:text-white">
                    {c.examLabel(i + 1)}
                  </span>
                  <PointsSelect
                    label={`${c.examLabel(i + 1)}: ${c.examPoints}`}
                    value={exam.main}
                    onChange={(main) => updateExam(i, { main })}
                  />
                  <PointsSelect
                    label={`${c.examLabel(i + 1)}: ${c.extraOral}`}
                    value={exam.oral}
                    onChange={(oral) => updateExam(i, { oral })}
                  />
                </li>
              ))}
            </ul>
            {entered > 0 && (
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {c.blockIIValue(blockIIPoints)}
              </p>
            )}
          </fieldset>

          <div
            className="rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-6 text-center"
            aria-live="polite"
          >
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">{c.resultLabel}</p>
            {showResult && result.total !== null ? (
              <>
                {result.note !== null && (
                  <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                    {formatGrade(result.note, 1)}
                  </p>
                )}
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2">
                  {c.resultDetail(result.total, result.blockI as number, result.blockII)}
                </p>
                {entered < count && (
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1">
                    {c.partialExams(entered, count)}
                  </p>
                )}
                {result.missing.map((m) => (
                  <p key={m} className="text-sm text-error-600 dark:text-error-400 mt-1">
                    {c.missing[m]}
                  </p>
                ))}
              </>
            ) : (
              <p className="text-neutral-600 dark:text-neutral-300">{c.resultEmpty}</p>
            )}
          </div>

          <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-3">{c.targetTitle}</h3>
            <label className="flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
              <span>{c.targetLabel}:</span>
              <select
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className={`${inputClass} w-auto`}
              >
                {TARGETS.map((t) => (
                  <option key={t} value={t}>
                    {formatGrade(t, 1)}
                  </option>
                ))}
              </select>
            </label>
            <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-200" aria-live="polite">
              {blockIPoints === null || blockIPoints < 200
                ? c.targetNeedsBlockI
                : needed === 'impossible' || needed === null
                  ? c.targetImpossible
                  : c.targetResult(
                      minTotalFor(target) as number,
                      needed.blockII,
                      formatGrade(Math.ceil(needed.perExam * 10) / 10, 1)
                    )}
            </p>
          </div>
        </div>
      )}

      {tab === 'convert' && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
            <label>
              <span className={labelClass}>{c.convertAverageLabel}</span>
              <input
                inputMode="decimal"
                value={avgInput}
                onChange={(e) => setAvgInput(e.target.value)}
                className={inputClass}
              />
            </label>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{c.convertHint}</p>
            {avgNote !== null && (
              <p
                className="mt-3 text-lg font-semibold text-primary-600 dark:text-primary-400"
                aria-live="polite"
              >
                {c.convertAverageResult(formatGrade(avgNote, 1))}
              </p>
            )}
          </div>
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
            <label>
              <span className={labelClass}>{c.convertTotalLabel}</span>
              <input
                inputMode="numeric"
                value={totalInput}
                onChange={(e) => setTotalInput(e.target.value)}
                className={inputClass}
              />
            </label>
            <p
              className="mt-3 text-lg font-semibold text-primary-600 dark:text-primary-400"
              aria-live="polite"
            >
              {totalNote !== null
                ? c.convertTotalResult(formatGrade(totalNote, 1))
                : total !== null && total < 300
                  ? c.convertTotalTooLow
                  : null}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
