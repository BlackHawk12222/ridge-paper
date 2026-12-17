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
