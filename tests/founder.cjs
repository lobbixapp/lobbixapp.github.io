const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(process.argv[2]||'app.js','utf8')
const start=src.indexOf('function founderHome(')
assert(start>=0)
const render=Function('esc','dleft','day',src.slice(start,src.indexOf('async function hotels(',start)<0?undefined:src.indexOf('async function hotels(',start))+';return founderHome')(s=>String(s).replaceAll('<','&lt;'), Number,String)
const sample={name:'<hotel>',id:'123',active:true,bill:'paying',price:150,rooms:['1'],staff:3,due:'-1'}
const data={hotels:[sample,{...sample,active:false},{...sample,bill:'trial',due:'4'}],days:[{d:'2026-12-01',c:5}],askn:1}
const html=render(data,false)
for(const token of ['$150','$1,800','2 active hotels','1 inactive','5 requests','Past due','Trial ending','data-a="hopen"','data-a="hadd"','&lt;hotel>'])assert(html.includes(token),token)
assert(!html.includes('<hotel>'))
assert(render({hotels:[],days:[]},true).includes('Refresh failed'))
assert(render({hotels:[]},false).includes('Add your first hotel'))
console.log('Overview checks passed')
