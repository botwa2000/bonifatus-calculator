import { describe, expect, it } from 'vitest'
import { createTranslator } from 'next-intl'
import de from '@/messages/de.json'
import en from '@/messages/en.json'
import es from '@/messages/es.json'
import fr from '@/messages/fr.json'
import it_ from '@/messages/it.json'
import ru from '@/messages/ru.json'

const all = { de, en, es, fr, it: it_, ru }

const parent = (locale: keyof typeof all) =>
  createTranslator({ locale, messages: all[locale] as typeof en, namespace: 'parent' })

describe('points on the web', () => {
  it.each([
    [1, '1 балл'],
    [3, '3 балла'],
    [11, '11 баллов'],
    [21, '21 балл'],
    [56, '56 баллов'],
    [5.5, '5.5 балла'],
  ])('Russian: %s', (n, text) => {
    expect(parent('ru')('totalPts', { pts: String(n), count: n })).toBe(text)
  })

  it('every locale renders every points message', () => {
    for (const locale of Object.keys(all) as (keyof typeof all)[]) {
      const t = parent(locale)
      const texts = [
        t('totalPts', { pts: '56', count: 56 }),
        t('pendingBonus', { value: '56', count: 56 }),
        t('confirmSettlementBody', { pts: '56', count: 56, childName: 'Max' }),
      ]
      for (const text of texts) expect(text).toMatch(/56 (pts|Pkt\.|Punkte|баллов)/)
    }
  })
})
