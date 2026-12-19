// Ridge Paper · ridge-join
// Someone with Archer's current invite link makes their own account.
// The link's code is swapped for a new one as soon as it is used, so a
// forwarded link only ever works once.
// Deploy with JWT verification OFF (the person has no account yet). The code is the credential.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
import { createClient } from 'npm:@supabase/supabase-js@2'

// pure:start (plain logic, unit-tested by test.cjs)
const TEAM = ['Kyle', 'Micah', 'Daniel']
function allowOrigin(origin: string | null): boolean {
  return origin === 'https://blackhawk12222.github.io' || /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin || '')
}
function checkJoin(body: any): { code: string, name: string, email: string, password: string } | { error: string } {
  const code = typeof body?.code === 'string' ? body.code.trim() : ''
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body?.password === 'string' ? body.password : ''
  if (!/^[0-9a-f]{64}$/.test(code)) return { error: 'This invite link is not valid. Ask Archer for a new one.' }
  if (!TEAM.includes(name)) return { error: 'Pick your name.' }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'Enter a valid email address.' }
  if (password.length < 8) return { error: 'Use at least 8 characters for your password.' }
  if (password.length > 72) return { error: 'Use 72 characters or fewer for your password.' }
  return { code, name, email, password }
}
function newCode(): string {
  return (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, '')
}
// pure:end

function cors(origin: string | null): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': allowOrigin(origin) ? origin! : 'https://blackhawk12222.github.io',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  }
}

const USED = 'This invite link was already used or replaced. Ask Archer for a new one.'

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('Origin')
  const headers = { ...cors(origin), 'Content-Type': 'application/json' }
  const reply = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers })
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) })
  if (req.method !== 'POST') return reply(405, { error: 'Use POST.' })
  if (origin && !allowOrigin(origin)) return reply(403, { error: 'Origin not allowed.' })

  let body: unknown
  try { body = await req.json() } catch { return reply(400, { error: 'Send JSON.' }) }
  const input = checkJoin(body)
  if ('error' in input) return reply(400, { error: input.error })
  const { code, name, email, password } = input

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  // 1. The code must be the current one, and the name still open.
  const { data: cur } = await admin.from('ridge_invite').select('code').eq('id', 1).maybeSingle()
  if (!cur || cur.code !== code) return reply(410, { error: USED })
  const { data: taken } = await admin.from('ridge_members').select('id').eq('name', name).maybeSingle()
  if (taken) return reply(409, { error: name + ' already has an account. Sign in instead, or use Forgot password.' })

  // 2. Claim the code in one step: only one person can swap it.
  const fresh = newCode()
  const { data: claimed, error: claimErr } = await admin.from('ridge_invite')
    .update({ code: fresh, changed_at: new Date().toISOString() }).eq('id', 1).eq('code', code).select('id')
  if (claimErr) return reply(500, { error: 'Could not check the invite. Try again.' })
  if (!claimed?.length) return reply(410, { error: USED })
  // If setup fails below, give the same person another try with the same link.
  const restore = () => admin.from('ridge_invite').update({ code }).eq('id', 1).eq('code', fresh)

  // 3. Make the account with their own email and password.
  const { data: made, error: makeErr } = await admin.auth.admin.createUser({
    email, password, email_confirm: true, user_metadata: { ridge_name: name },
  })
  if (makeErr || !made?.user) {
    await restore()
    const m = makeErr?.message || ''
    if (/already|registered|exists/i.test(m)) return reply(409, { error: 'That email already has an account. Sign in, or use Forgot password.' })
    if (/password/i.test(m)) return reply(400, { error: m })
    return reply(400, { error: m || 'Could not create the account.' })
  }

  // 4. Put them on the team.
  const { error: addErr } = await admin.from('ridge_members').insert({ id: made.user.id, name })
  if (addErr) {
    await admin.auth.admin.deleteUser(made.user.id)
    await restore()
    return reply(409, { error: name + ' already has an account. Sign in instead.' })
  }

  return reply(200, { ok: true, name })
})
