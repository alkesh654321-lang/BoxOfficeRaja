import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();S.yr=2005;S.cash=1e4;S.lvl=4;
          const T=[['mum',12],['srt',6],['luc',8],['gya',2],['gya',4],['spatan',1],['spatan',2],['sdeesa',1]];const out=[];
          T.forEach(([id,sc],i)=>{const b={id:'t'+i,c:id,sc,pol:1,ren:S.yr,yr:S.yr};cine().br=[b];let p=0;for(let k=0;k<52;k++)p+=brWeek(b);const cost=buildCost(gCity(id),sc);out.push([gCity(id).n,'T'+gCity(id).t,sc,'occ '+Math.round(b.occ*100)+'%','profit/yr '+p.toFixed(2),'build '+cost.toFixed(2),'payback '+(cost/p).toFixed(1)+'y'])});
          cine().br=[];['pun','ahm','jai','srt'].forEach(c=>cine().br.push({id:'x'+c,c,sc:6,pol:1,ren:S.yr,yr:S.yr}));const before=circBoost({ind:'dw'});buyTowns('guj');S.cash=1e4;
          cine().cons.forEach(x=>x.until=0);bizTick();const after=circBoost({ind:'dw'});return {out,before,after,guj:circStats().guj,total:CITY.length}}""")
        for o in r['out']:print(o)
        print('gujarati film boost before/after buying Gujarat towns:',r['before'],r['after'],r['guj'],'cities',r['total'])
        await pg.evaluate("()=>{UI.tab='emp';render();UI.sheet={k:'cbr',tab:4,ci:'guj'};renderSheet()}");await pg.wait_for_timeout(450);await pg.screenshot(path='ct1.png')
        await pg.fill('#csearch','dee');await pg.wait_for_timeout(200);await pg.screenshot(path='ct2.png')
        await pg.evaluate("()=>{UI.sheet={k:'cbr',tab:1};renderSheet()}");await pg.wait_for_timeout(300);await pg.screenshot(path='ct3.png')
        await pg.evaluate("()=>{closeSheet();UI.tab='emp';render()}");await pg.wait_for_timeout(200)
        el=await pg.query_selector('text=Distribution circuits');await el.scroll_into_view_if_needed();await pg.screenshot(path='ct4.png')
        print(errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(400*4,844),'white')
    for i in range(4):W.paste(Image.open(f'ct{i+1}.png').resize((390,844)),(i*400,0))
    W.save('ctm.png')
asyncio.run(main())
