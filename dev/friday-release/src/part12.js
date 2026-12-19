
/* ================= AUDIT: BALANCE, RIVALS, ACHIEVEMENTS, SOUND ================= */
const hcap=H=>H>2?2+(H-2)*.35:H;
const TAX=.25;
// rival big releases that compete with yours
/* (older version removed) */
// achievements
const ACH=[['first','Lights, camera, action','Release your first film',()=>S.films.length>=1],['hit1','First hit','Score your first Hit',()=>S.films.some(f=>f.final&&f.v>=3)],
 ['bb1','Blockbuster!','Score a Blockbuster',()=>S.films.some(f=>f.final&&f.v>=5)],['atbb','All-time great','Score an All-time blockbuster',()=>S.films.some(f=>f.final&&f.v>=6)],
 ['c100','100 crore club','A film grosses ₹100 crore',()=>S.films.some(f=>f.gross>=100)],['c1000','1000 crore club','A film grosses ₹1,000 crore',()=>S.films.some(f=>f.gross>=1000)],
 ['streak5','Midas touch','5 hits in a row',()=>S.bestStreak>=5],['f25','Prolific','Release 25 films',()=>S.films.length>=25],['f100','Film factory','Release 100 films',()=>S.films.length>=100],
 ['aw1','On stage','Win your first award',()=>S.awards.length>=1],['aw10','Trophy cabinet','Win 10 awards',()=>S.awards.length>=10],['r1','Number one','Finish a year as the top studio',()=>!!S.seen.r1],
 ['lv4','Major player','Reach studio level 4',()=>(S.lvl||1)>=4],['lv7','Hollywood powerhouse','Reach studio level 7',()=>(S.lvl||1)>=7],['ind5','Pan-India','Open 5 film industries',()=>S.un.ind.length>=5],
 ['hw','Hello Hollywood','Release a Hollywood film',()=>S.films.some(f=>f.ind==='hw')],['disc','Star maker','Your discovery becomes a superstar',()=>S.tal.some(t=>t.own&&t.star)],
 ['jodi','Made for each other','Create a hit jodi',()=>Object.values(S.pairs||{}).some(p=>p.hits>=2)],['cin10','Cinema baron','Own 10 cinema branches',()=>cine().br.length>=10],
 ['abroad','Going global','Open a cinema abroad',()=>cine().br.some(b=>gCity(b.c).w)],['subs','Streaming giant','1 crore Raja Play subscribers',()=>!!S.appx&&S.appx.subs>=100],
 ['ctr10','Gun for hire','Deliver 10 contract films',()=>(ctr().done||0)>=10],['multi','Ensemble magic','A multi-starrer Blockbuster',()=>S.films.some(f=>f.final&&f.v>=5&&f.castN&&(f.castN.hero2||f.castN.heroine2))],
 ['mix','Genre bender','A Blockbuster with a genre mix',()=>S.films.some(f=>f.final&&f.v>=5&&f.gen2)],['worth','Tycoon','Empire worth ₹10,000 crore',()=>netWorth()>=1e4]];
function achCheck(){S.ach=S.ach||{};ACH.forEach(a=>{if(!S.ach[a[0]]&&a[3]()){S.ach[a[0]]=S.yr;toast('🏅 Achievement: '+a[1]);sfx('chime')}})}
function achCard(){S.ach=S.ach||{};const n=Object.keys(S.ach).length;return `<div class="card"><h3>Achievements ${n}/${ACH.length}</h3><div class="ppl">${ACH.map(a=>`<div class="pp ${S.ach[a[0]]?'':'lock'}" style="grid-template-columns:28px 1fr auto;padding:6px 10px"><span style="font-size:20px">${S.ach[a[0]]?'🏅':'🔒'}</span><div><b>${a[1]}</b><small>${a[2]}</small></div><small>${S.ach[a[0]]||''}</small></div>`).join('')}</div></div>`}
// sound effects made in code (work offline)
let AC=null;
document.addEventListener('pointerdown',()=>{try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}});
function tone(f,t0,d,type,vol){const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,AC.currentTime+t0);g.gain.linearRampToValueAtTime(vol||.12,AC.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+t0+d);o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t0);o.stop(AC.currentTime+t0+d+.05)}
function sfx(k){if(!S||S.mute||!AC||AC.state!=='running')return;try{
 if(k==='fanfare')[523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.35,'triangle',.14));
 else if(k==='big')[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.1,.5,'square',.07));
 else if(k==='flop')[392,370,349,294].forEach((f,i)=>tone(f,i*.22,.3,'sawtooth',.06));
 else if(k==='cash'){tone(1568,0,.12,'square',.06);tone(2093,.08,.25,'square',.06)}
 else if(k==='chime')[880,1175,1568].forEach((f,i)=>tone(f,i*.09,.4,'sine',.12));
 else if(k==='drum'){for(let i=0;i<10;i++)tone(110+R()*30,i*.06,.08,'square',.05)}}catch(e){}}
function natBO(){return 1500*era()}
function mktSat(){const r=(S.lastIn||0)/natBO();return 1/(1+Math.max(0,r-.3)*1.5)}
function mktSatW(){const r=(S.lastW||0)/(28000*era());return 1/(1+Math.max(0,r-.15)*1.5)}
