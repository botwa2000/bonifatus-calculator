/**
 * POST /api/contact { name, email, subject, message }: the contact form.
 * The message is stored first (lib/team-messages.ts); success means it is in the database. The
 * mail to the team follows in the background and is retried until it is sent.
 */
import { NextResponse } from 'next/server'
import { requireAuthApi } from '@/lib/auth/session'
import { getClientIp } from '@/lib/auth/turnstile'
import { takeToken } from '@/lib/stats/admin-auth'
import { recordFeedback, requestContext } from '@/lib/stats/usage'
import { kickTeamMessages, storeTeamMessage } from '@/lib/team-messages'

const MAX_LENGTH = { name: 200, email: 200, subject: 500, message: 5000 }

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const fields = {} as Record<keyof typeof MAX_LENGTH, string>
    for (const [key, max] of Object.entries(MAX_LENGTH) as [keyof typeof MAX_LENGTH, number][]) {
      const value = body?.[key]
      if (typeof value !== 'string' || !value.trim()) {
        return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
      }
      if (value.length > max) {
        return NextResponse.json({ error: 'Input too long' }, { status: 400 })
      }
      fields[key] = value.trim()
    }
    const { name, email, subject, message } = fields
    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    const user = await requireAuthApi().catch(() => null)
    const who = user?.id || getClientIp(request.headers) || 'unknown'
    if (!(await takeToken('contact', who, 10, 60 * 60 * 1000))) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }

    const ctx = await requestContext(request.headers, { userId: user?.id ?? null }).catch(
      () => null
    )
    await storeTeamMessage({
      kind: 'contact',
      name,
      replyTo: email,
      subject,
      body: message,
      userId: user?.id ?? null,
      installId: ctx?.installId ?? null,
    })
    kickTeamMessages()

    // Count for /admin/stats: subject + message only, never the name or the address.
    if (ctx) {
      recordFeedback(ctx, {
        kind: 'contact',
        comment: `${subject}\n\n${message}`.slice(0, 2000),
      }).catch((err) => console.error('[contact] stats write failed:', err.message))
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[contact] message not stored:', (err as Error).message)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
