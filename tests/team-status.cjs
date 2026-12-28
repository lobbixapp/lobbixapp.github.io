const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync('app.js','utf8')
const body=source.slice(source.indexOf('async function changeTeamStatus'),source.indexOf('for(const event of',source.indexOf('async function changeTeamStatus')))
const team=[{id:1,owner:true,name:'Jo',active:true},{id:2,role:'manager',username:'Rae',active:false},{id:3,role:'staff',pending:true}]
const rows=team.map(p=>({dataset:{person:String(p.id)},style:{}}))
const fields={team:{querySelectorAll:()=>rows},teamQuery:{value:''},teamRole:{value:''},teamStatus:{value:''},teamCount:{}}
async function test(){
 for(const [mode,expected] of [['ok','Account turned off.'],['enable','Account turned on.'],['last','Assign another'],['shared','This account'],['denied','You cannot'],['stale','Could not'],['offline','Could not'],['missing','Could not'],['switched',undefined]]){
  const messages=[],button={disabled:false}, S={team,v:'setup'}
  let writes=0
  const rpc=async(name,args)=>{
   if(name==='admin_set_staff'){
    writes++
    if(mode==='denied')throw Error('not_allowed')
    if(mode==='switched')api.switchUser()
    if(['last','shared'].includes(mode))return {error:mode}
    return {}
   }
   if(mode==='offline')throw Error('offline')
   return {team:mode==='missing'?[]:[{id:1,active:mode==='enable'||mode==='stale'}]}
  }
  const api=Function('S','rpc','alert','tr','setup','$','let TK="a";'+body+';return {changeTeamStatus,filterHotelTeam,switchUser(){TK="b"}}')(S,rpc,m=>messages.push(m),v=>v,()=>{},k=>fields[k])
  for(const [q,role,status,count] of [['rae','','inactive',1],['','owner','active',1],['','staff','pending',1],['','manager','active',0],['','','',3]]){
   fields.teamQuery.value=q;fields.teamRole.value=role;fields.teamStatus.value=status
   api.filterHotelTeam()
   assert.equal(rows.filter(r=>!r.style.display).length,count)
  }
  await Promise.all([1,2].map(()=>api.changeTeamStatus({id:1,active:mode!=='enable'},button)))
  assert.equal(writes,1)
  assert.equal(button.disabled,false)
  if(expected)assert(messages[0]?.startsWith(expected),mode)
  else assert.equal(messages.length,0)
 }
}
test().then(()=>console.log('Account state and team filter checks passed'))
