const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
assert(!/data:image\/jpeg;base64,|sb_secret_|notion-file-block|service_role/.test(src))
const code=src.slice(src.indexOf('function pending()'),src.indexOf('setInterval('))
let versions={a:1},base={a:'old'},payload=JSON.stringify,db={pages:[{id:'a',name:'new'}]},session={expires_at:1e12,user:{id:'u'}},busy=false,reconcile=false,inbox=new Map(),client=null,config={},route='pages',who='Test',localStorage={setItem(){}},queueCloud=()=>{},status={},$=()=>status,calls=[]
let api=async(path,method,data)=>{calls.push(method);assert(path.includes('revision=eq.1'));return [data]}
eval(code+`
;(async()=>{
await runCloud();await runCloud()
assert.deepEqual(calls,['PATCH']);assert.equal(versions.a,2)
assert.equal(pending().length,0)
console.log('One changed page, one conditional write, zero idle reads')
})()`)

// Auth helpers: password rules, email-link parsing, error wording
{
const pick=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b))
const auth=new Function(pick('function parseAuthLink(','async function authCall(')+';return {parseAuthLink,pwCheck,authError}')()
assert.equal(auth.pwCheck('short','short'),'Use at least 8 characters.')
assert.equal(auth.pwCheck('longenough','longenougj'),'Passwords do not match.')
assert.equal(auth.pwCheck('longenough','longenough'),'')
let inv=auth.parseAuthLink('#access_token=abc&expires_in=3600&refresh_token=r&token_type=bearer&type=invite','')
assert.equal(inv.type,'invite');assert.equal(inv.access_token,'abc');assert.equal(inv.refresh_token,'r')
assert.equal(auth.parseAuthLink('#access_token=x&type=recovery','').type,'recovery')
assert.equal(auth.parseAuthLink('','?code=abcdef123456').code,'abcdef123456')
assert.deepEqual(auth.parseAuthLink('','?token_hash=h1&type=invite'),{type:'invite',token_hash:'h1'})
assert.match(auth.parseAuthLink('#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired','').error,/expired/)
assert.equal(auth.parseAuthLink('',''),null)
assert.equal(auth.parseAuthLink('#heading','?demo=1'),null)
assert.match(auth.authError({error_code:'otp_expired'},403),/expired/)
assert.match(auth.authError({error_code:'same_password'},422),/different/)
assert(/temp_password:false/.test(src)&&/resetPasswordForEmail|\/auth\/v1\/recover\?redirect_to=/.test(src))
console.log('Auth helpers: password rules, invite/recovery links, error wording')
}

// ridge-invite edge function: input rules and CORS, without Deno
{
const fs=require('node:fs'),ts=fs.readFileSync('supabase/functions/ridge-invite/index.ts','utf8')
const m=require('node:module');process.removeAllListeners('warning')
if(!m.stripTypeScriptTypes)console.log('ridge-invite: skipped (needs Node 22.13+)');else{
const block=ts.split('// pure:start')[1].split('// pure:end')[0].split('\n').slice(1).join('\n')
const fn=new Function(m.stripTypeScriptTypes(block)+';return {allowOrigin,checkInput}')()
assert.deepEqual(fn.checkInput({name:'Kyle',email:' Kyle@Example.com ',action:'link'}),{name:'Kyle',email:'kyle@example.com',action:'link'})
assert.equal(fn.checkInput({name:'Kyle',email:'k@x.io'}).action,'email')
assert(fn.checkInput({name:'Archer',email:'a@x.io'}).error)
assert(fn.checkInput({name:'Micah',email:'nope'}).error)
assert(fn.checkInput(null).error)
assert(fn.allowOrigin('https://blackhawk12222.github.io')&&fn.allowOrigin('http://localhost:8000')&&fn.allowOrigin('http://127.0.0.1:5500'))
assert(!fn.allowOrigin('https://evil.example')&&!fn.allowOrigin('https://blackhawk12222.github.io.evil.com')&&!fn.allowOrigin(null))
assert(/name !== 'Archer'\) return reply\(403/.test(ts)&&/inviteUserByEmail/.test(ts)&&/generateLink/.test(ts)&&/upsert\(\{ id: userId, name \}/.test(ts))
assert(!/sb_secret_|eyJhbGci/.test(ts))
console.log('ridge-invite: Archer-only, input rules, CORS origins')
}}
