import asyncio,re,json,sys
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
AUD=r'''()=>{UI.queue=[];UI.sheet=null;S.cash+=1e5;S.lvl=Math.max(S.lvl||1,6);
 const pick=t=>CITY.filter(c=>c.t===t&&!cine().br.some(b=>b.c===c.id));
 cine().br=[];const add=(c,sc)=>cine().br.push({id:'a'+c.id+sc,c:c.id,sc,pol:1,ren:S.yr,yr:S.yr,paid:buildCost(c,sc)});
 pick(1).slice(0,4).forEach(c=>add(c,8));pick(2).slice(0,8).forEach(c=>add(c,6));pick(3).slice(0,10).forEach(c=>add(c,2));pick(4).slice(0,20).forEach(c=>add(c,1));
 const T={};cine().br.forEach(b=>{const t=gCity(b.c).t;T[t]=T[t]||{occ:[],lp:[],rev:[],sc:b.sc,paid:0,n:0}});cine().br.forEach(b=>{const t=gCity(b.c).t;T[t].n++;T[t].paid+=b.paid});
 const runsN=[];
 for(let w=0;w<104;w++){tick();UI.sheet=null;UI.queue=[];runsN.push(S.runs.filter(r=>r.i).length);
  cine().br.forEach(b=>{const t=gCity(b.c).t;T[t].occ.push(b.occ);T[t].lp.push(b.lp)})}
 const out={};for(const t in T){const o=T[t].occ.slice().sort((a,b)=>a-b),L=T[t].lp;const avg=a=>{a=a.filter(x=>isFinite(x));return a.reduce((x,y)=>x+y,0)/a.length};
  out['T'+t]={avgOcc:+(avg(o)*100).toFixed(1),low10:+(o[Math.floor(o.length*.1)]*100).toFixed(1),high90:+(o[Math.floor(o.length*.9)]*100).toFixed(1),max:+(o[o.length-1]*100).toFixed(1),
   profitPerBranchYr:+(avg(L)*52).toFixed(2),buildPerBranch:+(T[t].paid/T[t].n).toFixed(2),paybackYrs:+((T[t].paid/T[t].n)/(avg(L)*52)).toFixed(1)}}
 out.yr=S.yr;out.ownFilmsRunningAvg=+(runsN.reduce((a,b)=>a+b,0)/104).toFixed(2);out.weeksNoOwnFilm=runsN.filter(x=>x===0).length;return out}'''
EXC=r'''()=>{UI.queue=[];UI.sheet=null;const p=newP();Object.assign(p,{title:'ExclA',ind:'bw',gen:'act',top:S.un.top[0],tier:3,tone:'mass',cert:'UA',ing:[]});p.alloc=gG(p.gen).mix.map(m=>Math.round(m*100));
 p.cast={};for(const r of ROLES){const L=eligible(r,'bw').filter(q=>!isBusy(q)&&canHire(q));p.cast[r]=L[0].id}p.excl='cin';S.cash+=1e5;startFilm(p);
 let f,log=[];for(let n=0;n<160;n++){const before=S.cash;tick();UI.sheet=null;UI.queue=[];f=S.films.find(x=>x.title==='ExclA');
  if(f&&f.wi&&log.length<8){const br=cine().br,occ=br.reduce((a,b)=>a+b.occ*b.sc,0)/br.reduce((a,b)=>a+b.sc,0);log.push({wk:f.wi,filmGross:+(f.weeks[f.wi-1]||0).toFixed(2),capW:+chainCapW().toFixed(2),avgOccChain:+(occ*100).toFixed(1)})}
  if(f&&f.final)break}
 return {screens:chainScreens(),exclFrac:+exclFrac().toFixed(3),gross:+f.gross.toFixed(2),Q:f.Q,v:f.v,cost:+f.cost.toFixed(2),log}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,int(sys.argv[1]) if len(sys.argv)>1 else 15,.8])
        r=await pg.evaluate(AUD);print(json.dumps(r,indent=0))
        r=await pg.evaluate(EXC);print(json.dumps(r))
        print('errs',errs);await b.close()
asyncio.run(main())
