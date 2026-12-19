import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();let a={q:0,ex:0,xp:0,mix:0,dir:0};const n=300;
          for(let i=0;i<n;i++){const g=pick(S.un.gen),p=Object.assign(newP(),{title:'x',gen:g,top:pick(S.un.top),tier:0});p.alloc=gG(g).mix.map(m=>Math.round(m*100+(R()-.5)*8));
           if(R()<.5)p.gen2=pick(S.un.gen.filter(x=>x!==g));p.tone=pick(TONES)[0];p.cert=pick(['U','UA','A']);p.ing=ING.filter(()=>R()<.15).slice(0,3).map(i=>i.id);
           ROLES.forEach(r=>{const L=eligible(r,'bw');p.cast[r]=pick(L).id});p.mods={q:0,h:1};p.qr=0;
           a.q+=quality(p);a.ex+=extraQ(p);a.xp+=expQ(p);a.mix+=mixScore(g,p.alloc,p.gen2).s;a.dir+=gTal(p.cast.dir).sk}
          for(const k in a)a[k]=+(a[k]/n).toFixed(2);return a}""")
        print(r);await b.close()
asyncio.run(main())
