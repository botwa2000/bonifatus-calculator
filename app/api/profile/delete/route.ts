import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { requireAuthApi } from '@/lib/auth/session'
import { deleteAccount } from '@/lib/db/queries/profile'
import { db } from '@/lib/db/client'
import { users } from '@/drizzle/schema/auth'
import { eq } from 'drizzle-orm'

/**
 * Delete the signed-in account (web Profile → Danger zone, app Settings → Delete account).
 *
 * Confirmation: accounts with a password type it again; accounts created with Google or
 * Apple have no password and type their e-mail address instead. `errorCode` lets the
 * clients show a translated message:
 *   password_required | wrong_password | email_required | email_mismatch
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuthApi()
    if (!user) {
      return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const [account] = await db
      .select({ password: users.password, email: users.email })
      .from(users)
      .where(eq(users.id, user.id))
      .limit(1)
    if (!account) {
      return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })
    }

    const refuse = (errorCode: string, error: string) =>
      NextResponse.json({ success: false, errorCode, error }, { status: 400 })

    if (account.password) {
      const password = typeof body?.password === 'string' ? body.password : ''
      if (!password)
        return refuse('password_required', 'Enter your password to delete your account')
      if (!(await bcrypt.compare(password, account.password)))
        return refuse('wrong_password', 'Incorrect password')
    } else {
      const typed = typeof body?.confirmEmail === 'string' ? body.confirmEmail.trim() : ''
      if (!typed)
        return refuse('email_required', 'Enter your e-mail address to delete your account')
      if (typed.toLowerCase() !== (account.email ?? '').toLowerCase())
        return refuse('email_mismatch', 'The e-mail address does not match this account')
    }

    await deleteAccount(user.id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete account error:', error)
    return NextResponse.json(
      { success: false, error: 'Unexpected error while deleting account' },
      { status: 500 }
    )
  }
}
