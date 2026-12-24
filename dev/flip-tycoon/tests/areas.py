# v3.8: neighbourhood stages, investor influx, protest choice (luxury / affordable / later), tip-offs, levy, 3D density.
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    o={}
    o['start']=await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;S.lv=5;S.wk=20;astInit();return Object.fromEntries(Object.entries(S.ast).map(([k,a])=>[k,a.st]))}")
    o['up']=await pg.evaluate("()=>{const m0=S.mkt.rust;for(let i=0;i<6;i++)revAdd('rust');const pp=QUEUE.find(q=>q.k==='paper')||(typeof BQ!=='undefined'&&BQ.find(q=>q.k==='paper'))||S.news.find(n=>String(n.t).includes('new chapter'));return [S.ast.rust.st,+(S.mkt.rust/m0).toFixed(3),!!pp,!!S.influx.rust]}")
    o['influx']=await pg.evaluate("()=>{QUEUE=[];refill();for(let i=0;i<6;i++){S.market.push(genHouse('rust'))}for(let k=0;k<6;k++)astTick();return S.market.filter(h=>h.nb==='rust'&&h.rv).length}")
    o['protest']=await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;S.storyWk=0;const a=S.ast.maple;a.p=27;a.st=2;astCheck('maple');nextQueue();return [UI.sheet&&UI.sheet.arc,UI.sheet&&UI.sheet.nb]}")
    await pg.wait_for_timeout(2600);await pg.screenshot(path='ar1.png')
    c0=await pg.evaluate("()=>{S.cash=5e6;return S.cash}")
    await pg.locator('.rbub').nth(1).click();await pg.wait_for_timeout(300)
    o['aff']=await pg.evaluate(f"()=>[S.ast.maple.ch,S.ast.maple.st,Math.round({c0}-S.cash)>0]")
    o['tip']=await pg.evaluate("()=>{QUEUE=[];const n0=S.market.filter(h=>h.nb==='maple'&&h.tip).length;S.wk=S.ast.maple.tipAt;astTick();return S.market.filter(h=>h.nb==='maple'&&h.tip).length-n0}")
    o['lux']=await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;const a=S.ast.hill;a.p=27;S.storyWk=0;const i0=S.inf.hill||0;astChoose('hill','lux');return [a.ch,a.st,(S.inf.hill||0)<=i0,!!a.levyAt]}")
    o['later']=await pg.evaluate("()=>{const a=S.ast.lake;a.p=27;a.st=2;a.ch=undefined;astChoose('lake','later');return [a.ch||'none',a.ask>S.wk]}")
    o['later3']=await pg.evaluate("()=>{const a=S.ast.lake;astChoose('lake','later');astChoose('lake','later');return [a.ch,a.st]}")
    o['3d']=await pg.evaluate("()=>[c3dens('rust').toFixed(2),c3dens('maple').toFixed(2),c3stage(c3dens('maple'))[0]]")
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();UI.tab='city';C3.on=false;render();const c=[...document.querySelectorAll('#mn .card')].find(x=>x.innerText.includes('Neighbourhoods'));c.scrollIntoView({block:'center'})}");await pg.wait_for_timeout(300);await pg.screenshot(path='ar2.png')
    ok=o['influx']>0 and o['up'][0]==1 and o['up'][2] and o['up'][3] and o['protest']==['ast','maple'] and o['aff'][:2]==['aff',3] and o['aff'][2] and o['tip']==1 and o['lux'][0]=='lux' and o['later']==['none',True] and o['later3']==['lux',3]
    print(('areas ok' if ok else 'FAIL areas'),o,'errs',errs)
    await b.close()
    from PIL import Image
    W=Image.new('RGB',(784,844),'white')
    for i in range(2):W.paste(Image.open(f'ar{i+1}.png').resize((390,844)),(i*394,0))
    W.save('arm.png')
asyncio.run(m())
