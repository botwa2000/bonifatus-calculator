import { beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({
  state: new Map<string, string>(),
  locked: false,
  sendEmail: vi.fn(),
}))

vi.mock('@/lib/email/service', () => ({ sendEmail: h.sendEmail }))
vi.mock('@/lib/stats/classify', () => ({ autoClassify: vi.fn().mockResolvedValue(undefined) }))
vi.mock('@/lib/db/client', () => {
  const query = vi.fn(async (sql: string, p: unknown[] = []) => {
    if (sql.includes('pg_try_advisory_lock')) return { rows: [{ got: !h.locked }] }
    if (sql.startsWith('SELECT value FROM stats_config')) {
      const value = h.state.get(p[0] as string)
      return { rows: value === undefined ? [] : [{ value }] }
    }
    if (sql.includes('INSERT INTO stats_config')) h.state.set(p[0] as string, p[1] as string)
    return { rows: [] }
  })
  return { pool: { query, connect: async () => ({ query, release: () => {} }) } }
})

import { runSeasonDigest } from '@/lib/stats/season-digest'

const monday = new Date('2026-12-21T06:05:00Z')

describe('runSeasonDigest', () => {
  beforeEach(() => {
    h.state.clear()
    h.locked = false
    h.sendEmail.mockReset().mockResolvedValue(true)
  })

  it('mails the contact address once per Monday', async () => {
    expect(await runSeasonDigest(monday)).toBe('sent')
    expect(await runSeasonDigest(monday)).toBe('nothing')
    expect(h.sendEmail).toHaveBeenCalledTimes(1)
    expect(h.sendEmail.mock.calls[0][0].to).toBe('contact@bonifatus.com')
  })

  it('gives up after three failed sends', async () => {
    h.sendEmail.mockResolvedValue(false)
    for (let i = 0; i < 5; i++) await runSeasonDigest(monday)
    expect(h.sendEmail).toHaveBeenCalledTimes(3)
  })

  it('leaves it to the process that holds the lock', async () => {
    h.locked = true
    expect(await runSeasonDigest(monday)).toBe('nothing')
    expect(h.sendEmail).not.toHaveBeenCalled()
  })
})
