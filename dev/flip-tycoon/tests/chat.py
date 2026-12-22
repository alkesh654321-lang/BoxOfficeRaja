import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;S.wk=40;S.cash=3e5;S.duelWk=0;S.storyWk=0;for(let i=0;i<800&&!QUEUE.length;i++){S.duelWk=0;S.storyWk=0;duelOffer()}nextQueue()}");await pg.wait_for_timeout(3500)
    print('sheet',await pg.evaluate("()=>UI.sheet&&[UI.sheet.k,UI.sheet.arc,UI.sheet.who]"))
    await pg.screenshot(path='ch1.png')
    await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.storyWk=0;const h=S.market[0];tell('j',8,{av:'📰',col:'#5A5145',who:S.cast.jour,role:'Reporter, The Curb Chronicle',t:`\"Family evicted after just 3 weeks.\" ${S.cast.jour.split(' ')[0]} wrote about your tenants at ${h.addr}. Buyers in ${gNB(h.nb).n} will offer a little less for a while.`,ops:[['Fair enough','ok']],force:1});nextQueue()}");await pg.wait_for_timeout(2500)
    await pg.screenshot(path='ch2.png')
    # accept duel path works
    await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.duel=null;S.duelWk=0;S.storyWk=0;for(let i=0;i<800&&!QUEUE.length;i++){S.duelWk=0;S.storyWk=0;duelOffer()}nextQueue()}");await pg.wait_for_timeout(3000)
    await pg.click('.rbub.pri');await pg.wait_for_timeout(400)
    ok=await pg.evaluate("()=>!!S.duel");print(('duel accepted' if ok else 'FAIL duel not accepted'),'errs',errs)
    await b.close()
    from PIL import Image
    W=Image.new('RGB',(784,844),'white')
    for i in range(2):W.paste(Image.open(f'ch{i+1}.png').resize((390,844)),(i*394,0))
    W.save('chm.png')
asyncio.run(m())
