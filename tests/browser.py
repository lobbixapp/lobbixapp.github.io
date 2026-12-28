from playwright.sync_api import sync_playwright
from pathlib import Path
import json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for width,height in [(390,844),(320,568),(768,1024),(1280,900)]:
  page=b.new_page(viewport=dict(width=width,height=height),service_workers='block')
  page.set_default_timeout(3000)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  state={}
  def route(r):
   if r.request.method=='OPTIONS':return r.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS'})
   url=r.request.url.split('?')[0]
   if url=='https://local.test/':return r.fulfill(path='index.html',content_type='text/html')
   if url=='https://local.test/app.js':return r.fulfill(path='app.js',content_type='application/javascript')
   if url.endswith('/tasks/'):return r.fulfill(path='tasks/index.html',content_type='text/html')
   if url.endswith('/app.js'):return r.fulfill(path='tasks/app.js',content_type='application/javascript')
   k=url.split('/')[-1]
   if k=='guest_enter':state['name']='Lee Test'
   if k=='guest_send':state['sent']=r.request.post_data_json
   data={'guest_info':dict(name='Demo Inn',room_ok=True,members=True,checkin=True,off=[],extras=[]),'guest_enter':dict(name='Lee Test'),'guest_who':state.get('name'),'guest_mine':[],'guest_send':{'id':1}}.get(k)
   return r.fulfill(body=json.dumps(data),content_type='application/json',headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
  page.route('**/*',route)
  page.goto('https://local.test/?m=sample',wait_until='commit')
  page.wait_for_selector('#gn')
  assert page.locator('#rf input').count()==2
  assert not page.input_value('#rn')
  assert not any(x in page.inner_text('body').lower() for x in ['sign in','check in','booking','reservation','i work here'])
  page.goto('https://local.test/?m=sample&r=101',wait_until='commit')
  page.wait_for_selector('#gn')
  assert page.locator('#rn').input_value()=='101'
  page.fill('#gn','Lee');page.click('#rf button');page.wait_for_selector('#gf')
  assert page.evaluate('document.body.scrollWidth')<=width
  print(width,page.evaluate('''()=>[document.body.scrollWidth,document.body.scrollHeight,document.querySelector('#kl').getBoundingClientRect().bottom,document.querySelector('nav').getBoundingClientRect().top]'''))
  page.fill('#gf','Can I borrow a charger?');page.click('.compose button')
  assert page.input_value('#nt')=='Can I borrow a charger?'
  page.click('#gsf .pri');page.wait_for_selector('#gsf',state='hidden')
  assert state['sent']['p_kind']=='msg'
  assert state['sent']['p_note']=='Can I borrow a charger?'
  assert not errors,errors
  page.close()
