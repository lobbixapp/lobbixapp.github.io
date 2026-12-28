// Run from the repository root with node tests/guest.cjs
const assert = require('node:assert/strict')
const read = p => require('node:fs').readFileSync(p, 'utf8')
const src = read('tasks/app.js')
const main = read('app.js')
const between = (a,b) => {
  const start = src.indexOf(a), end = src.indexOf(b,start)
  assert(start >= 0 && end > start)
  return src.slice(start,end)
}
const run = Function('assert', 'return async function(){'+`
let M='hotel',G='synthetic',P={room:'101'},I={},GS='',GQ=[],F,GF=' Need a charger ',GT
let entryError,entry,sent, who='Lee Test', status=null
const V={msg:{d:'desk'},clean:{d:'housekeeping'}}
const rpc=async (k,p)=>{
  if(k==='guest_enter'){
    entry=p
    if(entryError)return {error:entryError}
    status=null
    return {name:p.p_name}
  }
  if(k==='guest_info')return {members:true,checkin:true,room_ok:true}
  if(k==='guest_here')return status
  if(k==='guest_who')return who
  if(k==='guest_mine')return []
  if(k==='guest_send'){sent=p;return {id:1}}
  throw Error(k)
}
const noop=()=>{}, draw=noop,translate=noop,task=noop,poke=noop,shut=noop,t=x=>x,
  fields={'#rn':{value:'101'},'#gn':{value:'Lee'},'#gl':{value:'Test'},'.err':{}},
  $=key=>fields[key],document={activeElement:{blur:noop}},mem={set:noop},sheet=noop,busy=(b,fn)=>fn()
${between('async function gLoad()', 'const phoneB=')}
${between('async function sendG(', 'const photo=')}
const actions={${between('ask(x){F=',',pick(x)')}}
const enter=async(f={id:'rf'},b={})=>{
  ${between("if(f.id=='rf')","if(f.id=='gsf')")}
}
const LANG='en',esc=String,T=String,ERRB='',phoneB=()=>'',tag=String
${between('function gDraw()', ' if(GS)return')}
 
 return null
}
for(const initial of ['login','out','over',null]){
  status=initial
  P={name:'guest',room:'101'}
  GF=' Need a charger '
  await gLoad()
  assert.equal(GS,initial||'')
  assert.equal(P.off,0)
  if(initial){
    assert.match(gDraw(),/id="rf"/)
    await enter()
    assert.deepEqual(entry,{p_motel:M,p_room:'101',p_name:'Lee Test',p_guest:G})
  }
  assert.equal(GS,'')
  assert.equal(P.off,0)
  actions.ask({k:'msg'})
  assert.equal(F.t,'Need a charger')
  sent=null
  await sendG()
  assert.equal(sent.p_note,'Need a charger')
  assert.equal(sent.p_room,'101')
  assert.equal(sent.p_kind,'msg')
}
for(const reason of ['closed','busy','room']){
  fields['.err'].textContent=''
  entryError=reason
  sent=null
  GS='login'
  await enter()
  assert.equal(GS,'login')
  assert(fields['.err'].textContent)
  assert.equal(sent,null)
}
entry=null
fields['#rn'].value='invalid/room'
await enter()
assert.equal(entry,null)
GS=''
actions.ask({k:'clean'})
assert.equal(F.in,false)
F.t='x'.repeat(185)
await sendG()
assert(sent.p_note.startsWith('Only come in if I answer'))
assert(sent.p_note.length+83<=300)
`+'}')(assert)
assert(main.includes('</a></div>`+a;if(q.innerHTML'))
assert(!main.includes('>Sign in with your booking number and PIN.'))
assert(!src.includes('No reservation or check-in'))
run().then(()=>console.log('Guest flow passed')).catch(e=>{console.error(e);process.exitCode=1})
