// Ridge Paper · ridge-invite
// Lets Archer invite Kyle, Micah or Daniel to the team notebook.
// Deploy with JWT verification ON. SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
import { createClient } from 'npm:@supabase/supabase-js@2'

const SITE = 'https://blackhawk12222.github.io/ridge-paper/'

// pure:start (plain logic, unit-tested by test.cjs)
const TEAM = ['Kyle', 'Micah', 'Daniel']
function allowOrigin(origin: string | null): boolean {
  return origin === 'https://blackhawk12222.github.io' || /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(origin || '')
}
function checkInput(body: any): { name: string, email: string, action: string } | { error: string } {
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const action = body?.action === 'link' ? 'link' : 'email'
  if (!TEAM.includes(name)) return { error: 'Pick Kyle, Micah or Daniel.' }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'Enter a valid email address.' }
  return { name, email, action }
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

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('Origin')
  const headers = { ...cors(origin), 'Content-Type': 'application/json' }
  const reply = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers })
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) })
  if (req.method !== 'POST') return reply(405, { error: 'Use POST.' })
  if (origin && !allowOrigin(origin)) return reply(403, { error: 'Origin not allowed.' })

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  // 1. Caller must be signed in and be Archer in ridge_members.
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
  if (!token) return reply(401, { error: 'Sign in first.' })
  const { data: who, error: whoErr } = await admin.auth.getUser(token)
  if (whoErr || !who?.user) return reply(401, { error: 'Sign in again.' })
  const { data: me } = await admin.from('ridge_members').select('name').eq('id', who.user.id).maybeSingle()
  if (me?.name !== 'Archer') return reply(403, { error: 'Only Archer can invite teammates.' })

  // 2. Validate input.
  let body: unknown
  try { body = await req.json() } catch { return reply(400, { error: 'Send JSON.' }) }
  const input = checkInput(body)
  if ('error' in input) return reply(400, { error: input.error })
  const { name, email, action } = input

  // That first name must not already belong to a different account.
  if (email === (who.user.email || '').toLowerCase()) return reply(400, { error: 'That is your own account.' })
  const { data: taken } = await admin.from('ridge_members').select('id').eq('name', name).maybeSingle()
  if (taken) {
    const { data: holder } = await admin.auth.admin.getUserById(taken.id)
    if ((holder?.user?.email || '').toLowerCase() !== email) return reply(409, { error: name + ' is already linked to another account.' })
  }

  // 3. Invite (email or link), or find the existing account.
  let userId: string | undefined
  let link: string | undefined
  let existing = false
  if (action === 'link') {
    const r = await admin.auth.admin.generateLink({ type: 'invite', email, options: { redirectTo: SITE } })
    if (!r.error) { userId = r.data.user?.id; link = r.data.properties?.action_link }
    else if (/already|registered|exists/i.test(r.error.message)) {
      existing = true
      const rec = await admin.auth.admin.generateLink({ type: 'recovery', email, options: { redirectTo: SITE } })
      if (rec.error) return reply(400, { error: rec.error.message })
      userId = rec.data.user?.id; link = rec.data.properties?.action_link
    } else return reply(400, { error: r.error.message })
  } else {
    const r = await admin.auth.admin.inviteUserByEmail(email, { redirectTo: SITE, data: { ridge_name: name } })
    if (!r.error) userId = r.data.user?.id
    else if (/already|registered|exists/i.test(r.error.message)) existing = true
    else if (/rate|limit/i.test(r.error.message)) return reply(429, { error: 'Supabase email limit reached. Use Copy invite link instead.' })
    else return reply(400, { error: r.error.message })
  }
  if (!userId) {
    for (let page = 1; page <= 10 && !userId; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 })
      if (error) return reply(500, { error: error.message })
      userId = data.users.find((u) => (u.email || '').toLowerCase() === email)?.id
      if (data.users.length < 200) break
    }
  }
  if (!userId) return reply(404, { error: 'Could not find that account.' })
  if (userId === who.user.id) return reply(400, { error: 'That is your own account.' })
  const { data: row } = await admin.from('ridge_members').select('name').eq('id', userId).maybeSingle()
  if (row && row.name !== name) return reply(409, { error: 'That email is already on the team as ' + row.name + '.' })

  // 4. Add them to the team.
  const { error: upErr } = await admin.from('ridge_members').upsert({ id: userId, name }, { onConflict: 'id' })
  if (upErr) return reply(400, { error: upErr.message })

  return reply(200, { ok: true, name, existing, ...(link ? { link } : {}) })
})
