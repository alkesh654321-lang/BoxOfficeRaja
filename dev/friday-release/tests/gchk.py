import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();const bad=Object.entries(TASTE).filter(([k,v])=>v.length!==GEN.length).map(x=>x[0]);
          const tops=TOP.filter(t=>Object.keys(t.g).concat(t.b).some(g=>!gG(g))).map(t=>t.id);const tw=GEN.filter(g=>!TW[g.id]).map(g=>g.id);
          S.un.gen=GEN.map(g=>g.id);S.un.top=TOP.map(t=>t.id);S.rp=500;UI.sheet={k:'new',st:0,p:Object.assign(newP(),{gen:'sup',title:'X'})};renderSheet();return {gens:GEN.length,tops:TOP.length,bad,tops_bad:tops,tw}}""")
        print(r)
        await pg.wait_for_timeout(400);await pg.screenshot(path='g1.png',full_page=False)
        el=await pg.query_selector('text=Story topic');await el.scroll_into_view_if_needed();await pg.screenshot(path='g2.png')
        print(errs);await b.close()
asyncio.run(main())
