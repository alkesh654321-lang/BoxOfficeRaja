import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[11,25,.8])
        r=await pg.evaluate("""()=>{const L=ldg();return {rows:L.h.map(r=>{const P=pnl(r);const g=k=>+(r[k]||0).toFixed(2);return [r.y,+P.rev.toFixed(1),+P.cost.toFixed(1),g('other'),+P.net.toFixed(1),+P.inv.toFixed(1),+r.worth.toFixed(0),g('cinRev'),g('cinCost'),g('tvRev'),g('appRev'),g('parkRev')]}),
          emp:[empL('tv'),empL('ott'),empL('park'),cine().br.length],bs:bsheet(),cash:S.cash}}""")
        print('yr rev cost other net invest worth | cinRev cinCost tvRev appRev parkRev');[print(x) for x in r['rows']]
        print('emp',r['emp'],'cash',round(r['cash'],1),'bs nw',round(r['bs']['nw'],1))
        # render-bug check: rendering Empire 50 times must not change TV rating
        print('trp drift from 50 renders:',await pg.evaluate("()=>{if(!empL('tv'))return 'no tv';UI.tab='emp';UI.et='biz';const a=tvc().trp;for(let i=0;i<50;i++)render();return tvc().trp-a}"))
        shots=[]
        for et,ch in [('ch','worth'),('ch','biz'),('ch','mix'),('pl',None),('bs',None),('ch','trp')]:
            await pg.evaluate("([et,ch])=>{UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';UI.tab='emp';UI.et=et;if(ch)UI.ch=ch;UI.chSel=null;render();scrollTo(0,0)}",[et,ch]);await pg.wait_for_timeout(250)
            n=f'ac{len(shots)}.png';await pg.screenshot(path=n,full_page=True);shots.append(n)
        el=await pg.query_selector('[data-a=chsel]');
        print('errs',errs);await b.close()
    from PIL import Image
    ims=[Image.open(s) for s in shots];h=max(i.height for i in ims)
    for k in range(0,6,3):
        W=Image.new('RGB',(400*3,min(h,3600)//2),'white')
        for j,im in enumerate(ims[k:k+3]):W.paste(im.resize((390,im.height//2)),(j*400,0))
        W.save(f'acm{k//3}.png')
asyncio.run(main())
