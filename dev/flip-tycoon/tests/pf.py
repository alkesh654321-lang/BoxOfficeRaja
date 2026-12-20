import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844});pg=await ctx.new_page()
        errs=[];pg.on('console',lambda m:errs.append(m.text[:600]) if m.type=='error' else None)
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        for run in range(4):
            r=await pg.evaluate("""()=>{localStorage.removeItem('flipErr');S=fresh();syncWorld();refill();UI.sheet=null;S.lv=4;for(let i=0;i<260;i++){QUEUE=[];nextWeek()}S.cash=2e8;
              S.rv.forEach(x=>{if(!S.acq.some(a=>a.id===x.id))S.acq.push({id:x.id,val:1,inc:1,wk:S.wk})});retroXfer();QUEUE=[];
              const out=[];['mine','city','co','market','jr'].forEach(t=>{UI.tab=t;render();if(document.getElementById('mn').textContent.includes('Something went wrong'))out.push(t)});
              return [out,S.owned.length,S.dev.length,localStorage.getItem('flipErr')]}""")
            print(r)
        print('console',errs[:2]);await b.close()
asyncio.run(main())
