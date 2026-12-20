import asyncio
from playwright.async_api import async_playwright
SET="""()=>{localStorage.clear();S=fresh();S.lv=4;S.cash=3.2e6;S.flips=14;S.wk=60;refill();conTick();plotsTick();
 // world state
 S.rv.forEach((x,i)=>{for(let j=0;j<4;j++)rvPin(x,pick(NB.filter(n=>rvFits(gRV(x.id),n.id))).id,j==0&&i>2?1:0)});
 S.rv[0].w=420000;S.rv[1].w=1.3e6;S.inf={maple:14,old:6,rust:26,lake:3};S.passed=['twins','dana'];
 const h1=genHouse('maple');S.market.push(h1);buy(h1,h1.ask,0);const h2=genHouse('old');S.market.push(h2);buy(h2,h2.ask,0);rentOut(h2);
 const p=genPlot('lake');S.plots.push(p);const d=buyPlot(p,0);startBuild(d,'apt',0);d.prog=4;
 const p2=genPlot('hill');S.plots.push(p2);const d2=buyPlot(p2,0);d2.t='hotel';d2.ql=0;d2.state='rent';d2.ab=0;devOffer(d2);
 const p3=genPlot('maple');S.plots.push(p3);const d3=buyPlot(p3,0);d3.t='home';d3.ql=0;d3.state='done';d3.ab=0;devOffer(d3);
 S.staff={agent:2,insp:3,fore:1};S.market.forEach((h,i)=>{if(i<2){h.rv=['vic','rick'][i];h.rvWk=S.wk;h.rvAmt=h.ask}});
 S.stat.built=2;QUEUE=[];UI.sheet=null;UI.tab='market';UI.nb='all';render();renderSheet()}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate(SET);await pg.wait_for_timeout(200)
        shots=[]
        async def sh(n,js=None,full=False,wait=250):
            if js:await pg.evaluate(js)
            await pg.wait_for_timeout(wait);await pg.screenshot(path=n,full_page=full);shots.append(n)
        await sh('v1.png',full=True)
        await sh('v2.png',"()=>{UI.tab='city';render();scrollTo(0,0)}",full=True)
        await sh('v3.png',"()=>{UI.tab='mine';render();scrollTo(0,0)}",full=True)
        await sh('v4.png',"()=>{UI.tab='co';render();scrollTo(0,0)}",full=True)
        await sh('v5.png',"()=>{UI.tab='market';render();const h=S.market.find(x=>x.rv);h.story='haunt';openSheet({k:'list',id:h.id})}")
        await sh('v6.png',"()=>{UI.sheet=null;const d=S.dev.find(x=>x.state==='build');openSheet({k:'dev',id:d.id})}")
        await sh('v7.png',"()=>{UI.sheet=null;S.cash=9e6;const p=genPlot('ocean');S.plots.push(p);const d=buyPlot(p,0);openSheet({k:'bplan',id:d.id,ql:1,t:'villa'})}")
        await sh('v8.png',"()=>{UI.sheet=null;openSheet({k:'paper',h:'New metro line for Old Town',sub:'Commuters cheer as the city approves three new stations.',eff:'Prices in Old Town jump 9%.',ic:'🚇'})}")
        await sh('v9.png',"()=>{UI.sheet=null;openSheet({k:'pass',rv:'sophie'})}",wait=900)
        await sh('v10.png',"()=>{UI.sheet=null;const d=S.dev.find(x=>x.t==='home');openSheet({k:'built',id:d.id})}",wait=200)
        await sh('v11.png',"()=>{UI.sheet=null;openSheet({k:'find',ic:'🖼️',t:'A forgotten painting in the attic. An art dealer wants it.',msg:'You sold it for $18,500.',cash:18500,addr:'12 Elm St'})}",wait=200)
        await sh('v12.png',"()=>{UI.sheet=null;openSheet({k:'rival',id:'rick'})}")
        # all building types
        await pg.evaluate("""()=>{UI.sheet=null;renderSheet();const w=document.createElement('div');w.id='gal';w.style.cssText='position:fixed;inset:0;z-index:99;background:#fff;display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;overflow:auto';
          BT.forEach((t,i)=>{const d={id:900+i,nb:'lake',seed:i*7+3,t:t.id,state:'done',lot:10000};w.innerHTML+='<div>'+bldSVG(d)+'</div>'});
          const d={id:950,nb:'old',seed:9,t:'tower',state:'build',prog:8,wk:20};w.innerHTML+='<div>'+bldSVG(d)+'</div>';w.innerHTML+='<div>'+bldSVG({id:951,nb:'maple',seed:4},{state:'plot'})+'</div>';document.body.appendChild(w)}""")
        await sh('v13.png')
        print('errs',errs);await b.close()
asyncio.run(main())
