'use client'

import { useEffect } from 'react'

const AUTH_URL    = process.env.NEXT_PUBLIC_AUTH_URL ?? 'https://auth.rabbit-loop.com'
const STORAGE_KEY = 'rl-app-reg'
const TTL_MS      = 60 * 60 * 1000  // at most once an hour

/**
 * Invisible: adds Icon Builder to the account's "Recently used" list on the sign-in site
 * (auth.rabbit-loop.com/account). The shared .rabbit-loop.com sign-in cookie goes with the request,
 * so the sign-in site knows who it is. It's only a list; it doesn't grant or remove any access.
 */
export default function RegisterApp({ signedIn }: { signedIn: boolean }) {
  useEffect(() => {
    if (!signedIn) return
    try {
      const last = parseInt(localStorage.getItem(STORAGE_KEY) ?? '0', 10)
      if (Date.now() - last < TTL_MS) return
    } catch {}

    fetch(`${AUTH_URL}/api/auth/register-app`, {
      method:      'POST',
      credentials: 'include',
      headers:     { 'Content-Type': 'application/json' },
      body:        JSON.stringify({ appName: 'Icon Builder', appUrl: 'https://icons.rabbit-loop.com' }),
    })
      .then(res => { if (res.ok) { try { localStorage.setItem(STORAGE_KEY, String(Date.now())) } catch {} } })
      .catch(() => {})
  }, [signedIn])

  return null
}
