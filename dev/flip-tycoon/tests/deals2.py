import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        r=await pg.evaluate("""()=>{UI.sheet=null;S.lv=4;S.cash=9e6;S.wk=50;const out=[];
         const p=genPlot('maple');S.plots.push(p);buyPlot(p,0);const p2=genPlot('lake');S.plots.push(p2);const d2=buyPlot(p2,0);d2.t='hotel';d2.state='done';d2.ab=0;d2.ql=0;
         for(let i=0;i<5;i++){const h=genHouse('hill');S.market.push(h);buy(h,h.ask,0)}
         let n=0;for(let t=0;t<3000&&n<200;t++){QUEUE=[];S.dealWk=-99;dealsTick(1);QUEUE.forEach(x=>{n++;try{dealText(x);UI.sheet=x;renderSheet();if(!UI.sheet)out.push('closed '+x.d)}catch(e){out.push(x.d+': '+e.message)}})}
         // render every tab
         ['market','mine','city','co','jr'].forEach(t=>{UI.sheet=null;UI.tab=t;try{render()}catch(e){out.push('tab '+t+e.message)}if(document.getElementById('mn').textContent.includes('Something went wrong'))out.push('tab broke '+t)});
         return out.slice(0,10).join(' | ')+' deals tested '+n}""")
        print(r,'errs',errs[:3]);await b.close()
asyncio.run(main())
