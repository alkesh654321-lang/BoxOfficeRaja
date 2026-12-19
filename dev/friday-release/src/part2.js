/* ================= DATA ================= */
const IND=[
 {id:'bw',n:'Bollywood',l:'Hindi',M:1,city:'Mumbai',rp:0,c:0},
 {id:'mr',n:'Marathi cinema',l:'Marathi',M:.1,city:'Mumbai',rp:0,c:0},
 {id:'dw',n:'Dhollywood',l:'Gujarati',M:.07,city:'Mumbai',rp:0,c:0},
 {id:'kw',n:'Kollywood',l:'Tamil',M:.55,city:'Chennai',rp:25,c:2},
 {id:'tw',n:'Tollywood',l:'Telugu',M:.6,city:'Hyderabad',rp:25,c:2},
 {id:'mw',n:'Mollywood',l:'Malayalam',M:.22,city:'Kochi',rp:15,c:1},
 {id:'sw',n:'Sandalwood',l:'Kannada',M:.2,city:'Bengaluru',rp:15,c:1},
 {id:'bn',n:'Bengali cinema',l:'Bengali',M:.11,city:'Kolkata',rp:12,c:1},
 {id:'pw',n:'Pollywood',l:'Punjabi',M:.12,city:'Chandigarh',rp:12,c:1},
 {id:'hw',n:'Hollywood',l:'English',M:1.8,city:'Los Angeles',rp:120,c:60,needOffice:3}];
const TERR=[
 {id:'di',n:'Overseas Indians',d:'USA, UK, Gulf, Australia',f:'🌏',M:.12,t:{fam:2,rom:2,com:1,soc:1,bio:1,hor:-1,sci:-1,myth:-1,dan:1,his:1}},
 {id:'na',n:'North America',d:'mainstream cinemas',f:'🇺🇸',M:1,t:{act:2,sci:2,com:1,hor:1,thr:1,soc:-1,myth:-1,sup:2,ani:2,crm:1}},
 {id:'eu',n:'Europe',d:'UK, France, Germany and more',f:'🇪🇺',M:.9,t:{thr:2,bio:1,rom:1,soc:1,myth:-1,pat:-2,mys:2,crm:1,his:1,mil:-1}},
 {id:'cn',n:'China',d:'huge, but censors may block you',f:'🇨🇳',M:1,ban:.18,t:{sci:2,act:2,myth:1,spo:1,soc:1,hor:-2,rom:-1,sup:2,fan:2,ani:1,his:1,pol:-2}},
 {id:'jk',n:'Japan and Korea',d:'loyal, picky audiences',f:'🇯🇵',M:.5,t:{fam:1,sci:1,myth:1,thr:1,rom:1,pat:-2,ani:2,fan:1,mys:1,mil:-2}},
 {id:'la',n:'Latin America',d:'Brazil, Mexico and more',f:'🌎',M:.4,t:{act:2,hor:2,com:1,rom:1,spo:1,bio:-1,dan:1,sup:1,crm:1}},
 {id:'in',n:'India (dubbed)',d:'Hindi, Tamil and Telugu versions',f:'🇮🇳',M:.5,t:{act:2,sci:1,myth:1,rom:-1,com:-1,sup:2,fan:1,ani:1}},
 {id:'me',n:'Middle East',d:'Gulf and beyond',f:'🕌',M:.2,t:{act:1,fam:1,com:1,hor:-1,rom:-1,his:1,kid:1}}];
const gTr=id=>TERR.find(x=>x.id===id);
const terrFit=(t,gen)=>t.t[gen]||0;
function terrList(p){return p.ind==='hw'?TERR.filter(t=>t.id!=='di'&&t.id!=='na'):TERR.filter(t=>t.id!=='in')}
function terrOK(t,p){return p.ind==='hw'||t.id==='di'||S.un.dept.includes('dub')}
function terrMult(t,p){const home=gI(p.ind);return (t.id==='di'?t.M*Math.max(.3,home.M):t.M*(p.ind==='hw'?1:.3))*(1+terrFit(t,p.gen)*.3)}
function terrCost(t,p){const base=TIER[p.tier].c*era()*(p.ind==='hw'?2.5:1);return base*.06*t.M*(p.ind==='hw'?1:.6)+.01*era()}
const GEN=[
 {id:'act',n:'Masala action',e:'💥',mix:[.2,.45,.2,.15],col:['#B3261E','#F6A623'],rp:0},
 {id:'rom',n:'Romance',e:'💞',mix:[.35,.05,.5,.1],col:['#C2185B','#FFB4C8'],rp:0},
 {id:'fam',n:'Family drama',e:'👨‍👩‍👧',mix:[.5,.05,.35,.1],col:['#8E5A12','#FFD27A'],rp:0},
 {id:'com',n:'Comedy',e:'😂',mix:[.55,.1,.3,.05],col:['#0E8A6B','#FFE45C'],rp:0},
 {id:'thr',n:'Thriller',e:'🔪',mix:[.6,.2,.05,.15],col:['#111827','#60A5FA'],rp:10},
 {id:'hor',n:'Horror',e:'👻',mix:[.4,.1,.05,.45],col:['#0B0F0C','#7CFC9A'],rp:10},
 {id:'soc',n:'Social message',e:'📢',mix:[.7,.05,.2,.05],col:['#1E3A8A','#FDE68A'],rp:12},
 {id:'bio',n:'Biopic',e:'🎖️',mix:[.65,.1,.15,.1],col:['#3F2A14','#E9C46A'],rp:15},
 {id:'spo',n:'Sports',e:'🏏',mix:[.45,.3,.15,.1],col:['#14532D','#86EFAC'],rp:15},
 {id:'pat',n:'Patriotic',e:'🇮🇳',mix:[.35,.35,.15,.15],col:['#9A3412','#34D399'],rp:15},
 {id:'myth',n:'Mythology',e:'🔱',mix:[.25,.25,.15,.35],col:['#4C1D95','#FBBF24'],rp:20},
 {id:'sci',n:'Sci-fi',e:'🚀',mix:[.3,.2,.05,.45],col:['#0C4A6E','#22D3EE'],rp:30},
 {id:'kid',n:"Children's film",e:'🧒',mix:[.5,.1,.25,.15],col:['#0369A1','#FDE68A'],rp:8},
 {id:'dan',n:'Dance musical',e:'💃',mix:[.25,.15,.5,.1],col:['#BE185D','#FDE047'],rp:10},
 {id:'crm',n:'Crime drama',e:'🕵️',mix:[.5,.3,.05,.15],col:['#1F2937','#F87171'],rp:12},
 {id:'mys',n:'Mystery',e:'🔍',mix:[.65,.1,.05,.2],col:['#0F172A','#A5B4FC'],rp:12},
 {id:'pol',n:'Political drama',e:'🗳️',mix:[.7,.1,.1,.1],col:['#3F3F46','#FB923C'],rp:15},
 {id:'mil',n:'War film',e:'🎖',mix:[.3,.4,.1,.2],col:['#365314','#D9F99D'],rp:20},
 {id:'his',n:'Historical epic',e:'🏰',mix:[.35,.25,.15,.25],col:['#7C2D12','#FCD34D'],rp:25},
 {id:'fan',n:'Fantasy adventure',e:'🐉',mix:[.3,.25,.1,.35],col:['#065F46','#C4B5FD'],rp:25},
 {id:'ani',n:'Animation',e:'🎨',mix:[.4,.1,.15,.35],col:['#7C3AED','#67E8F9'],rp:30},
 {id:'sup',n:'Superhero',e:'🦸',mix:[.2,.35,.05,.4],col:['#1E40AF','#F43F5E'],rp:35}];
// industry taste: fit of each genre (-2..2), order = GEN order
const TASTE={
 bw:[1,2,1,1,0,-1,0,1,1,1,0,-1,-1,1,1,0,1,2,2,0,-1,1], mr:[-1,0,1,1,0,0,2,2,0,0,0,-2,1,0,0,1,2,0,2,-1,-1,-2], dw:[-1,1,2,2,-1,0,1,0,-1,0,0,-2,1,2,-1,0,0,0,1,-1,0,-2],
 kw:[2,0,1,1,1,0,1,-1,0,0,0,1,-1,0,2,1,1,0,1,1,-1,1], tw:[2,1,1,0,0,-1,-1,0,-1,1,2,0,-1,1,1,-1,0,0,2,2,0,2], mw:[-1,1,1,1,2,0,2,0,0,-1,-1,-1,0,-1,2,2,1,-1,1,0,-1,-1],
 sw:[2,0,1,0,1,0,0,-1,0,0,1,0,0,0,2,1,0,0,1,1,-1,1], bn:[-1,1,1,0,2,1,1,1,0,-1,0,0,1,0,1,2,2,-1,1,0,0,-1], pw:[0,1,2,2,-1,-1,0,0,1,1,-1,-2,1,2,0,-1,0,1,1,-1,0,-1],
 hw:[2,0,0,1,1,1,-1,1,0,-1,0,2,1,0,1,1,0,1,1,2,2,2]};
const TOP=[
 {id:'col',n:'College days',g:{rom:2,com:2,spo:1,dan:1},b:['myth','pat'],rp:0},
 {id:'vil',n:'Village life',g:{fam:2,soc:2,com:1,kid:1,pol:1},b:['sci'],rp:0},
 {id:'gang',n:'Gangsters',g:{act:2,thr:2,crm:2},b:['rom','fam','myth'],rp:0},
 {id:'cop',n:'Tough cop',g:{act:2,thr:1,pat:1,crm:1,mys:1},b:['hor','rom'],rp:0},
 {id:'wed',n:'Big fat wedding',g:{fam:2,rom:2,com:2,dan:1},b:['thr','hor','sci','spo'],rp:0},
 {id:'city',n:'Big city dreams',g:{rom:1,soc:1,bio:1,com:1},b:['myth'],rp:0},
 {id:'twin',n:'Twins lost at a fair',g:{act:1,fam:2,com:1},b:['sci','bio'],rp:0},
 {id:'cri',n:'Cricket',g:{spo:2,pat:1,bio:1},b:['hor','myth'],rp:8},
 {id:'ghost',n:'Haunted haveli',g:{hor:2,com:2},b:['spo','bio','pat'],rp:8},
 {id:'farm',n:'Farmers',g:{soc:2,fam:1,bio:1},b:['sci','hor'],rp:8},
 {id:'king',n:'Royal kingdom',g:{act:2,myth:1,rom:1,his:2,fan:1},b:['soc','com'],rp:12},
 {id:'start',n:'Startup hustle',g:{com:2,bio:1,soc:1},b:['myth','hor'],rp:12},
 {id:'spy',n:'Spy mission',g:{act:2,thr:2,pat:1,mil:1,mys:1},b:['fam','com'],rp:15},
 {id:'war',n:'Border war',g:{pat:2,act:1,bio:1,mil:2},b:['com','rom','hor'],rp:15},
 {id:'free',n:'Freedom struggle',g:{pat:2,bio:2,his:1,mil:1},b:['com','hor','sci'],rp:15},
 {id:'god',n:'Gods and demons',g:{myth:2,act:1,fan:1,ani:1},b:['rom','soc','com'],rp:15},
 {id:'space',n:'Space mission',g:{sci:2,pat:1},b:['fam','rom','hor'],rp:25},
 {id:'robot',n:'Robots and AI',g:{sci:2,act:1,com:1,sup:1,ani:1},b:['myth','fam'],rp:25},
 {id:'school',n:'School days',g:{kid:2,com:1,soc:1},b:['crm','hor'],rp:6},
 {id:'love3',n:'Love triangle',g:{rom:2,fam:1,dan:1},b:['sci','mil','sup'],rp:6},
 {id:'town',n:'Small-town dreams',g:{soc:1,com:1,bio:1,spo:1,dan:1},b:['myth','sup'],rp:8},
 {id:'nri',n:'NRI family abroad',g:{fam:2,rom:2,com:1},b:['mil','hor'],rp:8},
 {id:'train',n:'Train journey',g:{rom:1,thr:1,com:1,mys:1},b:['his'],rp:8},
 {id:'revenge',n:'Revenge saga',g:{act:2,crm:1,thr:1,his:1},b:['kid','com','ani'],rp:10},
 {id:'dance',n:'Dance competition',g:{dan:2,rom:1,spo:1},b:['hor','mil'],rp:10},
 {id:'mansion',n:'Murder in a mansion',g:{mys:2,thr:1,hor:1},b:['dan','kid'],rp:10},
 {id:'court',n:'Courtroom battle',g:{soc:2,pol:1,thr:1,mys:1},b:['dan','ani','fan'],rp:12},
 {id:'heist',n:'The big heist',g:{crm:2,thr:2,act:1,com:1},b:['myth','kid','ani'],rp:12},
 {id:'don',n:'Underworld don',g:{crm:2,act:2},b:['kid','ani','dan'],rp:12},
 {id:'elect',n:'Election battle',g:{pol:2,com:1,soc:1},b:['kid','ani','myth'],rp:12},
 {id:'animal',n:'Talking animals',g:{ani:2,kid:2,com:1},b:['crm','thr','mil'],rp:15},
 {id:'army',n:"Soldier's sacrifice",g:{mil:2,pat:2,fam:1},b:['com','dan'],rp:15},
 {id:'zombie',n:'Zombie outbreak',g:{hor:2,act:1,com:1},b:['fam','dan','rom'],rp:15},
 {id:'empire',n:'Ancient empire',g:{his:2,rom:1,act:1},b:['sci','com'],rp:18},
 {id:'treasure',n:'Lost temple treasure',g:{fan:2,act:1,myth:1},b:['soc','pol'],rp:18},
 {id:'time',n:'Time travel',g:{sci:2,fan:1,com:1},b:['bio','his'],rp:20},
 {id:'powers',n:'Superpowers',g:{sup:2,sci:1,act:1},b:['bio','pol'],rp:25}];
const SL=['Story','Action','Songs','VFX'];
const TIER=[
 {n:'Shoestring',c:.4,s:1.3,wk:8,o:0},{n:'Mid-budget',c:2.5,s:4.2,wk:11,o:0},{n:'Big-budget',c:12,s:11,wk:14,o:1},
 {n:'Mega',c:45,s:26,wk:18,o:2},{n:'Pan-India epic',c:140,s:55,wk:24,o:3}];
const MKT=[{n:'Word of mouth',c:0,h:.7},{n:'Normal',c:.15,h:1},{n:'Blitz',c:.35,h:1.3}];
const OFFICE=[{n:'Chawl office',up:.002},{n:'Andheri office',up:.02,c:3,fame:15},{n:'Film City studio',up:.12,c:30,fame:35},{n:'Mega studio',up:.5,c:220,fame:60}];
const VERD=['Disaster','Flop','Average','Hit','Superhit','Blockbuster','All-time blockbuster'];
const VROI=[.5,.9,1.3,1.9,2.7,4.5];
const FEST=[[2,'Sankranti'],[24,'Eid'],[33,'Independence Day'],[44,'Diwali'],[51,'Christmas']];
const DEPT=[
 {id:'script',n:'Script room',d:'Better writers. Every film gets stronger stories.',rp:20},
 {id:'stunt',n:'Stunt team',d:'Action, sports and patriotic films look far bigger.',rp:15},
 {id:'music',n:'Music label',d:'Your own label: double music rights income and better songs.',rp:25},
 {id:'mkt',n:'Marketing team',d:'Every film opens 15% bigger.',rp:30},
 {id:'vfx',n:'VFX studio',d:'Needed for great horror, mythology and sci-fi films.',rp:40,c:5},
 {id:'dub',n:'Dubbing studio',d:'Release films pan-India in every language you have unlocked.',rp:50,c:8,yr:2008}];
const RIV=[['Rangeela Pictures',2.2],['Sitara Films',1.8],['Toofan Studios',1.5],['Chandni Productions',1.1],['Mehfil Movies',.8],['Navrang Talkies',.5]];
const NM={
 m:['Arjun','Vikram','Raju','Karan','Suraj','Dev','Rohan','Aditya','Kabir','Ishaan','Vijay','Surya','Ravi','Manoj','Akash','Nikhil','Harsh','Pranav','Siddharth','Anand','Mohan','Kiran','Prakash','Sameer','Imran','Farhan','Joseph','Mathew','Gurpreet','Jaswant','Sourav','Abhijit','Hitesh','Jignesh','Shreyas','Venkat','Karthik','Murali','Balaji','Tejas','Yash','Om','Rudra','Neel','Aarav'],
 f:['Priya','Anjali','Kavya','Meera','Pooja','Neha','Riya','Sneha','Divya','Lakshmi','Shalini','Nandini','Tara','Zoya','Sana','Ayesha','Simran','Harleen','Anusha','Keerthi','Malavika','Nithya','Rupa','Moumita','Ishita','Hetal','Mitali','Gauri','Ritu','Aditi','Ira','Mahi','Diya','Charu'],
 bw:['Malhotra','Mehra','Khanna','Verma','Saxena','Arora','Bhatia','Rathore','Sinha','Rajput','Oberoi','Grover'],
 mr:['Patil','Deshmukh','Kulkarni','Jadhav','Gokhale','Sawant'],dw:['Patel','Shah','Desai','Joshi','Mehta','Trivedi'],
 kw:['Rajan','Murugan','Selvam','Pandian','Sundaram','Ilango'],tw:['Reddy','Naidu','Rao','Varma','Chowdary','Prasad'],
 mw:['Nair','Menon','Pillai','Kurian','Thomas','Panicker'],sw:['Gowda','Shetty','Hegde','Kamath','Urs'],
 bn:['Banerjee','Ghosh','Sen','Mukherjee','Basu','Dutta'],pw:['Gill','Sandhu','Grewal','Dhillon','Brar','Sidhu'],
 hm:['Jack','Ryan','Ethan','Chris','Logan','Owen','Miles'],hf:['Emma','Olivia','Grace','Lily','Nora','Ava'],hw:['Carter','Hayes','Brooks','Monroe','Sullivan','Reed','Fletcher']};
const TW={act:['Toofan','Baazigar Raja','Fauladi','Agneekhel','Sher-e-Shehar','Dhamaka','Khoon Ka Karz','Tandav'],rom:['Ishq Express','Dil Ki Baarish','Pehli Nazar','Mohabbat Mail','Saath Phere','Chaandni Raat'],
 fam:['Ghar Ki Roshni','Hum Saath','Apna Aangan','Maa Ka Aanchal','Rishton Ki Dor'],com:['Golmaal Gully','Hera Pheri Hotel','Jugaad Junction','Dhinchak Dulha','Ulta Pulta'],
 thr:['Andhera','Saaya','Kaun?','Chakravyuh','Raat Ke Saaye'],hor:['Bhoot Bangla','Chudail Chowk','Haveli No. 13','Purani Haveli'],soc:['Awaaz','Badlaav','Haq','Sach'],
 bio:['Ek Sapna','Jazbaa','Safar','Junoon'],spo:['Chak Lo','Jeet','Lagaan Ka Badla','Maidaan-e-Jung'],pat:['Vande Veer','Sarhad','Tiranga Toofan','Jai Hind'],
 myth:['Trinetra','Mahayoddha','Sudarshan','Agnipath Gatha'],sci:['Antriksh','Robo Raja','Mission Mangalyatra','Kal 3000'],kid:['Chhota Bheem Nahin','Golu Ki Duniya','Pappu Pass','Bachpan Express'],dan:['Thirak','Nachle Dil','Taal Se Taal','Ghungroo'],crm:['Kaala Dhanda','Shehar Ka Raja','Gunaah','Wanted Zinda'],
 mys:['Raaz Ki Raat','Kaun Tha Woh','Gumshuda','Paheli No. 7'],pol:['Kursi','Sattaa','Neta Ji','Chunav'],mil:['Sarhad Ke Sipahi','Jai Jawan','Regiment 21','Barood'],his:['Samrat','Rajmata','Talwar Aur Taj','Simhasan'],
 fan:['Jadui Nagari','Khazana','Ajooba Lok','Pari Desh'],ani:['Chintu Cheetah','Hathi Mere Saathi Returns','Bandar Raja','Tota Toofan'],sup:['Shaktimaan Nahin','Bijli Man','Vajra','Agni Rakshak']};

/* ================= HELPERS ================= */
let S,UI={tab:'studio',sheet:null,timer:null},R=Math.random;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pick=a=>a[Math.floor(R()*a.length)];
const rnd=(a,b)=>a+R()*(b-a);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const era=()=>Math.pow(1.085,S.yr-1995);
const cr=v=>{const a=Math.abs(v),sg=v<0?'−':'';if(a>=1e5)return sg+'₹'+(a/1e5).toFixed(2)+' lakh cr';if(a>=1000)return sg+'₹'+Math.round(a).toLocaleString('en-IN')+' cr';if(a>=100)return sg+'₹'+Math.round(a)+' cr';if(a>=1)return sg+'₹'+a.toFixed(1)+' cr';return sg+'₹'+Math.round(a*100)+' lakh'};
const fansTxt=v=>v>=1e7?(v/1e7).toFixed(1)+' cr':v>=1e5?(v/1e5).toFixed(1)+' lakh':Math.round(v/1000)+'k';
const gI=id=>IND.find(x=>x.id===id),gG=id=>GEN.find(x=>x.id===id),gT=id=>TOP.find(x=>x.id===id);
const gTal=id=>S.tal.find(x=>x.id===id);
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function news(t){S.news.unshift({t,yr:S.yr,wk:S.wk});S.news=S.news.slice(0,30)}
const fameTitle=f=>f>=95?'Legendary studio':f>=80?'Industry giant':f>=60?'Top studio':f>=40?'Big banner':f>=25?'Known banner':f>=10?'Small-time producer':'Unknown banner';

/* ================= TALENT ================= */
let TID=1;
function mkTal(role,ind,sp,yrBorn){const hw=ind==='hw',m=role==='hero'||(role!=='heroine'&&R()<.75);
 const fn=hw?pick(m?NM.hm:NM.hf):pick(m?NM.m:NM.f),ln=pick(NM[ind]);
 return {id:'t'+(TID++),n:fn+' '+ln,role,ind,sp:+sp.toFixed(1),sk:+clamp(rnd(3,9.5),1,10).toFixed(1),born:yrBorn||S.yr-rnd(22,40)|0,g:m?'m':'f',films:0,hits:0,own:0,col:pick(['#F6A623','#E8336F','#1BB3A0','#F2C94C','#A78BFA','#FB7185','#34D399'])}}
function seedTalent(ind){const big=ind==='hw'?1:gI(ind).M;
 for(let i=0;i<6;i++)S.tal.push(mkTal('hero',ind,clamp(rnd(1.5,6)+big*3*R(),1,9.8)));
 for(let i=0;i<6;i++)S.tal.push(mkTal('heroine',ind,clamp(rnd(1.5,6)+big*3*R(),1,9.5)));
 for(let i=0;i<5;i++)S.tal.push(mkTal('dir',ind,clamp(rnd(1,6)+big*2*R(),1,9)));
 for(let i=0;i<3;i++)S.tal.push(mkTal('music',ind,clamp(rnd(1,6)+big*2*R(),1,9)));
 seedCrew(ind);ROLES.forEach(r=>{for(let i=0;i<2;i++)S.tal.push(mkTal(r,ind,rnd(1,3)))})}
function seedCrew(ind){const big=ind==='hw'?1:gI(ind).M;for(let i=0;i<3;i++){S.tal.push(mkTal('writer',ind,clamp(rnd(1,6)+big*2*R(),1,9)));S.tal.push(mkTal('cine',ind,clamp(rnd(1,6)+big*2*R(),1,9)))}}
const roleFee={hero:1,heroine:.6,dir:.5,music:.3,writer:.3,cine:.35};
function fee(t,tier){return .012*era()*Math.pow(1.75,t.sp)*roleFee[t.role]*(t.own&&t.films<3?.6:1)*(1+(tier||0)*.5)*(loy(t)>=70?.85:1)*(t.raise||1)*(1+S.fame/250)}
function spEff(t,ind){return t.ind===ind||t.sp>=8.5&&ind!=='hw'&&t.ind!=='hw'&&S.yr>=2015?t.sp:t.sp*.45}
function needFame(t){if(t.con>=S.yr)return 0;return Math.ceil(Math.max(0,(t.sp-(t.role==='hero'||t.role==='heroine'?3.5:4.5))*11-(loy(t)>=70?15:0)))}
function canHire(t){return S.fame>=needFame(t)}

/* ================= STATE ================= */
function fresh(){S={v:1,name:'Raja Films',yr:1995,wk:1,cash:.6,fame:3,fans:0,rp:0,office:0,
 un:{ind:['bw','mr','dw'],gen:['act','rom','fam','com'],top:['col','vil','gang','cop','wed','city','twin'],dept:[]},
 known:{},prods:[],runs:[],films:[],tal:[],news:[],rivals:RIV.map(r=>({n:r[0],str:r[1],yrBO:0,tot:0})),
 trend:null,goals:null,yr0:{bo:0,films:0,hits:0,bestQ:0,best:null,newGen:0,newInd:0},streak:0,bestStreak:0,totBO:0,awards:[],spd:1,seen:{},hint:1,lvl:1,autoPromo:0,mixSeed:String(Math.random())};
 ['bw','mr','dw'].forEach(seedTalent);newTrend();newGoals();
 news('You open Raja Films in a tiny Mumbai chawl office with ₹60 lakh. Make your first film!');return S}
function compact(){S.films.forEach(f=>{if(S.yr-f.yr>25&&f.weeks&&f.weeks.length>3){f.weeks=[f.open,f.gross-f.open];f.wi=2}});S.tal=S.tal.filter(t=>t.busy||t.own||t.films>0||S.yr-t.born<45);S.news=S.news.slice(0,15)}
function save(){if(!S)return;let js=JSON.stringify(S);if(js.length>3e6){compact();js=JSON.stringify(S)}try{localStorage.setItem('bor1',js);if(S.wk===1||!S.bk){S.bk=1;localStorage.setItem('bor1_prev',js)}}catch(e){try{compact();localStorage.removeItem('bor1_prev');localStorage.setItem('bor1',JSON.stringify(S))}catch(e2){if(!UI.saveWarn){UI.saveWarn=1;toast('Could not save your game. Your phone storage may be full.')}}}}
function load(){let d=null;try{d=JSON.parse(localStorage.getItem('bor1'))}catch(e){d=null}if(!d||d.v!==1){try{d=JSON.parse(localStorage.getItem('bor1_prev'))}catch(e){d=null}if(d&&d.v===1)setTimeout(()=>toast('Your last save was damaged. Restored the backup from the start of the year.'),800)}try{if(d&&d.v===1){S=d;TID=1+Math.max(0,...S.tal.map(t=>+t.id.slice(1)));S.un.ind.forEach(i=>{if(!S.tal.some(t=>t.ind===i&&t.role==='writer')){seedCrew(i);['writer','cine'].forEach(r=>{for(let k=0;k<2;k++)S.tal.push(mkTal(r,i,rnd(1,3)))})}});if(!S.lvl)S.lvl=studioLvl();S.prods.forEach(p=>{if(!p.pr)p.pr={fl:1,te:1,tr:1}});return true}}catch(e){}return false}
function newTrend(){const g=S.un.gen.length>4?S.un.gen:GEN.map(x=>x.id);let h=pick(GEN).id,c=pick(GEN).id;while(c===h)c=pick(GEN).id;S.trend={hot:h,cold:c,combo:null};if(R()<.4){const k=pick(Object.keys(PAIRS).filter(k=>PAIRS[k]>=1)).split('|');S.trend.combo=k;news('Hot combo of '+S.yr+': '+genName(k[0],k[1]).toLowerCase()+' films are all the rage.')}news('Trade buzz for '+S.yr+': audiences are hungry for '+gG(h).n.toLowerCase()+' and tired of '+gG(c).n.toLowerCase()+'.')}
function newGoals(){const ex=Math.max(1,S.films.slice(-4).reduce((a,f)=>a+f.gross,0)/Math.max(1,Math.min(4,S.films.length))*1.6)*(S.films.length?1:0)||1.5*era();
 const pool=[{k:'rel',v:S.office>=2?3:2,t:v=>`Release ${v} films this year`},{k:'hit',v:3,t:()=>'Score a Hit or better'},{k:'bo',v:+ex.toFixed(1),t:v=>`Earn ${cr(v)} at the box office`},{k:'crit',v:8,t:()=>'Get a critics score of 8 or more'},{k:'ng',v:1,t:()=>'Make a film in a genre you have never tried'}];
 if(S.un.ind.some(i=>!S.films.some(f=>f.ind===i)))pool.push({k:'ni',v:1,t:()=>'Release a film in a new film industry'});
 const out=[];while(out.length<3){const g=pool.splice(Math.floor(R()*pool.length),1)[0];out.push({k:g.k,v:g.v,txt:g.t(g.v)})}S.goals=out}

/* ================= FILM MAKING ================= */
function fitIG(ind,gen){return TASTE[ind][GEN.findIndex(g=>g.id===gen)]}
function fitTG(top,gen){const t=gT(top);return t.g[gen]||(t.b.includes(gen)?-2:0)}
function mixScore(gen,a,g2){const m1=gG(gen).mix,m=g2?m1.map((v,i)=>v*.7+gG(g2).mix[i]*.3):m1,tot=a.reduce((x,y)=>x+y,0)||1;let d=0,worst=0,wi=0;a.forEach((v,i)=>{const diff=v/tot-m[i];d+=Math.abs(diff);if(Math.abs(diff)>Math.abs(worst)){worst=diff;wi=i}});return {s:clamp(1-d/1.1,0,1),wi,worst}}
function fatigue(gen,top){const last=S.films.slice(-3);let p=0;if(last.some(f=>f.gen===gen&&f.top===top))p-=1.5;if(S.films.slice(-2).filter(f=>f.gen===gen).length>=2)p-=.6;return p}
function prodCost(p){const t=TIER[p.tier],base=t.c*era()*(p.ind==='hw'?2.5:1)*costMul(),fees=CROLES.reduce((a,k)=>a+(p.cast[k]?rFee(gTal(p.cast[k]),p.tier):0),0);return {base,fees,mkt:base*MKT[p.mkt].c*(p.pan?1.5:1),terr:(p.terr||[]).reduce((a,id)=>a+terrCost(gTr(id),p),0),ing:ingCost(p)}}
function totalCost(p){const c=prodCost(p);return c.base+c.fees+c.mkt+c.terr+(c.ing||0)}
function startFilm(p){const cost=totalCost(p);p.dist=S.cash<cost*.5?1:0;if(p.dist){p.paid=cost}else{S.cash-=cost*.5;led('prod',-cost*.5);p.paid=cost*.5}p.cost=cost;p.wks=TIER[p.tier].wk;p.done=0;p.mods={q:0,h:1};p.ev=0;p.pr={};p.qr=rnd(-.9,.9);p.id='p'+Date.now()+((R()*1e3)|0);p.yr=S.yr;S.prods.push(p);
 CROLES.forEach(k=>{const t=gTal(p.cast[k]);if(t)t.busy=p.id});
 news('Shooting begins on '+p.title+' ('+gI(p.ind).n+').')}
function quality(p){const hero=gTal(p.cast.hero),her=gTal(p.cast.heroine),dir=gTal(p.cast.dir),mu=gTal(p.cast.music),wr=gTal(p.cast.writer)||{sk:5},ci=gTal(p.cast.cine)||{sk:5},g=gG(p.gen),ms=mixScore(p.gen,p.alloc,p.gen2),d=S.un.dept;
 let q=-.9+fitIG(p.ind,p.gen)*.7+fitTG(p.top,p.gen)*.65+ms.s*2.6+dir.sk*.18+wr.sk*.14+ci.sk*(g.mix[1]+g.mix[3])*.3+(hero.sk+her.sk)/2*.1+g.mix[2]*mu.sk*.35;
 if(d.includes('script'))q+=.6;if(d.includes('stunt')&&['act','spo','pat'].includes(p.gen))q+=.5;if(d.includes('music'))q+=g.mix[2]*.6;
 if(g.mix[3]>=.35)q+=d.includes('vfx')?.6:-1;
 if(S.trend.hot===p.gen)q+=.7;if(S.trend.cold===p.gen)q-=.7;
 q+=extraQ(p)+expQ(p)+multiQ(p)+(jodi(p)?.3:0)-(feudIn(p)?.4:0)+fatigue(p.gen,p.top)+p.mods.q+seqQ(p)+(p.qr!=null?p.qr:(p.qr=rnd(-.9,.9)));return clamp(q,.5,10)}
function release(p){const Q=quality(p),hero=gTal(p.cast.hero),her=gTal(p.cast.heroine),dir=gTal(p.cast.dir),ind=gI(p.ind),t=TIER[p.tier];
 const star=(spEff(hero,p.ind)*.6+spEff(her,p.ind)*.4)/10+multiStar(p);
 let H=(.45+star*1.25+dir.sp*.04)*MKT[p.mkt].h*p.mods.h*seqHype(p)*(S.un.dept.includes('mkt')?1.15:1)*(S.trend.hot===p.gen?1.15:S.trend.cold===p.gen?.85:1)*(.85+S.fame/400)*lvlBoost()*(jodi(p)?1.12:1)*(feudIn(p)?1.15:1)*extraH(p)*expH(p)*multiH(p);
 const ex=p.excl||null,noCin=p.dto||ex==='app'||ex==='tv',f=noCin?null:FEST.find(x=>x[0]===S.wk);let fest=f?1.45:1,clash=null,clashWon=null;
 if(!noCin){const cf=clashFx(p,H);fest*=cf.m;if(cf.who){clash=cf.who;clashWon=cf.won;S.fame=Math.max(0,S.fame+(cf.won?2:-1))}}
 let M=ind.M+multiM(p);if(p.pan){S.un.ind.filter(i=>i!==p.ind&&i!=='hw').forEach(i=>M+=gI(i).M*.32*(1+fitIG(i,p.gen)*.25))}
 const tl=(p.terr||[]).map(id=>{const tr=gTr(id),fit=terrFit(tr,p.gen),ban=!!(tr.ban&&R()<tr.ban);S.known['tt:'+id+':'+p.gen]=fit;return {id,fit,ban,m:ban?0:terrMult(tr,p)}});
 const Mh=M;M+=tl.reduce((a,x)=>a+x.m,0);
 let open=noCin?0:.8*era()*M*t.s*hcap(H)*fest*rnd(.85,1.15)*boMul()*circBoost(p)*(fx().pir?.85:1);fx().pir=0;
 const satM=p.ind==='hw'?mktSatW():mktSat();open*=satM;
 if(!noCin&&S.rvRel&&S.rvRel.until>=aw()){open*=.85;if(!clash)clash=S.rvRel.n}
 let capW=1e12;if(ex==='cin'){open*=exclFrac();capW=fullCapW()*.55}
 const dec=clamp(.2+Q*.058+(ex==='cin'?.07:0),.2,.87);const weeks=[];let w=open;for(let i=0;i<14&&w>open*.03;i++){weeks.push(Math.min(w,capW));w*=dec*rnd(.92,1.06);if(Q>=8.7&&i<4)w*=Q>=9.3?1.13:1.06}
 const gross=weeks.reduce((a,b)=>a+b,0),cost=p.cost,base=t.c*era()*(p.ind==='hw'?2.5:1);
 const music=(fx().mus||1)*base*.12*gG(p.gen).mix[2]*2*(S.un.dept.includes('music')?2:1)*(S.yr<2010?1.4:.8);
 const sat=S.yr>=2003?base*(.1+star*.3)*(Q/7):0,ott=S.yr>=2016&&!noCin?base*(.15+Q*.035+star*.25):0,dtoPay=p.dto?cost*(.6+Q*.05+star*.2)*rnd(.9,1.1):0;
 const exVal=ex==='app'||ex==='tv'?cost*(.75+Q*.06+star*.25):0;
 const rights=music+sat+ott+dtoPay+exVal,share=gross*(ex==='cin'?1.3:p.dist?.3:.45),roi=(share+rights)/cost;let v=0;while(v<6&&roi>=VROI[v])v++;
 const crit=clamp(Q+rnd(-.6,.6),.5,10);
 const ms=mixScore(p.gen,p.alloc,p.gen2);
 const film={id:p.id,title:p.title,ind:p.ind,gen:p.gen,gen2:p.gen2||null,tone:p.tone||'bal',cert:p.cert||'UA',ing:p.ing||[],mfb:mixFb(p).concat(multiFb(p)).concat(satM<.85?['Audiences are seeing too many '+S.name+' films. Your share of the market is too big, so each new film opens smaller.']:[]),sat:satM,top:p.top,yr:S.yr,wk:S.wk,cost,Q:+Q.toFixed(2),crit:+crit.toFixed(1),open,gross,rights,rev:share+rights,roi,v,weeks,wi:0,cast:{...p.cast},castN:{hero:hero.n,heroine:her.n,hero2:(gTal(p.cast.hero2)||{}).n||'',heroine2:(gTal(p.cast.heroine2)||{}).n||'',dir:dir.n,music:gTal(p.cast.music).n,writer:(gTal(p.cast.writer)||{}).n||'',cine:(gTal(p.cast.cine)||{}).n||''},clash,clashWon,fest:f?f[1]:null,seq:p.seq||0,fr:p.fr||null,part:p.part||1,
  fb:{ig:fitIG(p.ind,p.gen),tg:fitTG(p.top,p.gen),mix:ms,trend:S.trend.hot===p.gen?1:S.trend.cold===p.gen?-1:0,fat:fatigue(p.gen,p.top)},final:0,pan:p.pan,tier:p.tier,terr:tl.length?[{id:'home',m:Mh}].concat(tl):null,Mt:M};
 S.cash-=p.cost-p.paid;led('prod',-(p.cost-p.paid));S.cash+=rights-ott-exVal-(p.tvOwn?sat:0);led('rights',rights-ott-exVal-(p.tvOwn?sat:0));film.excl=ex;film.tvOwn=p.tvOwn?1:0;if(ex==='app')film.exSubs=appBoost(Q,star);if(ex==='tv')film.exTrp=tvBoost(Q,star);if(p.tvOwn&&(!ex||ex==='cin'))tvBoost(Q,star,.5);if(ex==='cin')cine().exB=aw()+10;film.dist=p.dist||0;film.ottPend=ott;if(sat>0&&!p.tvOwn&&ex!=='app'&&ex!=='tv'){film.satOff=sat;film.sat0=sat;film.satBy=pick(TVCH);S.cash-=sat;led('rights',-sat)}if(p.dto){film.dto=1;film.dtoBy=pick(PLAT);film.dtoPay=dtoPay}
 S.prods=S.prods.filter(x=>x!==p);CROLES.forEach(k=>{const t2=gTal(p.cast[k]);if(t2){t2.busy=0;t2.films++}});
 S.films.push(film);recordMix(p);S.runs.push({id:film.id,i:0});v3Release(p,film);v10Release(p,film);
 // discovery
 const k1='ig:'+p.ind+':'+p.gen,k2='tg:'+p.top+':'+p.gen;film.disc=(!S.known[k1]?1:0)+(!S.known[k2]?1:0);S.known[k1]=fitIG(p.ind,p.gen);S.known[k2]=fitTG(p.top,p.gen);
 if(!S.films.slice(0,-1).some(x=>x.gen===p.gen))S.yr0.newGen=1;if(!S.films.slice(0,-1).some(x=>x.ind===p.ind))S.yr0.newInd=1;
 S.yr0.films++;if(film.crit>S.yr0.bestQ){S.yr0.bestQ=film.crit;S.yr0.best=film.id}
 if(tl.some(x=>x.ban))news('China\'s censors blocked '+p.title+'. No release there.');
 if(ex==='app')news(p.title+' premieres only on Raja Play. Subscribers are pouring in.');else if(ex==='tv')news(p.title+' gets a world TV premiere on Raja TV. Ratings shoot up.');else if(film.dto)news(p.title+' premieres on '+film.dtoBy+'. The platform paid '+cr(dtoPay)+'.');else news(p.title+' opens'+(film.fest?' on '+film.fest:'')+' with '+cr(open)+' in week one.'+(clash?(clashWon?' It wins the box-office clash with '+clash+'!':' It loses the box-office clash with '+clash+'.'):''));
 return film}
function buzz(f){if(f.dto)return f.v;const exp=f.open*(1/(1-clamp(.2+f.crit*.058,.2,.8)));const r=(exp*(f.excl==='cin'?1.3:f.dist?.3:.45)+f.rights)/f.cost;let v=0;while(v<6&&r>=VROI[v])v++;return v}
function finishRun(f){f.final=1;f.tax=f.excl==='app'||f.excl==='tv'?0:Math.max(0,(f.mg?f.mg+f.rights:f.rev)-(f.satKept||0)-(f.satHold?f.sat0||0:0)-f.cost)*TAX;if(f.satHold)tvrLate(f);S.cash-=f.tax;led('tax',-f.tax);const hero=gTal(f.cast.hero),her=gTal(f.cast.heroine),dir=gTal(f.cast.dir);
 const dF=[-4,-2,0,1.5,3,4.5,6.5][f.v]*(1+TIER[f.tier].o*.25);S.fame=clamp(S.fame+dF*(f.dto?.5:1)*(dF>0?1-S.fame/115:1),0,100);if(f.v>=5)S.parkB=Math.min(1.5,(S.parkB||0)+.4);
 const fans=f.gross*1e7/(25*era())*.05;S.fans+=fans;f.fans=fans;
 const rpG=Math.round(2+f.Q*.8+f.disc*2);S.rp+=rpG;f.rpG=rpG;
 [hero,her,dir].forEach(t=>{if(!t)return;const g=[-.6,-.3,0,.3,.6,.9,1.3][f.v];t.sp=+clamp(t.sp+g*(t.own?1.6:1),.5,10).toFixed(1);if(f.v>=3)t.hits++});
 if(f.v>=3){S.streak++;S.yr0.hits++}else S.streak=0;S.bestStreak=Math.max(S.bestStreak,S.streak);
 news('Final verdict: '+f.title+' is a '+VERD[f.v].toLowerCase()+'. Lifetime '+cr(f.gross)+'.');
 UI.queue.push({k:'final',id:f.id});if(f.ottPend){if(S.autoPromo)ottAccept({id:f.id});else UI.queue.push({k:'ott',id:f.id})}v3Finish(f);v10Finish(f)}

/* ================= EVENTS ================= */
const EVTS=[
 {t:'Hero wants more money',d:p=>gTal(p.cast.hero).n+' says the film is bigger than planned and wants 30% more fee.',o:[['Pay up',p=>{const c=fee(gTal(p.cast.hero))*.3;S.cash-=c;return 'You paid '+cr(c)+' more. Shooting goes on happily.'}],['Refuse',p=>{p.mods.q-=.4;p.mods.h*=.95;return 'The hero sulks on set. Some scenes look tired.'}]]},
 {t:'Monsoon floods the set',d:()=>'Heavy rain has wrecked your outdoor set. The schedule is in trouble.',o:[['Build indoor sets',p=>{const c=TIER[p.tier].c*era()*.08;S.cash-=c;return 'Indoor sets cost '+cr(c)+', but you stay on schedule.'}],['Wait it out',p=>{p.wks+=3;return 'Shooting resumes after 3 weeks.'}]]},
 {t:'A song leaked online',d:()=>'One of your songs has leaked and people love it.',o:[['Release it officially',p=>{p.mods.h*=1.12;return 'The song is trending everywhere. Hype is up.'}],['Send legal notices',p=>{S.cash-=.02*era();return 'The leak is gone, and so is the buzz.'}]]},
 {t:'Director wants a reshoot',d:p=>gTal(p.cast.dir).n+' is unhappy with the climax and wants to reshoot it.',o:[['Allow the reshoot',p=>{const c=TIER[p.tier].c*era()*.1;S.cash-=c;p.mods.q+=.7;p.wks+=2;return 'The new climax is much better. Cost '+cr(c)+'.'}],['Say no',p=>{p.mods.q-=.2;return 'The old climax stays. The director is not happy.'}]]},
 {t:'Censor board trouble',d:()=>'The censor board wants 7 cuts in your film.',o:[['Make the cuts',p=>{p.mods.q-=.3;return 'Cuts done. The film loses a little punch.'}],['Fight in court',p=>{S.cash-=.03*era();p.wks+=2;p.mods.h*=1.15;return 'You win in court and the controversy gives you free publicity.'}]]},
 {t:'Superstar item song',d:()=>'A top star offers a special dance number for your film.',o:[['Add the song',p=>{const c=TIER[p.tier].c*era()*.06+.05*era();S.cash-=c;p.mods.h*=1.18;return 'The item song costs '+cr(c)+' and becomes the talk of the town.'}],['Skip it',()=> 'You keep the film focused.']]},
 {t:'Romance rumours',d:p=>'Gossip magazines say '+gTal(p.cast.hero).n+' and '+gTal(p.cast.heroine).n+' are dating.',o:[['Play it up',p=>{p.mods.h*=1.1;if(R()<.3){p.mods.q-=.3;return 'Hype is up, but the stars now fight on set.'}return 'Hype is up and the stars enjoy the attention.'}],['Deny everything',()=> 'The rumours fade quietly.']]},
 {t:'Stunt goes wrong',d:()=>'A risky stunt went wrong. Nobody is badly hurt, but the scene is lost.',o:[['Hire a foreign stunt team',p=>{const c=TIER[p.tier].c*era()*.07;S.cash-=c;p.mods.q+=.3;return 'The new team pulls off a stunning sequence. Cost '+cr(c)+'.'}],['Cut the scene',p=>{p.mods.q-=.2;return 'The scene is cut. Nobody will notice. Probably.'}]]}];
