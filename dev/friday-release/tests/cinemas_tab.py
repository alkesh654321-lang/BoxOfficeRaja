import asyncio,sys,json
from playwright.async_api import async_playwright
BOT=r'''([seed,years,skill])=>{let x=seed;Math.random=()=>{x=(x*1664525+1013904223)%4294967296;return x/4294967296};R=Math.random;
 localStorage.clear();fresh();UI.queue=[];UI.sheet=null;const log=[],ver=[0,0,0,0,0,0,0];let errs=[];
 function resolve(){let n=0;while((UI.sheet||UI.queue.length)&&n<50){n++;if(!UI.sheet)nextSheet();const s=UI.sheet;if(!s)break;if(s.k==='ev'){const p=S.prods.find(q=>q.id===s.id);if(p)EVTS[s.e].o[R()<.5?0:1][1](p)}if(s.k==='bust'){return 'bust'}if(s.k==='permit')permAct(s,R()<.5);if(s.k==='ott'){if(R()<.5)ottMore(s);ottAccept(s)}if(s.k==='rel'&&R()<.3){const f=S.films.find(x=>x.id===s.id);if(f&&mgOffer(f))mgTake(f)}UI.sheet=null}}
 function bestCombo(){let best=null,bs=-9;for(const i of S.un.ind)for(const g of S.un.gen)for(const t of S.un.top){const k1=S.known['ig:'+i+':'+g],k2=S.known['tg:'+t+':'+g];let sc=(k1===undefined?.5:k1)*1+(k2===undefined?.5:k2)+gI(i).M*.8+R()*1.5;if(S.trend.hot===g)sc+=.8;if(S.trend.cold===g)sc-=.8;if(S.films.slice(-3).some(f=>f.gen===g&&f.top===t))sc-=2;if(sc>bs){bs=sc;best=[i,g,t]}}return best}
 function make(){const [i,g,t]=skill>0?bestCombo():[pick(S.un.ind),pick(S.un.gen),pick(S.un.top)];const p=newP();Object.assign(p,{title:'F'+S.films.length,ind:i,gen:g,top:t});
  if(R()<.5){const o=S.un.gen.filter(x=>x!==g);p.gen2=pick(o)}p.tone=pick(TONES)[0];p.cert=pick(['U','UA','A']);p.ing=ING.filter(()=>R()<.15).slice(0,3).map(i=>i.id);const mix=gG(g).mix;p.alloc=skill>0?mix.map(m=>Math.round(m*100+(R()-.5)*20*(2-skill))):[25,25,25,25].map(v=>v+Math.round((R()-.5)*40));
  for(let tier=S.office+1;tier>=0;tier--){if(TIER[tier].o>S.office)continue;p.tier=tier;p.cast={};
   for(const r of ROLES){const L=eligible(r,i).filter(q=>!q.busy&&canHire(q));const budget=TIER[tier].c*era()*.35;const c=L.filter(q=>fee(q,tier)<budget);const pickT=(c.length?c:L.slice(-1))[0];if(!pickT)return false;p.cast[r]=pickT.id}
   if(R()<.3){const L=eligible('hero',i).filter(q=>!isBusy(q)&&canHire(q)&&q.id!==p.cast.hero);if(L[0])p.cast.hero2=L[0].id}if(S.cash>=totalCost(p)*.5*1.3||(tier<=1&&distOK(p))){startFilm(p);return true}}return false}
 function research(){if(R()<.05){const ok=CITY.filter(c=>!cityLock(c));if(ok.length){const c=pick(ok);if(S.cash>buildCost(c,8)*3)openBranch(c.id,8)}}if(S.yr>=2017&&empL('ott')&&R()<.01)appx().pi=Math.floor(R()*4);for(const e of EMP){if(S.yr>=e.yr&&empL(e.id)<10&&S.cash>empCost(e)*3)buyEmp(e.id)}const o=OFFICE[S.office+1];if(o&&S.fame>=o.fame&&S.cash>o.c*era()*1.6)buy('office');
  for(const g of GEN)if(!S.un.gen.includes(g.id)&&S.rp>=g.rp+5)buy('gen',g.id);
  for(const t of TOP)if(!S.un.top.includes(t.id)&&S.rp>=t.rp+5)buy('top',t.id);
  for(const d of DEPT)if(!S.un.dept.includes(d.id)&&S.rp>=d.rp+5&&S.cash>(d.c||0)*era()*2&&(!d.yr||S.yr>=d.yr))buy('dept',d.id);
  for(const i of IND)if(!S.un.ind.includes(i.id)&&S.rp>=i.rp+10&&S.cash>i.c*era()*2&&(!i.needOffice||S.office>=i.needOffice))buy('ind',i.id)}
 const y0=S.yr;let lastYr=S.yr;
 while(S.yr<y0+years){try{if(usedSlots()<slots()&&ctr().offers.length&&R()<.25){const o=ctr().offers[0],c={};CTYPE[o.k].roles.forEach(r=>{const L=eligible(r,o.ind).filter(t=>!isBusy(t)&&!Object.values(c).includes(t.id));if(L[0])c[r]=L[0].id});if(Object.keys(c).length===CTYPE[o.k].roles.length)ctrStart(o,c)}if(usedSlots()<slots())make();if(UI.queue.length||UI.sheet){if(resolve()==='bust'){log.push({yr:S.yr,bust:1});break}}tick();if(resolve()==='bust'){log.push({yr:S.yr,bust:1});break}research();}catch(e){errs.push(String(e).slice(0,200));break}
  if(S.yr!==lastYr){lastYr=S.yr;const fl=S.films.filter(f=>f.yr===S.yr-1);log.push({yr:S.yr-1,cash:Math.round(S.cash*10)/10,fame:Math.round(S.fame),off:S.office,rp:Math.round(S.rp),n:fl.length,v:fl.map(f=>f.v).join(''),roi:fl.map(f=>f.roi.toFixed(1)).join(' '),bo:Math.round(fl.reduce((a,f)=>a+f.gross,0)),rv:Math.round(Math.max(...S.rivals.map(r=>r.last||0))),q:fl.map(f=>f.Q.toFixed(1)).join(' '),un:S.un.gen.length+'/'+S.un.top.length+'/'+S.un.ind.length+'/'+S.un.dept.length,emp:JSON.stringify(S.emp||{}),worth:Math.round(netWorth()),br:cine().br.length,subs:Math.round(appx().subs),ctr:ctr().done||0,rep:Math.round(ctr().rep),rank:S.rivals.filter(r=>r.last>fl.reduce((a,f)=>a+f.gross,0)).length+1})}}
 S.films.forEach(f=>ver[f.v]++);return {log,ver,errs}}'''
async def main():
    seed=int(sys.argv[1]);years=int(sys.argv[2]);skill=float(sys.argv[3])
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate(BOT,[seed,years,skill])
        await pg.evaluate("()=>{const t=document.getElementById('title');t&&t.remove();document.querySelectorAll('.offm,.spl,.hfs').forEach(e=>e.remove());FX.p=[];UI.sheet=null;UI.queue=[];document.getElementById('sheet').innerHTML='';const b=cine().br;b.forEach((x,i)=>{if(i%3==1)x.lyp=-Math.abs(x.lyp||1)*0.4});UI.tab='emp';UI.et='biz';render()}")
        print('branches',await pg.evaluate("cine().br.length"))
        c=await pg.evaluate_handle("document.querySelector('.cinall').closest('.card')");await c.as_element().screenshot(path='/tmp/c0.png')
        await pg.click('.cinall');await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/c1.png',full_page=False)
        await pg.select_option('#cgSel','circ');await pg.wait_for_timeout(200);await pg.select_option('#csSel','loss');await pg.wait_for_timeout(200);await pg.evaluate("scrollTo(0,0)");await pg.screenshot(path='/tmp/c2.png')
        await pg.click('[data-a=cfil][data-v=loss]');await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/c3.png')
        await pg.evaluate("()=>{UI.cf='all';UI.cg='tier';UI.cs='profit';render();document.querySelectorAll('.spl,#toast,.toast').forEach(e=>e.style.display='none');FX.p=[];document.querySelector('.cgrp').scrollIntoView({block:'start'});scrollBy(0,-120)}");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/c4.png');await pg.click('.crow');await pg.wait_for_timeout(300);print('sheet',await pg.evaluate("UI.sheet&&UI.sheet.k"))
        print('verdicts',r['ver'],'errs',r['errs'],errs[:3])
        await b.close()
asyncio.run(main())
