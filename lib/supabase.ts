import { createClient } from '@supabase/supabase-js'

// Outside a browser, supabase-js starts a session-refresh timer for every client it
// creates (every 30 s), and nothing ever stops it, so the client can never be freed
// from memory. We create clients on requests, so that slowly fills the server. None of
// these clients keep a signed-in session, so the timer and the session storage are off.
// Same fix as rabbit-loop-web/lib/supabase.ts. Use this instead of createClient.
const SERVER_AUTH = {
  autoRefreshToken:   false,
  persistSession:     false,
  detectSessionInUrl: false,
}

/** A client with the public (anon) key, for server code. */
export function anonClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: SERVER_AUTH },
  )
}
