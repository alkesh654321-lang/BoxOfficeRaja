# v3.6 mind: no-repeat picker, Rich List reactions with replies, steal memory, assistant calibration.
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    nr=await pg.evaluate("()=>{const a=['a','b','c','d','e','f','g','h','i','j'];const seq=[];for(let i=0;i<7;i++)seq.push(pickNR('t',a));return new Set(seq).size}")
    # Rich List: put a rival just above, then pass them
    r=await pg.evaluate("""()=>{QUEUE=[];UI.sheet=null;S.wk=30;S.storyWk=0;const L=richList(),me=L.findIndex(x=>x.id==='me');const x=S.rv.find(v=>v.id===L[me>0?me-1:1].id)||S.rv[0];
      x.w=netWorth()+1000;S.rkAbove=richList().slice(0,richList().findIndex(q=>q.id==='me')).map(q=>q.id);S.cash+=x.w;rankTick();nextQueue();return [UI.sheet&&UI.sheet.arc,UI.sheet&&UI.sheet.who,x.id,S.heat[x.id]||0]}""")
    await pg.wait_for_timeout(2600);await pg.screenshot(path='mind1.png')
    await pg.click('.rbub.pri');await pg.wait_for_timeout(300)
    h2=await pg.evaluate(f"()=>[S.heat['{r[2]}']||0,rm('{r[2]}').cocky]")
    # steal memory
    s=await pg.evaluate("""()=>{QUEUE=[];UI.sheet=null;S.storyWk=0;const h=S.market.filter(x=>!x.auc)[0];const id=S.rv.find(v=>v.id!==S.nem).id;h.rv=id;S.cash=1e7;buy(h,h.ask,0);return [rm(id).steal,QUEUE.length?QUEUE[0].arc:'none (45% chance)']}""")
    # calibration
    c=await pg.evaluate("""()=>{S.avaCal={n:5,r:1.4};return [avaCal().toFixed(2),avaNote()]}""")
    ok=nr==7 and r[0]=='rk' and h2[1]==1 and h2[0]>r[3] and s[0]==1 and c[0]=='1.32'
    print(('mind ok' if ok else 'FAIL mind'),{'noRepeat7':nr,'rank':r[:2],'heat before/after':[r[3],h2[0]],'steal':s,'cal':c},'errs',errs)
    await b.close()
asyncio.run(m())
