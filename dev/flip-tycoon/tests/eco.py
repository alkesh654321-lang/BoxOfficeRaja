# v3.9: each cycle warns first, then changes the economy, then ends.
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    o={}
    for k in ['boom','rec','rate','tour']:
      o[k]=await pg.evaluate("""k=>{QUEUE=[];UI.sheet=null;S.lv=5;S.wk=100;S.eco={ph:'warn',k,start:S.wk+3,len:16};const m0={...S.mkt},r0=S.rate,L0=maxLoan(100000),H=S.market[0],rent0=rentFor(H);
       const warnMsg=(ecoWarn(),QUEUE.some(q=>q.arc==='eco'));for(let i=0;i<3;i++){QUEUE=[];S.wk++;ecoTick()}const act=S.eco.ph;for(let i=0;i<10;i++){QUEUE=[];S.wk++;ecoTick()}
       const r={warn:warnMsg,active:act,ocean:+(S.mkt.ocean/m0.ocean).toFixed(3),rust:+(S.mkt.rust/m0.rust).toFixed(3),rate:+(S.rate-r0).toFixed(3),loan:maxLoan(100000)/L0,rent:+(rentFor(H)/rent0).toFixed(2),dem:ecoDem('ocean')};
       for(let i=0;i<10;i++){QUEUE=[];S.wk++;ecoTick()}r.ended=S.eco.ph;return r}""",k)
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;S.eco={ph:'warn',k:'rec',start:S.wk+4,len:18};ecoWarn();nextQueue()}");await pg.wait_for_timeout(2600);await pg.screenshot(path='eco1.png')
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();UI.tab='market';UI.nb='all';render();scrollTo(0,0)}");await pg.wait_for_timeout(300);await pg.screenshot(path='eco2.png')
    ok=all(o[k]['warn'] and o[k]['active']=='active' and o[k]['ended']=='calm' for k in o) and o['boom']['rust']>1.05 and o['rec']['rust']<.95 and o['rec']['loan']<1 and o['rate']['rate']>=.019 and o['tour']['ocean']>1.08 and o['tour']['rust']==1 and o['rec']['rent']>o['rec']['rust']+.05 and o['tour']['rent']>=1.11
    print(('eco ok' if ok else 'FAIL eco'),o,'errs',errs)
    await b.close()
    from PIL import Image
    W=Image.new('RGB',(784,844),'white')
    for i in range(2):W.paste(Image.open(f'eco{i+1}.png').resize((390,844)),(i*394,0))
    W.save('ecom.png')
asyncio.run(m())
