import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        # 1. reno size
        print('reno weeks small/avg/big',await pg.evaluate("()=>[900,1600,4500].map(sq=>{const h=genHouse('maple');h.sq=sq;h.plan={kitchen:1,bath:1,floors:1,paint:1};S.cash=1e6;S.crews=9;S.owned.push(h);h.state='own';startReno(h);return h.left})"))
        # 2. leagues: make player very rich and step weeks
        r=await pg.evaluate("""()=>{UI.sheet=null;S.cash=4e8;S.lv=6;const out=[];for(let i=0;i<120;i++){QUEUE=[];nextWeek();if(i%10==0)out.push('w'+S.wk+' lg'+lgI()+' top1:'+S.top1+' pos'+(lgI()?lgPos():'-'))}
          if(lgI()<3){for(let j=0;j<200&&lgI()<3;j++){S.cash*=1.05;QUEUE=[];nextWeek()}}out.push('final lg'+lgI()+' board '+lgBoard().map(x=>x.id+':'+(x.w/1e9).toFixed(2)+'B').join(' '));return out.join(' | ')}""")
        print(r)
        await pg.evaluate("()=>{UI.tab='city';render();scrollTo(0,0);openSheet({k:'league',lg:2,rew:5e6})}");await pg.wait_for_timeout(300);await pg.screenshot(path='g1.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();render();[...document.querySelectorAll('.card')].find(c=>c.classList.contains('lgc')).scrollIntoView()}");await pg.wait_for_timeout(200);await pg.screenshot(path='g2.png')
        # mega project art
        await pg.evaluate("""()=>{const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99;background:#fff;display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px';
          ['community','stadium','sky'].forEach((t,i)=>{w.innerHTML+='<div>'+bldSVG({id:990+i,nb:'hill',seed:i+3,t,state:'done',lot:30000})+'</div>'});w.innerHTML+='<div>'+bldSVG({id:995,nb:'lake',seed:5,t:'sky',state:'build',prog:120,wk:300})+'</div>';document.body.appendChild(w)}""")
        await pg.wait_for_timeout(200);await pg.screenshot(path='g3.png')
        # 3. offline: set up reno + build, pretend we left 20 minutes ago, reload
        await pg.evaluate("""()=>{localStorage.clear();S=fresh();syncWorld();refill();S.lv=3;S.cash=5e6;S.crews=5;const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);h.plan={kitchen:1,bath:1,garden:1};startReno(h);
          const p=genPlot('lake');S.plots.push(p);const d=buyPlot(p,0);startBuild(d,'apt',0);const p2=genPlot('maple');S.plots.push(p2);const d2=buyPlot(p2,0);startBuild(d2,'home',0);save();
          S.ts=Date.now()-20*60*1000;localStorage.setItem(SAVE,JSON.stringify(S))}""")
        await pg.reload();await pg.wait_for_timeout(800)
        print('after reload sheet',await pg.evaluate("UI.sheet&&UI.sheet.k"),await pg.evaluate("UI.sheet&&UI.sheet.items&&UI.sheet.items.map(x=>x.t+' | '+x.s)"))
        await pg.screenshot(path='g4.png')
        print('errs',errs[:3]);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,850),'white')
        for i in range(4):W.paste(Image.open(f'g{i+1}.png').resize((390,844)),(i*392,0))
        W.save('gm.png')
asyncio.run(main())
