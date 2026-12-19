import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageChops
SEED="<script>(()=>{let s=12345;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};const D=Date;Date=class extends D{constructor(...a){super(...(a.length?a:[1766100000000]))}static now(){return 1766100000000}}})()</script>"
async def shots(pg,f,tag):
    html=open(f).read().replace('<head>','<head>'+SEED,1);open('/tmp/'+tag+'.html','w').write(html)
    await pg.goto('file:///tmp/'+tag+'.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(400)
    await pg.evaluate("document.getElementById('toast').style.visibility='hidden'")
    out=[]
    steps=["UI.tab='bazaar'","UI.sheet={k:'list',id:S.market[0].id}","UI.sheet=null;const c=S.market.slice().sort((a,b)=>a.ask-b.ask)[0];buy(c.id,c.ask);UI.sheet=null","UI.sheet={k:'mine',id:S.cars[0].id}","UI.sheet=null;UI.tab='imp'","UI.tab='shop'","UI.sheet={k:'ach'}","UI.sheet={k:'munshi'}"]
    for i,s in enumerate(steps):
        await pg.evaluate("()=>{"+s+";render()}");await pg.wait_for_timeout(250)
        p=f'/tmp/{tag}{i}.png';await pg.screenshot(path=p,animations='disabled');out.append(p)
    return out
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        A=await shots(pg,sys.argv[1],'A');B=await shots(pg,sys.argv[2],'B')
        for a,bb in zip(A,B):
            d=ImageChops.difference(Image.open(a).convert('RGB'),Image.open(bb).convert('RGB')).getbbox();print(a,d)
        print('errs',errs);await b.close()
asyncio.run(main())
