'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { notendurchschnittCopy } from '@/content/tools/notendurchschnitt'
import {
  BAVARIA_SUBJECTS,
  GRADE_MARKS,
  TENDENCY_STEPS,
  WRITTEN_SHARES,
  bavariaEligibility,
  calculateAverage,
  formatGrade,
  isGradeMark,
  markLabel,
  markValue,
  subjectGrade,
  tendencyStep,
  type GradeMark,
  type TendencyStepId,
  type WrittenShareId,
} from '@/lib/tools/notendurchschnitt'

const c = notendurchschnittCopy.form
const DEFAULT_SUBJECTS = ['Deutsch', 'Mathematik', 'Englisch']
const KM_URL = notendurchschnittCopy.sources[1].url
const BAVARIA_MARKS: GradeMark[] = ['1', '2', '3', '4', '5', '6']

const inputClass =
  'w-full rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 px-2 sm:px-3 py-2 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500'

type Tab = 'all' | 'subject' | 'bavaria'
type Mark = GradeMark | null

interface SubjectRow {
  name: string
  mark: Mark
  weight: number
}

function MarkSelect({
  label,
  value,
  onChange,
  marks = GRADE_MARKS,
}: {
  label: string
  value: Mark
  onChange: (m: Mark) => void
  marks?: readonly GradeMark[]
}) {
  return (
    <select
      aria-label={label}
      value={value ?? ''}
      onChange={(e) => onChange(isGradeMark(e.target.value) ? e.target.value : null)}
      className={inputClass}
    >
      <option value="">{c.noGrade}</option>
      {marks.map((m) => (
        <option key={m} value={m}>
          {markLabel(m)}
        </option>
      ))}
    </select>
  )
}

function Result({
  label,
  value,
  detail,
  empty,
}: {
  label: string
  value: string | null
  detail?: string
  empty: string
}) {
  return (
    <div
      className="mt-6 rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-6 text-center"
      aria-live="polite"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">{label}</p>
      {value !== null ? (
        <>
          <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">{value}</p>
          {detail && (
            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2">{detail}</p>
          )}
        </>
      ) : (
        <p className="text-neutral-600 dark:text-neutral-300">{empty}</p>
      )}
    </div>
  )
}

/** A list of grades (written or oral) for the subject-grade tab. */
function MarkList({
  title,
  hint,
  marks,
  onChange,
}: {
  title: string
  hint: string
  marks: Mark[]
  onChange: (marks: Mark[]) => void
}) {
  return (
    <fieldset className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
      <legend className="px-1 font-semibold text-neutral-900 dark:text-white">{title}</legend>
      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3">{hint}</p>
      <ul className="grid grid-cols-3 gap-2">
        {marks.map((m, i) => (
          <li key={i} className="flex items-center gap-1">
            <MarkSelect
              label={`${title}: ${c.gradeN(i + 1)}`}
              value={m}
              onChange={(v) => onChange(marks.map((x, j) => (j === i ? v : x)))}
            />
            {marks.length > 1 && (
              <button
                type="button"
                onClick={() => onChange(marks.filter((_, j) => j !== i))}
                aria-label={`${title}: ${c.removeGrade(i + 1)}`}
                className="h-9 w-6 shrink-0 rounded text-neutral-400 hover:text-error-600"
              >
                ×
              </button>
            )}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onChange([...marks, null])}
        className="mt-3 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
      >
        {c.addGrade}
      </button>
    </fieldset>
  )
}

export function NotendurchschnittRechner() {
  const [tab, setTab] = useState<Tab>('all')
  const [stepId, setStepId] = useState<TendencyStepId>('third')
  const [rows, setRows] = useState<SubjectRow[]>(() =>
    DEFAULT_SUBJECTS.map((name) => ({ name, mark: null, weight: 1 }))
  )
  const [written, setWritten] = useState<Mark[]>([null, null])
  const [oral, setOral] = useState<Mark[]>([null, null])
  const [shareId, setShareId] = useState<WrittenShareId>('1:1')
  const [bavaria, setBavaria] = useState<Mark[]>(() => BAVARIA_SUBJECTS.map(() => null))

  const step = tendencyStep(stepId)

  const all = useMemo(
    () =>
      calculateAverage(
        rows.map((r) => ({
          name: r.name,
          grade: r.mark === null ? null : markValue(r.mark, step),
          weight: r.weight,
        }))
      ),
    [rows, step]
  )
  const share = WRITTEN_SHARES.find((s) => s.id === shareId)?.written ?? 0.5
  const subject = useMemo(
    () =>
      subjectGrade(
        written.flatMap((m) => (m === null ? [] : [markValue(m, step)])),
        oral.flatMap((m) => (m === null ? [] : [markValue(m, step)])),
        share
      ),
    [written, oral, step, share]
  )
  // Bavarian Jahresfortgangsnoten are whole grades ('1' … '6').
  const by = useMemo(
    () =>
      calculateAverage(
        BAVARIA_SUBJECTS.map((name, i) => ({
          name,
          grade: bavaria[i] === null ? null : Number(bavaria[i]),
          weight: 1,
        }))
      ),
    [bavaria]
  )
  const bavariaComplete = by.counted === BAVARIA_SUBJECTS.length

  // First result per tab and page view → `calculator_result` (no grades are sent).
  const reported = useRef(new Set<Tab>())
  const hasResult =
    tab === 'all'
      ? all.exact !== null
      : tab === 'subject'
        ? subject.exact !== null
        : bavariaComplete
  useEffect(() => {
    if (!hasResult || reported.current.has(tab)) return
    reported.current.add(tab)
    window.bonifatusTrack?.('calculator_result', { source: 'notendurchschnitt', mode: tab })
  }, [hasResult, tab])

  const updateRow = (i: number, patch: Partial<SubjectRow>) =>
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)))

  const tendencyPicker = (
    <label className="flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300 mb-4">
      <span>{c.tendencyLabel}:</span>
      <select
        value={stepId}
        onChange={(e) => setStepId(e.target.value as TendencyStepId)}
        className={`${inputClass} w-auto`}
      >
        {TENDENCY_STEPS.map((s) => (
          <option key={s.id} value={s.id}>
            {c.tendencyOptions[s.id]}
          </option>
        ))}
      </select>
    </label>
  )

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        className="grid grid-cols-3 gap-1 sm:gap-2 rounded-xl bg-neutral-100 dark:bg-neutral-900 p-1"
      >
        {(['all', 'subject', 'bavaria'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-2 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              tab === t
                ? 'bg-white dark:bg-neutral-800 text-primary-600 dark:text-primary-400 shadow-sm'
                : 'text-neutral-600 dark:text-neutral-300'
            }`}
          >
            {c.tabs[t]}
          </button>
        ))}
      </div>

      {tab === 'all' && (
        <div>
          {tendencyPicker}
          <div className="grid grid-cols-[1fr_4.5rem_5.5rem_2rem] sm:grid-cols-[1fr_5rem_6rem_2rem] gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{c.subjectHeader}</span>
            <span>{c.gradeHeader}</span>
            <span>{c.weightHeader}</span>
            <span />
          </div>
          <ul className="space-y-2">
            {rows.map((row, i) => (
              <li
                key={i}
                className="grid grid-cols-[1fr_4.5rem_5.5rem_2rem] sm:grid-cols-[1fr_5rem_6rem_2rem] gap-2 items-center"
              >
                <input
                  type="text"
                  aria-label={c.subjectHeader}
                  placeholder={c.subjectPlaceholder}
                  value={row.name}
                  onChange={(e) => updateRow(i, { name: e.target.value })}
                  className={`${inputClass} min-w-0`}
                />
                <MarkSelect
                  label={`${c.gradeHeader}: ${row.name}`}
                  value={row.mark}
                  onChange={(mark) => updateRow(i, { mark })}
                />
                <select
                  aria-label={`${c.weightHeader}: ${row.name}`}
                  value={row.weight}
                  onChange={(e) => updateRow(i, { weight: Number(e.target.value) })}
                  className={inputClass}
                >
                  {c.weightOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}
                  aria-label={c.removeSubject(row.name)}
                  className="h-9 w-8 rounded-lg text-neutral-400 hover:text-error-600 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setRows((rs) => [...rs, { name: '', mark: null, weight: 1 }])}
            className="mt-3 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
          >
            {c.addSubject}
          </button>
          <Result
            label={c.resultLabel}
            value={all.truncated !== null ? formatGrade(all.truncated) : null}
            detail={
              all.exact !== null
                ? c.resultDetail(all.counted, formatGrade(all.exact, 4))
                : undefined
            }
            empty={c.resultEmpty}
          />
        </div>
      )}

      {tab === 'subject' && (
        <div>
          {tendencyPicker}
          <div className="grid sm:grid-cols-2 gap-4">
            <MarkList
              title={c.writtenTitle}
              hint={c.writtenHint}
              marks={written}
              onChange={setWritten}
            />
            <MarkList title={c.oralTitle} hint={c.oralHint} marks={oral} onChange={setOral} />
          </div>
          <label className="mt-4 flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
            <span>{c.shareLabel}:</span>
            <select
              value={shareId}
              onChange={(e) => setShareId(e.target.value as WrittenShareId)}
              className={`${inputClass} w-auto`}
            >
              {WRITTEN_SHARES.map((s) => (
                <option key={s.id} value={s.id}>
                  {c.shareOptions[s.id]}
                </option>
              ))}
            </select>
          </label>
          <Result
            label={c.subjectResultLabel}
            value={subject.truncated !== null ? formatGrade(subject.truncated) : null}
            detail={
              subject.basis === 'both'
                ? c.subjectAverages(
                    formatGrade(subject.written as number),
                    formatGrade(subject.oral as number)
                  )
                : subject.basis === 'written' || subject.basis === 'oral'
                  ? c.subjectOnly[subject.basis]
                  : undefined
            }
            empty={c.subjectEmpty}
          />
        </div>
      )}

      {tab === 'bavaria' && (
        <div>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 mb-3">{c.bavariaIntro}</p>
          <ul className="space-y-2">
            {BAVARIA_SUBJECTS.map((name, i) => (
              <li key={name} className="grid grid-cols-[1fr_5rem] gap-2 items-center">
                <span className="text-neutral-900 dark:text-white">{name}</span>
                <MarkSelect
                  label={`${c.gradeHeader}: ${name}`}
                  value={bavaria[i]}
                  marks={BAVARIA_MARKS}
                  onChange={(mark) => setBavaria((bs) => bs.map((b, j) => (j === i ? mark : b)))}
                />
              </li>
            ))}
          </ul>
          <div
            className="mt-6 rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-6 text-center"
            aria-live="polite"
          >
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">{c.resultLabel}</p>
            {bavariaComplete && by.truncated !== null ? (
              <>
                <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                  {formatGrade(by.truncated)}
                </p>
                <p className="text-neutral-700 dark:text-neutral-200 mt-3">
                  {c.bavariaResult[bavariaEligibility(by.truncated)]}
                </p>
                {bavariaEligibility(by.truncated) === 'none' && (
                  <a
                    href={KM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm text-primary-600 dark:text-primary-400 underline"
                  >
                    km.bayern.de
                  </a>
                )}
              </>
            ) : (
              <p className="text-neutral-600 dark:text-neutral-300">{c.bavariaEmpty}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
