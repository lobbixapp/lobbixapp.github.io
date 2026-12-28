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
let sent, who='Lee Test', status=null
const V={msg:{d:'desk'},clean:{d:'housekeeping'}}
const rpc=async (k,p)=>{
  if(k==='guest_info')return {members:true,checkin:true,room_ok:true}
  if(k==='guest_here')return status
  if(k==='guest_who')return who
  if(k==='guest_mine')return []
  if(k==='guest_send'){sent=p;return {id:1}}
  throw Error(k)
}
const noop=()=>{}, draw=noop,translate=noop,task=noop,poke=noop,shut=noop,$=noop,sheet=noop,busy=(b,fn)=>fn()
${between('async function gLoad()', 'const phoneB=')}
${between('async function sendG(', 'const photo=')}
const actions={${between('ask(x){F=',',pick(x)')}}
for(status of ['login','out','over','closed',null]){
  P={room:'101'}
  await gLoad()
  assert.equal(GS,status||'')
  assert.equal(P.off,0)
}
actions.ask({k:'msg'})
assert.equal(F.t,'Need a charger')
await sendG()
assert.equal(sent.p_note,'Need a charger')
assert.equal(sent.p_room,'101')
assert.equal(sent.p_kind,'msg')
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
