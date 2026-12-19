/**
 * POST /api/feedback — in-app feedback for /admin/stats.
 *   { kind: "app",    rating: 1..5, comment?, lang?, iid? }   parent rates Bonifatus (stored, then mailed to the team)
 *   { kind: "result", rating: 1..5, action, resultId?, iid? } one-tap rating of a scan / calculation
 * Same privacy model as usage events (lib/stats/usage.ts). Rate-limited per
 * account / install / IP so a client loop cannot flood the table or the inbox.
 */
import { NextResponse } from 'next/server'
import { requireAuthApi } from '@/lib/auth/session'
import { getClientIp } from '@/lib/auth/turnstile'
import { takeToken } from '@/lib/stats/admin-auth'
import { cleanShort, recordFeedback, requestContext } from '@/lib/stats/usage'
import { kickTeamMessages, storeTeamMessage } from '@/lib/team-messages'

const RATED_ACTIONS = new Set([
  'report_scan',
  'calculator_preview',
  'grade_term_save',
  'grade_quick_save',
])

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ success: false, error: 'Invalid body' }, { status: 400 })
  }
  const kind = body.kind === 'app' || body.kind === 'result' ? body.kind : null
  const rating = Number(body.rating)
  if (!kind || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ success: false, error: 'Invalid feedback' }, { status: 400 })
  }
  const action = kind === 'result' ? cleanShort(body.action) : null
  if (kind === 'result' && (!action || !RATED_ACTIONS.has(action))) {
    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 })
  }
  const comment =
    kind === 'app' && typeof body.comment === 'string' ? body.comment.trim().slice(0, 2000) : ''

  const user = await requireAuthApi().catch(() => null)
  const ctx = await requestContext(req.headers, {
    bodyInstallId: body.iid,
    bodyLang: body.lang,
    userId: user?.id ?? null,
  })
  const who = ctx.userId || ctx.installId || getClientIp(req.headers) || 'unknown'
  if (!(await takeToken(`feedback:${kind}`, who, 10, 60 * 60 * 1000))) {
    return NextResponse.json({ success: false, error: 'Too many requests' }, { status: 429 })
  }

  // The message for the team is stored first; its mail follows in the background with retries.
  if (kind === 'app') {
    await storeTeamMessage({
      kind: 'feedback',
      rating,
      body: comment,
      meta: `${ctx.platform}${ctx.version ? ` ${ctx.version}` : ''} · ${ctx.lang ?? '?'} · ${ctx.country ?? '?'}`,
      userId: ctx.userId,
      installId: ctx.installId,
    })
    kickTeamMessages()
  }
  const recorded = recordFeedback(ctx, {
    kind,
    rating,
    comment: comment || null,
    action,
    resultId: typeof body.resultId === 'string' ? body.resultId : null,
  })
  // App feedback is already safe in team_messages: a failed count must not make the app resend it.
  if (kind === 'app') {
    await recorded.catch((err) => console.error('[feedback] stats write failed:', err.message))
  } else {
    await recorded
  }

  return NextResponse.json({ success: true })
}
