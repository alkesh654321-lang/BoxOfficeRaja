# v3.7: grudge targeting, joint ventures, betrayal.
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    out={}
    out['tgt']=await pg.evaluate("""()=>{QUEUE=[];UI.sheet=null;S.wk=60;S.storyWk=0;S.lv=4;S.cash=2e6;const h=S.market.filter(x=>!x.auc)[0];buy(h,h.ask,0);
      const id=S.rv.find(v=>v.id!==S.nem&&rvFits(gRV(v.id),h.nb)).id;Object.assign(rm(id),{steal:3,cocky:1});agInit(rvState(id));rvState(id).cash=5e6;
      let i=0;while(!S.tgt&&i<400){S.tgtNext=0;S.storyWk=0;tgtTick();i++}nextQueue();return [!!S.tgt&&S.tgt.rid===id,!!S.tgt&&S.tgt.nb===h.nb,UI.sheet&&UI.sheet.arc]}""")
    await pg.wait_for_timeout(2600);await pg.screenshot(path='act1.png')
    await pg.click('.rbub.pri');await pg.wait_for_timeout(300)
    out['marks']=await pg.evaluate("""()=>{refill();tgtTick();return S.market.filter(h=>h.nb===S.tgt.nb&&h.rv===S.tgt.rid).length+'/'+S.market.filter(h=>h.nb===S.tgt.nb&&!h.auc).length}""")
    await pg.evaluate("()=>{UI.sheet=null;renderSheet();UI.tab='market';render();scrollTo(0,0)}");await pg.wait_for_timeout(300);await pg.screenshot(path='act2.png')
    out['end']=await pg.evaluate("""()=>{try{for(let i=0;i<14;i++){QUEUE=[];nextWeek()}}catch(e){return ['ERR',e.stack.slice(0,400)]}return [S.tgt===null,S.news.slice(0,60).map(n=>n.t||n).filter(t=>String(t).includes('🎯')).slice(0,1)]}""")
    out['jv']=await pg.evaluate("""()=>{QUEUE=[];UI.sheet=null;renderSheet();S.storyWk=0;S.cash=3e6;const id=S.rv.find(v=>v.id!==S.nem&&actOK(v.id)).id;S.heat[id]=0;Object.assign(rm(id),{kind:3,cocky:0,jvCool:0});
      S.rv.forEach(v=>{if(v.id!==id)rm(v.id).kind=0});let i=0;while(!QUEUE.some(q=>q.arc==='jv')&&i<600){S.jvNext=0;S.storyWk=0;rm(id).jvCool=0;jvTick();i++}nextQueue();return [UI.sheet&&UI.sheet.arc,UI.sheet&&UI.sheet.jv&&UI.sheet.jv.stake,id]}""")
    await pg.wait_for_timeout(2600);await pg.screenshot(path='act3.png')
    c0=await pg.evaluate("()=>S.cash");await pg.click('.rbub.pri');await pg.wait_for_timeout(300)
    out['jvAcc']=await pg.evaluate(f"()=>[(S.jv||[]).length,Math.round({c0}-S.cash)]")
    out['jvDone']=await pg.evaluate("""()=>{const j=S.jv[0];const nw0=netWorth(),i0=weeklyIncome();for(let i=0;i<j.wk+1;i++){QUEUE=[];nextWeek()}return [j.done,Math.round(netWorth()-nw0)>0,Math.round(weeklyIncome()-i0)>0,jvInc(j)]}""")
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();UI.tab='mine';render();const c=[...document.querySelectorAll('#mn .card')].find(x=>x.innerText.includes('Joint'));if(c)c.scrollIntoView({block:'center'})}");await pg.wait_for_timeout(300);await pg.screenshot(path='act4.png')
    out['betray']=await pg.evaluate("""()=>{try{const id=S.jv[0].rid;S.jv.push({id:'x',rid:id,t:'apt',n:'apartment block',nb:S.jv[0].nb,stake:100000,wk:40,start:S.wk});let left=1;for(let i=0;i<20&&left;i++){refill();const h=S.market.filter(x=>!x.auc)[0];if(!h)break;h.rv=id;S.cash=5e6;QUEUE=[];buy(h,h.ask,0);left=S.jv.some(j=>j.id==='x')}return [!left,QUEUE.some(q=>q.arc==='jvx')]}catch(e){return ['ERR',e.stack.slice(0,500)]}}""")
    ok=out['tgt']==[True,True,'tgt'] and out['end'][0] and out['jv'][0]=='jv' and out['jvAcc'][0]==1 and out['jvDone'][:3]==[1,True,True] and out['betray']==[True,True]
    print(('acts ok' if ok else 'FAIL acts'),out,'errs',errs)
    await b.close()
    from PIL import Image
    W=Image.new('RGB',(4*392,844),'white')
    for i in range(4):W.paste(Image.open(f'act{i+1}.png').resize((390,844)),(i*392,0))
    W.save('actm.png')
asyncio.run(m())
