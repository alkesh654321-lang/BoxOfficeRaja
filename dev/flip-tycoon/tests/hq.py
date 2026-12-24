# v4.0: HQ tiers (unlock, cost, perks), specialties (advantages, yearly change, fee), 3D HQ.
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    o={}
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;S.lv=5;UI.tab='co';C3.on=false;render();scrollTo(0,0)}");await pg.wait_for_timeout(300);await pg.screenshot(path='hq1.png')
    o['locked']=await pg.evaluate("()=>{hqUp();return hqT()}")
    o['tiers']=await pg.evaluate("""()=>{const out=[];for(let t=1;t<=4;t++){const N=HQT[t];S.cash=N.cost+N.need;const off0=hqOff(),cl0=creditLeft();hqUp();out.push([hqT(),hqOff(),creditLeft()>=cl0])}return out}""")
    o['extra']=await pg.evaluate("()=>{S.market=S.market.slice(0,5);const n0=S.market.length;hqTick();return S.market.length-n0}")
    # identities
    o['ids']=await pg.evaluate("""()=>{const h=S.market.find(x=>!x.auc);const c0=taskCost(h,'kitchen',2),s0=sizeF(h),r0=rentFor(h),b0=bWeeks('apt');
      idPick('flip');const f=[+(taskCost(h,'kitchen',2)/c0).toFixed(2),+(sizeF(h)/s0).toFixed(2)];
      S.wk+=60;idPick('rent');const r=+(rentFor(h)/r0).toFixed(2);
      const blocked=(idPick('dev'),S.id.k);S.wk+=60;idPick('dev');const d=+(bWeeks('apt')/b0).toFixed(2);return {flip:f,rent:r,blocked,dev:d,now:S.id.k}}""")
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;render();scrollTo(0,0)}");await pg.wait_for_timeout(300);await pg.screenshot(path='hq2.png')
    await pg.evaluate("()=>openSheet({k:'hqid'})");await pg.wait_for_timeout(400);await pg.screenshot(path='hq3.png')
    o['3d']=await pg.evaluate("()=>{UI.sheet=null;renderSheet();return c3items().filter(x=>x.t==='hq').map(x=>x.m)}")
    ok=o['locked']==0 and [t[0] for t in o['tiers']]==[1,2,3,4] and o['tiers'][3][1]==.04 and o['extra']>=0 and o['ids']['flip']==[.9,.88] and o['ids']['rent']>=1.11 and o['ids']['blocked']=='rent' and o['ids']['dev']<=.9 and o['3d']==['com/building-skyscraper-d']
    print(('hq ok' if ok else 'FAIL hq'),o,'errs',errs)
    await b.close()
    from PIL import Image
    W=Image.new('RGB',(3*392,844),'white')
    for i in range(3):W.paste(Image.open(f'hq{i+1}.png').resize((390,844)),(i*392,0))
    W.save('hqm.png')
asyncio.run(m())
