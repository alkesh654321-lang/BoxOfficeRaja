import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        r=await pg.evaluate("""()=>{localStorage.clear();S=fresh();syncWorld();refill();conTick();const cnt={};let weeksWith=0,tot=0;const per=[];
         for(let w=0;w<200;w++){QUEUE=[];nextWeek();if(QUEUE.length)weeksWith++;tot+=QUEUE.length;QUEUE.forEach(q=>{const k=q.k+(q.arc?':'+q.arc:'');cnt[k]=(cnt[k]||0)+1});if(w<60)per.push(QUEUE.length)}
         return {weeksWith,tot,cnt,first60:per.join('')}}""")
        print(r,errs[:3]);await b.close()
asyncio.run(main())
