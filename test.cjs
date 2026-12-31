const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
assert(!/data:image\/jpeg;base64,|sb_secret_|notion-file-block|service_role/.test(src))
const code=src.slice(src.indexOf('function pending()'),src.indexOf('setInterval('))
let versions={a:1},base={a:'old'},payload=JSON.stringify,db={pages:[{id:'a',name:'new'}]},session={expires_at:1e12,user:{id:'u'}},busy=false,reconcile=false,inbox=new Map(),client=null,config={},route='pages',who='Test',localStorage={setItem(){}},queueCloud=()=>{},status={},$=()=>status,calls=[],offlineMode=false,snapshot=()=>{},freshSession=async()=>session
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

// Phase 1: lock inheritance, edit rights, due-date labels, server guard
{
const pick=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b))
const make=new Function('who','db',
 "const get=id=>db.pages.find(p=>p.id===id);function chain(p){let a=[];while(p&&!a.includes(p)){a.unshift(p);p=get(p.parent)}return a}const day0=d=>{let x=new Date(d);x.setHours(0,0,0,0);return x}\n"+
 pick("const ADMIN='Archer'","function setLock(")+pick('function dueInfo(','function editTodo(')+';return {lockOf,canEdit,dueInfo,jobSort,get}')
const db={pages:[{id:'s',parent:'',locked:true},{id:'c',parent:'s'},{id:'g',parent:'c'},{id:'o',parent:''}]}
const kyle=make('Kyle',db),archer=make('Archer',db)
assert.equal(kyle.lockOf(kyle.get('g')).id,'s')
assert.equal(kyle.canEdit(kyle.get('g')),false)
assert.equal(kyle.canEdit(kyle.get('o')),true)
assert.equal(archer.canEdit(archer.get('g')),true)
const iso=n=>{let d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
assert.equal(kyle.dueInfo({due:iso(0)}).label,'Due today')
assert.equal(kyle.dueInfo({due:iso(-2)}).cls,'late')
assert.equal(kyle.dueInfo({due:iso(1)}).label,'Tomorrow')
assert.equal(kyle.dueInfo({due:iso(-1),done:true}),null)
assert.deepEqual([{id:1},{id:2,due:iso(3)},{id:3,due:iso(-1)},{id:4,done:true,due:iso(-5)}].sort(kyle.jobSort).map(x=>x.id),[3,2,1,4])
const sql=require('node:fs').readFileSync('supabase/phase1.sql','utf8')
assert(/create trigger ridge_guard before insert or update or delete/.test(sql)&&/ridge_is_locked\(old\.id\)/.test(sql)&&/ridge_upload/.test(sql)&&/drop policy if exists ridge_seed/.test(sql))
assert(/i\.setAttribute\('capture','environment'\)/.test(src)&&/image\/jpeg/.test(src))
console.log('Phase 1: locks inherit to subpages, Archer-only, due dates, server guard')
}

// Phase 2: thirteen labels with colors, tour steps, checklist and help present
{
const labels=src.match(/const colors=\{([^}]*)\}/)[1].split(',').map(x=>x.split(':')[0])
assert.deepEqual(labels,['Problem','Design','Build','Brainstorm','Solution','Test','Reflection','Program','CAD','Research','Prototyping','Drive','Strategy'])
const html=require('node:fs').readFileSync('index.html','utf8')
for(const k of ['design','cad','research','prototyping','drive','strategy'])assert(html.includes('.k-'+k+'{--c:var(--s-'+k+')}')&&html.includes('.pp .k-'+k+'{'))
assert(/function finishChecks\(/.test(src)&&/function openHelp\(/.test(src)&&/const TOUR=\[/.test(src)&&/<h1><br><\/h1>/.test(src))
console.log('Phase 2: 13 labels styled for screen and print, checklist, help, tour')
}

// Phase 3: installable app, bottom bar, print dialog, print CSS outside screen-only blocks
{
const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8')
const man=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'))
assert(man.display==='standalone'&&man.start_url==='./'&&man.icons.length>=2)
for(const i of man.icons)assert(fs.existsSync(i.src),i.src)
assert(html.includes('rel=manifest')||html.includes('rel="manifest"'))
assert(fs.existsSync('icons/apple-touch-icon.png')&&/<nav id=bnav/.test(html))
assert(/function printDialog\(/.test(src)&&/function renderPrint\(/.test(src)&&/const printable=/.test(src)&&/noprint/.test(src))
// every rule for printed pages must sit in a block the browser uses when printing
const css=html.slice(html.indexOf('<style>'),html.indexOf('</style>'));let st=[],bad=[]
for(let k=0;k<css.length;k++){if(css[k]==='{'){let j=Math.max(css.lastIndexOf('}',k-1),css.lastIndexOf(';',k-1),css.lastIndexOf('\n',k-1));st.push(css.slice(j+1,k).trim())}else if(css[k]==='}'){let sel=st.pop();if(/#print \.pp|\.pp\.cover|\.pp\.toc/.test(sel)&&st.includes('@media screen'))bad.push(sel)}}
assert.deepEqual(bad,[],'print rules inside @media screen')
console.log('Phase 3: manifest and icons, bottom bar, print dialog, print CSS reachable')
}

// Phase 4: stay signed in, offline cache, team status, competition check
{
const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8'),sql=fs.readFileSync('supabase/phase4.sql','utf8')
const ph=src.slice(src.indexOf('function parseHours('),src.indexOf('const fmtH='))
const parseHours=new Function(ph+';return parseHours')()
assert.deepEqual(['2h','1.5 hours','90m','2h 30m','1:45','3','120','','soon'].map(parseHours),[2,1.5,1.5,2.5,1.75,3,2,0,0])
// the saved sign-in is a refresh token, never a password, and signing out forgets it
assert(/localStorage\.setItem\(SESS_KEY,JSON\.stringify\(\{refresh_token:session\.refresh_token,uid:/.test(src)&&!/SESS_KEY[^;]*password/.test(src))
assert(/logout\?scope=local','POST'\)\.catch\(\(\)=>\{\}\);forgetDevice\(\)/.test(src))
assert(/id=keep checked/.test(html)&&/if\(await resume\(\)\)return/.test(src))
// every token refresh goes through freshSession, which stores the rotated token
assert.equal((src.match(/grant_type=refresh_token/g)||[]).length,2)
assert(/session=next;rememberSession\(\)/.test(src))
// offline cache: app files only, never Supabase data
assert(/serviceWorker\.register\('sw\.js'\)/.test(src)&&!/supabase/.test(sw.replace(/\/\/.*$/gm,''))&&/req\.method !== 'GET'/.test(sw))
// photo queue survives reloads
assert(/photoQueue\.set\(id,b\);pq\.put\(id,b\)/.test(src)&&/photoQueue\.delete\(id\);pq\.del\(id\)/.test(src))
// team status function: members only, no emails
assert(/security definer set search_path = ''/.test(sql)&&/auth\.uid\(\)/.test(sql)&&/revoke execute on function public\.ridge_team\(\) from public, anon/.test(sql)&&!/email/.test(sql.replace(/--.*$/gm,'')))
assert(/function openTeam\(/.test(src)&&/function openComp\(/.test(src)&&/function printAttendance\(/.test(src))
console.log('Phase 4: stay signed in, offline cache, photo queue, team status, competition check')
}

// Phase 5: calmer top bar and Home, easier pages, motion that respects reduced-motion
{
const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8')
// one New button and an account button replace the crowded top bar
assert(/id=newbtn/.test(html)&&/id=me/.test(html)&&/function newMenu\(/.test(src)&&/function updateTop\(/.test(src))
// the logo menu is a short hub: big tiles first, small links after, one-off tools inside Settings
assert(/function openHub\(\)/.test(html)&&/'htiles'/.test(html)&&/head\('From Notion'\)/.test(html))
// Home: one main action, Mine/Team jobs switch, readiness card
assert(/id=\\?["']?jobsbox|'jobsbox'|id=jobsbox/.test(src)&&/data-jt/.test(src)&&!/id=readybox|id=recentbox/.test(src)&&/function todayBox\(/.test(src))
// pages: empty properties tuck away, quick Add section row
assert(/function renderAddSec\(/.test(src)&&/MAIN_SECS=\['Problem','Design','Build','Test','Reflection'\]/.test(src)&&/function propsTail\(/.test(src))
// motion is skipped for people who ask for less of it
assert(/const calm=\(\)=>matchMedia/.test(src)&&/prefers-reduced-motion/.test(src)&&/@media ?\(prefers-reduced-motion: ?reduce\)/.test(html))
assert(/function enterView\(\)\{if\(calm\(\)\)return/.test(src))
// a menu stays open while a page settles; only a real scroll closes it
assert(/Math\.abs\(scrollY-\(pop\.y0\|\|0\)\)>40/.test(src)&&/pop\.y0=scrollY/.test(src))
console.log('Phase 5: calmer top bar, grouped menu, focused Home, easier pages, gentle motion')
}

// Phase 5 consistency: one back button style, Home tab always an icon, dialogs start clean, big menus not cut off
{
assert(/function backBtn\(/.test(src)&&!/mback/.test(src)&&!/node\(nav,'span','›'\)/.test(src))
assert(/\$\('hometab'\)\.innerHTML=ic\('home',15\);/.test(src)&&!/hometab'\)\.querySelector\('span'\)/.test(src))
assert(/function dialog\(name\)\{modal\.replaceChildren\(\);modal\.className='';/.test(src)&&!/modal\.classList\.remove/.test(src))
assert(/Math.min\(bar\?380:640,/.test(src)&&/dialog\('Settings & backup'\)/.test(src))
console.log('Phase 5 consistency: one back button, icon Home tab, clean dialogs, full menus')
}

// Practice-day refinements: "Add" on empty properties, tidy page tabs
{
assert(/v\.textContent=canEdit\(p\)\?'Add':'—'/.test(src)&&!/'Empty'/.test(src))
console.log('Practice refinements: clear empty properties')
}

// Goals and subheadings change the line you are on, in place; nothing is pushed down
{
assert(/function setBlock\(tag\)\{tidyEditor\(\)/.test(src)&&/function tidyEditor\(/.test(src)&&/ed\.addEventListener\('input',\(\)=>\{if\(tidyEditor\(\)\)sync\(\);/.test(src))
assert(/\['Goal',\(\)=>setBlock\('h1'\)/.test(src)&&/\['Subheading',\(\)=>setBlock\('h2'\)/.test(src)&&!/Heading 2|Task heading/.test(src))
assert(!/formatBlock','h2'/.test(src)&&/function changeBlock\(n,tag\)\{range=document\.createRange\(\)/.test(src))
console.log('Editing: Goal and Subheading convert in place, stray blank lines tidied')
}

// Blocks behave like Notion: shortcuts, Enter/Backspace rules, select + delete, columns
{
assert(/const SHORT=\{'#':'h1','##':'h2'/.test(src)&&/function blockKeys\(e\)/.test(src)&&/function setList\(tag\)/.test(src)&&/function setTodo\(\)/.test(src))
assert(/function deleteBlocks\(list\)/.test(src)&&/e\.key==='Escape'&&pop\.hidden&&!sel\.length/.test(src))
assert(/function sideBySide\(target,x,side\)/.test(src)&&/function fixCols\(/.test(src)&&/\['2 columns',\(\)=>insertCols\(2\)/.test(src))
assert(/'\.body,details,\.col'/.test(src)&&/div:not\(\.bracket,\.codebox,\.cols,\.col\)/.test(src)&&!/div:not\(\.bracket,\.codebox\)/.test(src))
// placeholder hint and drop markers never get saved
assert(/<!--\[\\s\\S\]\*\?-->/.test(src)&&/'dropl','dropr','born','ticking'\)\);d\.querySelectorAll\('\[class=""\]'\)/.test(src))
console.log('Blocks: shortcuts, Enter/Backspace, select + delete, columns')
}

// Section covers: art replaces each section's first page in print
{
const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8')
assert(/const COVERS=\{intro:'intro',overview:'overview',tournaments:'tournaments',build:'build',experts:'experts',ideation:'ideation',innovate:'innovate',program:'program',refinement:'refinement'/.test(src)&&/if\(opt\.cover\)root\.append\(artPage\('ridge'/.test(src)&&/if\(coverOf\(p\)\)\{root\.append\(artPage\(coverOf\(p\),p\.name\)\);continue\}/.test(src))
assert(/#print \.pp\.art img\{[^}]*max-height:none\}/.test(html)&&/i\.decode\(\)\.catch/.test(src))
for(const f of ['ridge','build','experts','ideation','innovate','program','refinement'])assert(fs.existsSync(require('path').join(__dirname,'covers',f+'.png')),f)
assert(/@page\{size:letter;margin:0\}/.test(html)&&!/@supports \(page:/.test(html)&&!/margin:\.6in \.8in \.55in/.test(html)&&/function framePage\(sec\)/.test(src)&&/forEach\(framePage\)/.test(src)&&/table\.ppframe>thead \.pgsp\{height:\.6in\}/.test(html)&&/object-fit:cover/.test(html))
console.log('Print: section cover art and Ridge front cover, full-bleed in every browser')
}

// ridge-join: one-use team invite link
{
const fs=require('node:fs'),ts=fs.readFileSync('supabase/functions/ridge-join/index.ts','utf8'),html=fs.readFileSync('index.html','utf8'),sql=fs.readFileSync('supabase/phase7.sql','utf8')
const m=require('node:module')
if(m.stripTypeScriptTypes){
const block=ts.split('// pure:start')[1].split('// pure:end')[0].split('\n').slice(1).join('\n')
const fn=new Function(m.stripTypeScriptTypes(block)+';return {allowOrigin,checkJoin,newCode}')()
const c='a'.repeat(64)
assert.deepEqual(fn.checkJoin({code:c,name:'Micah',email:' M@X.io ',password:'12345678'}),{code:c,name:'Micah',email:'m@x.io',password:'12345678'})
assert(fn.checkJoin({code:'abc',name:'Micah',email:'m@x.io',password:'12345678'}).error)
assert(fn.checkJoin({code:c,name:'Archer',email:'m@x.io',password:'12345678'}).error)
assert(fn.checkJoin({code:c,name:'Micah',email:'nope',password:'12345678'}).error)
assert(fn.checkJoin({code:c,name:'Micah',email:'m@x.io',password:'short'}).error)
assert(fn.checkJoin(null).error)
assert(/^[0-9a-f]{64}$/.test(fn.newCode())&&fn.newCode()!==fn.newCode())
assert(!fn.allowOrigin('https://evil.example')&&fn.allowOrigin('https://blackhawk12222.github.io'))}
// the code is swapped in one conditional update before the account is made, and restored on failure
assert(/\.update\(\{ code: fresh[\s\S]{0,80}?\}\)\.eq\('id', 1\)\.eq\('code', code\)\.select\('id'\)/.test(ts)&&ts.indexOf("eq('code', code).select")<ts.indexOf('createUser(')&&/await restore\(\)/.test(ts)&&/deleteUser\(made\.user\.id\)/.test(ts))
assert(!/sb_secret_|eyJhbGci/.test(ts))
assert(/revoke all on table public\.ridge_invite from public, anon, authenticated/.test(sql)&&/name = 'Archer'/.test(sql)&&/grant execute on function public\.ridge_invite_check\(text\) to anon/.test(sql)&&!/grant execute on function public\.ridge_invite_code\(boolean\) to anon/.test(sql))
assert(/async function handleJoin\(\)/.test(html)&&/if\(await handleJoin\(\)\)return;if\(await handleAuthLink\(\)\)return;/.test(html)&&/#join=\(\[0-9a-f\]\{64\}\)/.test(html)&&/history\.replaceState\(null,'',location\.pathname\);let code=m\[1\]/.test(html))
assert(/id=joincard hidden/.test(html)&&/rpc\/ridge_invite_code','POST',\{fresh:!!f\}/.test(html)&&/functions\/v1\/ridge-join/.test(html)&&!/functions\/v1\/ridge-invite/.test(html))
assert(/primary tbig/.test(html)&&/async function copyInvite\(b\)/.test(html)&&/new ClipboardItem/.test(html)&&!/openInvite\(n\)/.test(html)&&/text:'Not joined yet'/.test(html))
console.log('ridge-join: one-use invite link, own email and password, one big Team button')
}

// Code coloring: tokenizer used by the editor overlay and print
{
const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8')
const a=html.indexOf('/* code coloring'),b=html.indexOf('function codeBox(')
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const {codeHl}=new Function('esc',html.slice(a,b)+';return {codeHl}')(esc)
const py=codeHl('def go(x=5):\n  # hi\n  return "a<b"','Python')
assert(py.includes('<span class="tk-k">def</span>')&&py.includes('<span class="tk-f">go</span>')&&py.includes('<span class="tk-n">5</span>')&&py.includes('<span class="tk-c"># hi</span>')&&py.includes('<span class="tk-s">"a&lt;b"</span>'))
const cc=codeHl('#include "vex.h"\n/* a\nb */ int x = 0x1F;','C++')
assert(cc.includes('<span class="tk-k">#include</span>')&&cc.includes('<span class="tk-c">/* a\nb */</span>')&&cc.includes('<span class="tk-n">0x1F</span>'))
assert.equal(codeHl('<b>x</b>','Plain text'),'&lt;b&gt;x&lt;/b&gt;')
for(const l of ['Python','C++','C','Java','JavaScript','TypeScript','JSON','SQL','Shell','CSS','HTML'])codeHl('x = "y" // z # w -- v\n1','Python'),codeHl('x = "y" // z # w -- v\n1',l)
assert(/function initBlocks\(\)\{\nfor\(let pre of ed\.querySelectorAll\('pre:not\(\.codeshade\)'\)\)/.test(html)&&/shade\.innerHTML=codeHl\(area\.value,sel\.value\)/.test(html)&&/x\.innerHTML=codeHl\(x\.textContent/.test(html)&&/\.codewrap textarea\{color:transparent!important/.test(html)&&/body\.dark \.tk-k/.test(html))
console.log('Code coloring: editor overlay, dark mode and print')
}

// Section author is stored (data-by) but never shown
{const html=require('node:fs').readFileSync('index.html','utf8');assert(!/attr\(data-by\)/.test(html));console.log('Sections: no author label')}

// iPhone photos: HEIC/HEIF converted with heic-to when the browser can't open them
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/const HEIC_LIB='https:\/\/cdn\.jsdelivr\.net\/npm\/heic-to@1\.6\.7\/dist\/heic-to\.js'/.test(html)&&/if\(!src&&await isHeicFile\(file\)\)src=await heicBitmap\(file\)/.test(html)&&/ftyp\(heic\|heix\|hevc\|hevx\|heim\|heis\|mif1\|msf1\)/.test(html)&&/i\.accept='image\/\*,\.heic,\.heif'/.test(html))
console.log('Photos: iPhone HEIC converted, RAW explained')}

// Columns: handles reachable, photos fill, outlines only while dragging
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function inHandleZone\(e\)/.test(html)&&/ed\.onmousemove=e=>\{if\(inHandleZone\(e\)\)return;handles\(blockOf\(e\.target\)\)\}/.test(html)&&/#edit \.cols\{gap:48px;align-items:flex-start\}/.test(html)&&/#edit \.col img\{width:100%;height:auto;max-height:none/.test(html)&&/body\.dragging #edit \.cols>\.col\{box-shadow/.test(html)&&!/\.cols:hover>\.col\{box-shadow/.test(html))
console.log('Columns: reachable handles, full-width photos, quiet outlines')}

// Page moving: drag tiles (long-press on phones) or Move… picker; order kept by position
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/kids=id=>db\.pages\.filter\(p=>p\.parent===id\)\.sort\(\(a,b\)=>\(a\.position\?\?999\)-\(b\.position\?\?999\)\)/.test(html)&&/function placePage\(/.test(html)&&/function openMove\(/.test(html)&&/tileDrag\(tile,q\)/.test(html)&&/'Move',\(\)=>openMove\(p\)\)/.test(html)&&/\.nbtile\.pghost\{position:fixed!important/.test(html))
console.log('Pages: drag to reorder or nest, Move… picker, Move on new page')}

// Phone: writing toolbar, sheet menus, no input zoom; design board saved as an editable picture
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/<div id=kbar /.test(html)&&/body\.typing #kbar\{display:flex/.test(html)&&/visualViewport/.test(html)&&/font-size:16px!important/.test(html))
assert(/function openSketch\(/.test(html)&&/'data-photo','data-sketch'/.test(html)&&/\['Sketch',\(\)=>sketchHere\(\)/.test(html))
console.log('Phone toolbar and design board')}

// Home: today card with photo, sketch, open page and no quick note box
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(!/id=say\b|class=talk|data-act=say/.test(html)&&/function todayPhotos\(camera\)/.test(html)&&/tile\('cam','camera','Take photo'\)/.test(html)&&/document\.activeElement\?\.id==='goalin'/.test(html))
console.log('Home: today card')}

// Sections keep bullets: one blank line stays inside, Tab pulls a stray list in
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/n\.previousElementSibling\.remove\(\);n\.closest\('\.bracket'\)\.after\(n\)/.test(html)&&/n\.parentNode\.previousElementSibling\?\.matches\('\.bracket'\)/.test(html))
console.log('Sections: bullets stay inside')}

// Goals, split view on tabs, photo viewer, previous/next, readable colors
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function addGoal\(\)/.test(html)&&/function tickGoal\(/.test(html)&&/function renderSplit\(\)/.test(html)&&/function viewPhoto\(/.test(html)&&/function stepPage\(/.test(html)&&/--ink3: #74747a;/.test(html)&&/:is\(#edit,\.scontent\) \.bracket>\.badge/.test(html))
console.log('Goals, split view, photo viewer')}

// Moving blocks: pointer engine for mouse and touch, whole tasks, Move list, undo
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function slotsFor\(nodes,rect\)/.test(html)&&/function unitOf\(n\)/.test(html)&&/function moveToMenu\(/.test(html)&&/function renderArrange\(\)/.test(html)&&/function undoMove\(\)/.test(html)&&/\.agrip\{[^}]*touch-action:none/.test(html)&&!/dragstart|draggable=true id=grip/.test(html))
console.log('Moving blocks: mouse, touch, tasks, Move list, undo')}

// Keyboard: navigation, moving blocks, adding sections, help
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function stepSlot\(n,up\)/.test(html)&&/function showKeys\(\)/.test(html)&&/SUBKEYS=\{KeyB:'Build'/.test(html)&&/e\.altKey&&!mod&&arrow\)\{eat\(\);keyMove/.test(html)&&/id=keysb/.test(html))
console.log('Keyboard: shortcuts and help')}

// The block-moving code must not reuse a function name (a second one silently replaces the first)
{const html=require('node:fs').readFileSync('index.html','utf8')
let a=html.indexOf('/* moving blocks: one pointer engine'),b=html.indexOf('/* goals for today',a),rest=html.slice(0,a)+html.slice(b)
let names=[...html.slice(a,b).matchAll(/^function (\w+)\(/gm)].map(m=>m[1])
assert.deepEqual(names.filter(n=>new RegExp('function '+n+'\\(').test(rest)),[])
console.log('Moving blocks: no clashing function names')}

// Grid Notebook, black and white glass, countdown, typing tools on top, one-sheet covers
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function tilePreview\(d,q,top\)/.test(html)&&/class=evcard data-act=comp/.test(html)&&/backdrop-filter:var\(--frost\)/.test(html)&&/body\.typing #kbar\{top:var\(--vvtop,0px\);bottom:auto/.test(html)&&/html\.webkit #print \.pp\.art\{height:9\.2in/.test(html))
console.log('Grid, glass, countdown, typing tools, covers')}

// Tasks and subtasks: per-task camera and write, spoken labels file themselves, new tasks don't split old ones
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function ensureSub\(root,i,kind\)/.test(html)&&/function writeUnder\(i,kind\)/.test(html)&&/function fileLine\(p,move\)/.test(html)&&/p\.html='<h1><br><\/h1><p><br><\/p>';touch\(p\)/.test(html)&&!/hs\.at\(-1\)\.after\(h\)/.test(html))
console.log('Tasks and subtasks')}

// Every notebook section has its own cover, in color
{const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8')
for(const n of ['build','experts','ideation','innovate','program','refinement','intro','overview','tournaments','ridge'])assert(fs.existsSync('covers/'+n+'.png'),n)
assert(/intro:'intro',overview:'overview',tournaments:'tournaments'/.test(html)&&!/grayscale\(1\)/.test(html))
console.log('Section covers')}

// Camera first, at the bottom of the page you're on, then offer to move it
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function camTarget\(\)/.test(html)&&/function placeAtEnd\(p,html,task\)/.test(html)&&/function whereTo\(at,html,what\)/.test(html)&&/placeholder='Search for a page'/.test(html)&&/if\(k==='snap'\)shootInto\(null\)/.test(html)&&!/function snap\(pre\)/.test(html))
console.log('Camera placement')}

// Phone home: today's tasks first, photos counted, task camera offers a destination
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function taskSummary\(list\)/.test(html)&&/placeAtEnd\(p,html,i\);at\.after=p\.html;flushPhotos\(\);whereTo\(/.test(html)&&/phone home: today's tasks come first/.test(html))
console.log('Phone home')}

// Desktop review, editing both sides of split view, readiness
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function openReview\(\)/.test(html)&&/function setReview\(p,back,note=''\)/.test(html)&&/seen:stamp\(p\)/.test(html)&&/tabs\.flip=!tabs\.flip/.test(html)&&/are unfinished/.test(html))
console.log('Review, two-sided split, readiness')}

// Notion photo and code importer, blank pages left out of the PDF
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/async function readZip\(blob\)/.test(html)&&/function parseNotion\(md\)/.test(html)&&/async function planImport\(file\)/.test(html)&&/deflate-raw/.test(html)&&/const worthPrinting=/.test(html))
console.log('Notion importer')}

// Tidying imported pages keeps every word; photo lines are cards that the import replaces
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function tidyPage\(p\)/.test(html)&&/words\(was\)!==words\(now\)/.test(html)&&/const isSlot=/.test(html)&&/function fillSlots\(first,nodes\)/.test(html))
console.log('Tidy imported pages')}

// The app installs on a Mac with its own icon
{const fs=require('node:fs'),m=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'))
for(const i of m.icons)assert(fs.existsSync(i.src),i.src)
assert(fs.existsSync('icons/logo.png')&&/function openInstall\(\)/.test(fs.readFileSync('index.html','utf8')))
new Function(fs.readFileSync('desktop/main.js','utf8'))
const d=JSON.parse(fs.readFileSync('desktop/package.json','utf8'));assert(d.main==='main.js'&&d.dependencies['electron-updater']&&fs.existsSync('desktop/build/icon.png'))
console.log('Mac app and logo')}

// Sign-in remembers who uses this device and can show the password
{const html=require('node:fs').readFileSync('index.html','utf8')
assert(/function greet\(\)/.test(html)&&/id=peek/.test(html)&&!/lastuser[^\n]{0,80}password/.test(html))
console.log('Sign-in')}

// Menu hub, event dashboard and updates
{const fs=require('node:fs'),html=fs.readFileSync('index.html','utf8')
for(const f of ['openHub','readiness','propSummary','checkUpdate','applyUpdate'])assert(html.includes('function '+f+'('),f)
new Function(fs.readFileSync('desktop/preload.js','utf8'))
assert(JSON.parse(fs.readFileSync('desktop/package.json','utf8')).build.files.includes('preload.js'))
console.log('Hub, event and updates')}
