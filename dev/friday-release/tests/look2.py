import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{localStorage.clear();fresh();render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='l1.png')
        await pg.evaluate("()=>{UI.sheet={k:'new',st:0,p:Object.assign(newP(),{title:'Ishq Express',gen:'rom',top:'col'})};renderSheet()}");await pg.wait_for_timeout(500);await pg.screenshot(path='l2.png')
        await pg.evaluate("""()=>{UI.sheet=null;$('sheet').innerHTML='';S.cash=50;const p=Object.assign(newP(),{title:'Dil Ki Baarish',gen:'rom',top:'col',tier:1});p.alloc=gG('rom').mix.map(x=>x*100);ROLES.forEach(r=>p.cast[r]=eligible(r,'bw').find(t=>!isBusy(t)&&canHire(t)).id);startFilm(p);let n=0;while(n<40){n++;tick();if(UI.sheet&&UI.sheet.k==='rel')break;if(UI.sheet){UI.sheet=null;nextSheet()}}UI.animFor=null;renderSheet()}""")
        await pg.wait_for_timeout(4500);await pg.screenshot(path='l3.png')
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';S.yr=2017;S.emp={tv:1,ott:1};cine().br.push({id:'a',c:'pun',sc:8,pol:1,ren:2017,yr:2017,paid:50,occ:.42,lp:.2});UI.tab='emp';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='l4.png')
        print(errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(400*4,844),'white')
    for i in range(4):W.paste(Image.open(f'l{i+1}.png').resize((390,844)),(i*400,0))
    W.save('lm.png')
asyncio.run(main())
