import { cookies } from 'next/headers'

// Icon Builder has NO master database key. Everything it needs about the signed-in person comes from
// the sign-in site (auth.rabbit-loop.com/api/auth/session), which also says whether they have Premium.
// "Recently used" and the live-users heartbeat are sent from the browser to the sign-in site too
// (components/RegisterApp.tsx, components/HeartbeatTracker.tsx).

export interface SessionUser {
  id:      string
  email:   string
  premium: boolean
}

export async function getSession(): Promise<SessionUser | null> {
  try {
    const cookieStore  = await cookies()
    const cookieHeader = cookieStore.getAll().map(c => `${c.name}=${c.value}`).join('; ')

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_AUTH_URL}/api/auth/session`,
      { headers: { Cookie: cookieHeader }, cache: 'no-store' }
    )

    if (!res.ok) return null
    const data = await res.json()
    if (!data.user) return null
    return { id: data.user.id, email: data.user.email, premium: data.user.premium === true }
  } catch {
    return null
  }
}
