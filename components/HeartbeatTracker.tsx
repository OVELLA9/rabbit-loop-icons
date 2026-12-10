'use client'
import { useEffect } from 'react'

function getSessionId(): string {
  let id = sessionStorage.getItem('rl-presence-id')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('rl-presence-id', id)
  }
  return id
}

// "People using it right now" on the admin dashboard: an anonymous random id, sent to the sign-in site
// (which holds the database key, so Icon Builder doesn't have to).
const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL ?? 'https://auth.rabbit-loop.com'

async function sendHeartbeat() {
  try {
    await fetch(`${AUTH_URL}/api/auth/heartbeat`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ sessionId: getSessionId(), app: 'icon-builder' }),
    })
  } catch {}
}

export default function HeartbeatTracker() {
  useEffect(() => {
    sendHeartbeat()
    const interval = setInterval(sendHeartbeat, 60_000)
    return () => clearInterval(interval)
  }, [])

  return null
}
