import asyncio,re,sys
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
P=sys.argv[1] if len(sys.argv)>1 else 'L'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        await pg.evaluate("()=>{let s=99;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}}")
        await pg.evaluate(JS,260)
        clean="()=>{QUEUE=[];BQ=[];UI.sheet=null;renderSheet();document.querySelectorAll('canvas.confetti,.confetti,#cf').forEach(e=>e.remove());const bn=document.getElementById('bn');if(bn)bn.classList.remove('on');document.querySelectorAll('.toast,#toast').forEach(t=>t.style.display='none')}"
        shots=[]
        for t in ['market','mine','city','co','jr']:
            await pg.evaluate(clean);await pg.evaluate(f"()=>{{UI.tab='{t}';UI.nb='all';render();scrollTo(0,0)}}");await pg.wait_for_timeout(1500 if t=='city' else 300);await pg.evaluate(clean)
            await pg.screenshot(path=f'{P}_{t}.png');shots.append(f'{P}_{t}.png')
        await pg.evaluate(clean);await pg.evaluate("()=>{UI.tab='market';render();openSheet({k:'list',id:S.market.filter(h=>!h.auc)[0].id})}");await pg.wait_for_timeout(400);await pg.screenshot(path=f'{P}_list.png');shots.append(f'{P}_list.png')
        await pg.evaluate(clean);await pg.evaluate("()=>{const h=S.owned[0];openSheet({k:'mine',id:h.id})}");await pg.wait_for_timeout(400);await pg.screenshot(path=f'{P}_own.png');shots.append(f'{P}_own.png')
        await pg.evaluate(clean);await pg.evaluate("()=>{const h=S.owned.find(x=>x.state==='own')||S.owned[0];h.state='own';openSheet({k:'plan',id:h.id})}");await pg.wait_for_timeout(400);await pg.screenshot(path=f'{P}_plan.png');shots.append(f'{P}_plan.png')
        await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,2*848),'white')
        for i,f in enumerate(shots):W.paste(Image.open(f).resize((390,844)),((i%4)*392,(i//4)*848))
        W.save(f'{P}_all.png')
asyncio.run(main())
