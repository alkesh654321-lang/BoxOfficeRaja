# v4.1: city is home (full-screen 3D behind), tabs are panels, cars and people move.
import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1');localStorage.setItem('flip1',JSON.stringify(null))")
    await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(1500)
    o={'startTab':await pg.evaluate("()=>[UI.tab,document.body.classList.contains('c3home')]")}
    await pg.evaluate(JS,200)
    await pg.evaluate("()=>{QUEUE=[];BQ=[];UI.sheet=null;renderSheet();C3.forceN=0;UI.tab='city';render();scrollTo(0,0)}")
    await pg.wait_for_function("typeof LIFE!=='undefined'&&LIFE.on&&LIFE.ppl.length>0",timeout=60000);await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>document.querySelectorAll('.cft').forEach(e=>e.remove())")
    s1=await pg.evaluate("()=>LIFE.cars.slice(0,3).map(c=>c.pos.toFixed(2)).join(',')+' | '+LIFE.ppl.filter(p=>p.mode!=='walk').length")
    await pg.screenshot(path='h1.png');await pg.wait_for_timeout(1500)
    s2=await pg.evaluate("()=>LIFE.cars.slice(0,3).map(c=>c.pos.toFixed(2)).join(',')+' | '+LIFE.ppl.filter(p=>p.mode!=='walk').length")
    o['moving']=[s1,s2]
    await pg.evaluate("()=>{C3.dist=9;C3.pol=.95;C3.tgt=[7,0,7];}");await pg.wait_for_timeout(1200);await pg.screenshot(path='h2.png')
    await pg.evaluate("()=>{UI.tab='market';render();scrollTo(0,0)}");await pg.wait_for_timeout(1500);await pg.screenshot(path='h3.png')
    o['panel']=await pg.evaluate("()=>[document.getElementById('mn').className,LIFE.on]")
    await pg.evaluate("()=>{UI.tab='city';render();scrollTo(0,700)}");await pg.wait_for_timeout(1200);await pg.screenshot(path='h4.png')
    await pg.evaluate("()=>{c3set(false)}");await pg.wait_for_timeout(500)
    o['mapmode']=await pg.evaluate("()=>[document.body.classList.contains('c3home'),!!document.getElementById('c3bg'),!!document.querySelector('.map svg')]")
    await pg.evaluate("()=>{c3set(true)}");await pg.wait_for_timeout(1500)
    o['back3d']=await pg.evaluate("()=>[document.body.classList.contains('c3home'),!!document.querySelector('#c3bg canvas')]")
    ok=o['startTab']==['city',True] and o['moving'][0]!=o['moving'][1] and o['panel']==['panel',True] and o['mapmode']==[False,False,True] and o['back3d']==[True,True];print(('home ok' if ok else 'FAIL home'),o,'errs',errs)
    await b.close()
    from PIL import Image
    W=Image.new('RGB',(4*392,844),'white')
    for i in range(4):W.paste(Image.open(f'h{i+1}.png').resize((390,844)),(i*392,0))
    W.save('hm.png')
asyncio.run(m())
