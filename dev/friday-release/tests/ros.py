import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();S.cash=50;S.fame=30;S.lvl=2;UI.tab='stars';render()}")
        el=await pg.query_selector('[data-a=prof]');v=await el.get_attribute('data-v')
        # open a hireable hero profile
        await pg.evaluate("()=>{const t=S.tal.filter(t=>t.role==='hero'&&t.ind==='bw'&&canHire(t)).sort((a,b)=>b.sp-a.sp)[0];UI.sheet={k:'prof',id:t.id};renderSheet()}")
        await pg.wait_for_timeout(450);await pg.screenshot(path='s1.png')
        await pg.click('[data-a=sign]');await pg.wait_for_timeout(450);await pg.screenshot(path='s2.png')
        await pg.click('[data-a=signgo][data-v="3"]');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='s3.png')
        r=await pg.evaluate("""()=>{const t=roster()[0];const p=Object.assign(newP(),{title:'X',gen:sigOf(t),top:'col',tier:1});ROLES.forEach(r=>p.cast[r]=eligible(r,'bw').find(x=>!isBusy(x)&&canHire(x)).id);p.cast.hero=t.id;
          const c=prodCost(p);UI.sheet={k:'new',st:2,p};renderSheet();return {fees:c.fees,heroFee:fee(t,1),sig:sigOf(t),sigQ:sigQ(p),bill:roster().reduce((a,x)=>a+x.rost.sal,0)}}""")
        print(r);await pg.wait_for_timeout(450);await pg.screenshot(path='s4.png')
        # year end renew + fire
        r2=await pg.evaluate("""()=>{UI.sheet=null;const t=roster()[0];const c0=S.cash;for(let i=0;i<52;i++){UI.sheet=null;UI.queue=[];tick()}const paid=c0-S.cash;const msg=fireStar(t);return {paid:+paid.toFixed(2),msg,rost:roster().length}}""")
        print(r2,errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(400*4,844),'white')
    for i in range(4):W.paste(Image.open(f's{i+1}.png').resize((390,844)),(i*400,0))
    W.save('sm.png')
asyncio.run(main())
