'use client'

import { useEffect, useRef, useState } from 'react'
import { prozentNoteCopy } from '@/content/tools/prozent-in-note'
import {
  EXAMPLE_CUSTOM_KEY,
  GRADE_NAMES,
  abiturMark,
  abiturPoints,
  customGrade,
  ihkGrade,
  isPercent,
  isValidCustomKey,
  percentOf,
} from '@/lib/tools/prozent-note'
import { formatGrade } from '@/lib/tools/notendurchschnitt'

const c = prozentNoteCopy.form
type Key = 'custom' | 'abitur' | 'ihk'
type InputMode = 'percent' | 'points'

const inputClass =
  'w-full rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 px-2 sm:px-3 py-2 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500'
const labelClass = 'block text-sm text-neutral-600 dark:text-neutral-300 mb-1'

function parseNumber(s: string): number | null {
  const t = s.trim().replace(',', '.')
  if (!t) return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

const toField = (n: number) => String(n).replace('.', ',')

export function ProzentNoteRechner() {
  const [inputMode, setInputMode] = useState<InputMode>('percent')
  const [percentInput, setPercentInput] = useState('')
  const [achieved, setAchieved] = useState('')
  const [max, setMax] = useState('')
  const [key, setKey] = useState<Key>('custom')
  const [custom, setCustom] = useState<string[]>(() => EXAMPLE_CUSTOM_KEY.map(toField))

  const percent =
    inputMode === 'percent'
      ? parseNumber(percentInput)
      : percentOf(parseNumber(achieved), parseNumber(max))
  const touched =
    inputMode === 'percent'
      ? percentInput.trim() !== ''
      : achieved.trim() !== '' && max.trim() !== ''
  const valid = percent !== null && isPercent(percent)

  const mins = custom.map(parseNumber)
  const customOk = isValidCustomKey(mins)
  const isExample = custom.every((v, i) => parseNumber(v) === EXAMPLE_CUSTOM_KEY[i])

  let result: string | null = null
  if (valid) {
    if (key === 'abitur') {
      const points = abiturPoints(percent) as number
      result = c.resultPoints(points, abiturMark(points))
    } else if (key === 'ihk') {
      const g = ihkGrade(percent) as number
      result = c.resultGrade(g, GRADE_NAMES[g])
    } else if (customOk) {
      const g = customGrade(percent, mins) as number
      result = c.resultGrade(g, GRADE_NAMES[g])
    }
  }

  // First result per key and page view → `calculator_result` (no values are sent).
  const reported = useRef(new Set<Key>())
  useEffect(() => {
    if (result === null || reported.current.has(key)) return
    reported.current.add(key)
    window.bonifatusTrack?.('calculator_result', { source: 'prozent', mode: key })
  }, [result, key])

  return (
    <div className="space-y-6">
      <div className="flex gap-4 text-sm" role="radiogroup" aria-label={c.inputModeLabel}>
        {(['percent', 'points'] as const).map((m) => (
          <label
            key={m}
            className="flex items-center gap-1.5 text-neutral-700 dark:text-neutral-200"
          >
            <input
              type="radio"
              name="input-mode"
              checked={inputMode === m}
              onChange={() => setInputMode(m)}
            />
            {c.inputModes[m]}
          </label>
        ))}
      </div>

      {inputMode === 'percent' ? (
        <label className="block">
          <span className={labelClass}>{c.percentLabel}</span>
          <input
            inputMode="decimal"
            value={percentInput}
            onChange={(e) => setPercentInput(e.target.value)}
            className={`${inputClass} sm:w-40`}
          />
          <span className="mt-1 block text-xs text-neutral-500 dark:text-neutral-400">
            {c.hint}
          </span>
        </label>
      ) : (
        <div>
          <div className="grid grid-cols-2 gap-3 sm:w-80">
            <label>
              <span className={labelClass}>{c.achievedLabel}</span>
              <input
                inputMode="decimal"
                value={achieved}
                onChange={(e) => setAchieved(e.target.value)}
                className={inputClass}
              />
            </label>
            <label>
              <span className={labelClass}>{c.maxLabel}</span>
              <input
                inputMode="decimal"
                value={max}
                onChange={(e) => setMax(e.target.value)}
                className={inputClass}
              />
            </label>
          </div>
          {valid && (
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              {c.percentValue(formatGrade(percent, 1))}
            </p>
          )}
        </div>
      )}

      <label className="block">
        <span className={labelClass}>{c.keyLabel}</span>
        <select
          value={key}
          onChange={(e) => setKey(e.target.value as Key)}
          className={`${inputClass} sm:w-auto`}
        >
          {(['custom', 'abitur', 'ihk'] as const).map((k) => (
            <option key={k} value={k}>
              {c.keys[k]}
            </option>
          ))}
        </select>
      </label>

      {key === 'custom' && (
        <fieldset className="rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
          <legend className="px-1 font-semibold text-neutral-900 dark:text-white">
            {c.customTitle}
          </legend>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3">{c.customHint}</p>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {custom.map((v, i) => (
              <label key={i}>
                <span className="block text-xs text-neutral-600 dark:text-neutral-300 mb-1">
                  {c.customGradeLabel(i + 1)}
                </span>
                <div className="flex items-center gap-1">
                  <input
                    inputMode="decimal"
                    value={v}
                    onChange={(e) =>
                      setCustom((cs) => cs.map((x, j) => (j === i ? e.target.value : x)))
                    }
                    className={inputClass}
                  />
                  <span className="text-sm text-neutral-500">%</span>
                </div>
              </label>
            ))}
          </div>
          {!customOk && (
            <p className="mt-2 text-sm text-error-600 dark:text-error-400">{c.customInvalid}</p>
          )}
          {!isExample && (
            <button
              type="button"
              onClick={() => setCustom(EXAMPLE_CUSTOM_KEY.map(toField))}
              className="mt-3 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
            >
              {c.customReset}
            </button>
          )}
        </fieldset>
      )}

      <div
        className="rounded-2xl bg-primary-50 dark:bg-primary-900/20 p-6 text-center"
        aria-live="polite"
      >
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">{c.resultLabel}</p>
        {result !== null ? (
          <>
            <p className="text-3xl sm:text-4xl font-bold text-primary-600 dark:text-primary-400">
              {result}
            </p>
            {key === 'custom' && isExample && (
              <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2">{c.exampleNote}</p>
            )}
          </>
        ) : (
          <p className="text-neutral-600 dark:text-neutral-300">
            {touched && !valid ? c.resultInvalid : c.resultEmpty}
          </p>
        )}
      </div>
    </div>
  )
}
