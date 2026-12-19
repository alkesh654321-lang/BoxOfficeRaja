import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,14,.8])
        await pg.evaluate("""()=>{UI.queue=[];UI.sheet=null;S.cash+=500;if(!empL('tv'))buyEmp('tv');CITY.filter(c=>c.t<=3).slice(0,8).forEach(c=>{if(!cine().br.some(b=>b.c===c.id))cine().br.push({id:'z'+c.id,c:c.id,sc:SIZES[c.t][1],pol:1,ren:S.yr,yr:S.yr,paid:1,occ:0})});
          S.dAsk=0;dealAsk();S.dAsk=0;dealAsk();const o=doffs()[0];dealAccept(o.id);S.dAsk=0;dealAsk();for(let i=0;i<14;i++){tick();UI.queue=[];UI.sheet=null}$('sheet').innerHTML='';UI.tab='emp';UI.et='biz';render()}""")
        await pg.add_style_tag(content='[class*=toast]{display:none!important}')
        el=await pg.query_selector('text=Partner deals');await el.scroll_into_view_if_needed();await pg.wait_for_timeout(200);await pg.screenshot(path='d1.png')
        await pg.mouse.wheel(0,560);await pg.wait_for_timeout(200);await pg.screenshot(path='d2.png')
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(800,844),'white')
    for i in range(2):W.paste(Image.open(f'd{i+1}.png').resize((390,844)),(i*400,0))
    W.save('dm.png')
asyncio.run(main())
