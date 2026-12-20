import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        r=await pg.evaluate("""()=>{localStorage.clear();S=fresh();syncWorld();refill();S.lv=3;S.cash=5e5;S.wk=40;const out=[];
         const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);rentOut(h);h.rented=1;
         S.arcs.w={step:0,wk:1,who:'Edith Park',addr:'x',nb:'maple'};S.stat.renos=3;
         for(let i=0;i<400;i++){S.wk++;S.storyWk=0;storyTick();}
         const st=QUEUE.filter(q=>q.k==='story');out.push(st.map(q=>q.arc+q.step).join(','));
         st.forEach(q=>q.ops.forEach(o=>{try{storyAct(JSON.parse(JSON.stringify(q)),o[1])}catch(e){out.push('ERR '+q.arc+o[1]+e)}}));
         ['bar','lux','land','dev','gam','all'].forEach(k=>{S.prof={nb:{maple:3},offN:0,offR:0,lux:0,parts:0};try{spotlight()}catch(e){out.push('SPOT '+e)}});
         try{challenge();rescue();rescue();rescue()}catch(e){out.push('DIR '+e)}
         S.nem=RIVALS[2].id;S.heat[S.nem]=20;for(let i=0;i<30;i++)nemTaunt(i%2);
         for(let i=0;i<60;i++){nextWeek()};QUEUE.forEach(q=>{UI.sheet=q;try{renderSheet()}catch(e){out.push('R '+q.k+e)}});
         return out.join(' | ')}""")
        print(r[:900]);print('errs',errs);await b.close()
asyncio.run(main())
