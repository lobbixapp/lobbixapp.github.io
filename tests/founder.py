from pathlib import Path
from playwright.sync_api import sync_playwright
src = Path("app.js").read_text()
view = src[src.index("function founderHome("):src.index("async function hotels(")]
css = Path("index.html").read_text().split("#hotels:has(.lx-office)")[-1].split("</style>")[0]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path="/usr/bin/google-chrome")
    for width in (320,390,768,1280):
        page = browser.new_page(viewport={"width":width,"height":900})
        page.set_content('<style>body{margin:0}*{box-sizing:border-box}#hotels:has(.lx-office)'+css+'</style><section id="hotels"><div id="hts"></div></section>')
        page.add_script_tag(content="const esc=String,dleft=Number,day=String;"+view)
        page.evaluate("""() => {
          const hotel={name:'Demo Hotel',id:'abc',rooms:[],staff:3,active:true,bill:'paying',price:199,due:'-1'};
          document.querySelector('#hts').innerHTML=founderHome({hotels:[hotel],days:Array.from({length:14},(_,d)=>({d,c:d}))},false)
        }""")
        assert page.evaluate('document.documentElement.scrollWidth') <= width
        assert page.get_by_text('Business overview').is_visible()
        assert page.locator('[data-a=hadd]').is_visible()
        assert page.locator('.lx-account').get_attribute('data-id')=='abc'
        page.close()
