/* ===== v4.1 The city is home =====
   With 3D on, the city fills the screen behind the game. The City tab shows it almost full-screen,
   with city details further down. Other tabs open as a panel over the city, with the city still visible above.
   Map mode (or no 3D) keeps the classic layout. */
function homeOn(){return UI.tab==='city'&&typeof c3want==='function'&&c3want()}
function homeBg(){let b=document.getElementById('c3bg');if(!b){b=document.createElement('div');b.id='c3bg';b.setAttribute('aria-hidden','false');document.body.insertBefore(b,document.body.firstChild)}return b}
const _c3cardH=c3card;c3card=function(){return homeOn()?'':_c3cardH()};
const _vCityHm=vCity;vCity=function(){const h=_vCityHm();if(!homeOn())return h;
 return `<div class="c3spacer" id="c3sp"><div class="c3ctl"><button class="c3rb" data-a="c3reset" aria-label="Reset the view">⟲</button><button class="c3rb" data-a="c3mode" data-v="0" aria-label="Switch to the flat map">🗺️</button></div><div class="c3chip" id="c3chip" hidden></div></div><div class="c3peek" aria-hidden="true"><i></i>City details</div>`+h};
function homeLayout(){const on=homeOn();document.body.classList.toggle('c3home',on);const mn=document.getElementById('mn');if(mn){mn.classList.toggle('onmap',on&&UI.tab==='city');mn.classList.toggle('panel',on&&UI.tab!=='city')}}
function homeMount(){if(!homeOn())return;const bg=homeBg();c3boot().then(()=>{if(C3.cv.parentNode!==bg){bg.innerHTML='';bg.appendChild(C3.cv)}c3build();c3light();if(C3.r.shadowMap)C3.r.shadowMap.needsUpdate=true;c3draw();lifeStart()}).catch(e=>{reportErr(e);C3.ok=false;C3.on=false;render()})}
const _renderHm=render;render=function(){_renderHm();homeLayout();if(homeOn())setTimeout(homeMount,0);else{const b=document.getElementById('c3bg');if(b)b.remove()}};
/* draw the city centred in the part of the screen you can actually see */
function homeBand(){const hd=document.getElementById('hd'),nv=document.getElementById('nv'),H=innerHeight;let top=hd?hd.getBoundingClientRect().bottom:0,bot=H-(nv?nv.offsetHeight:0);
 if(UI.tab==='city'){const sp=document.getElementById('c3sp');if(sp)bot=Math.min(bot,sp.getBoundingClientRect().bottom+40)}else{const mn=document.getElementById('mn');if(mn)bot=Math.min(bot,mn.getBoundingClientRect().top+30)}
 return [Math.max(0,top),Math.max(top,bot)]}
const _c3drawHm=c3draw;c3draw=function(){if(!homeOn()||!C3.cam)return _c3drawHm();if(!C3.prSet){C3.prSet=1;C3.r.setPixelRatio(Math.min(1.75,window.devicePixelRatio||1))}const [t,b]=homeBand(),H=innerHeight,W=innerWidth;if(b-t<50){C3.skip=1;return}C3.skip=0;
 const off=(t+b)/2-H/2;C3.cam.setViewOffset(W,H,0,-off,W,H);return _c3drawHm()};
addEventListener('scroll',()=>{if(homeOn()&&C3.r)c3req()},{passive:true});
/* start on the city */
document.addEventListener('DOMContentLoaded',()=>{if(typeof c3want==='function'&&c3want()){UI.tab='city';render()}});
/* v4.1.1 sharp area names: real text laid over the city instead of pictures inside it */
C3.labs=[];
const _c3buildHm=c3build;c3build=function(){const s0=C3.sig;C3.labsNext=[];_c3buildHm();if(C3.sig!==s0||!C3.labs.length){if(C3.labsNext.length)C3.labs=C3.labsNext;homeLabMake()}};
const _c3labelHm=c3label;c3label=function(root,x,z,txt,open){(C3.labsNext=C3.labsNext||[]).push({x,y:open?3.4:1.4,z,txt,open});return _c3labelHm(root,x,z,txt,open)};
function homeLabLayer(){const bg=document.getElementById('c3bg');if(!bg)return null;let L=document.getElementById('c3lab');if(!L){L=document.createElement('div');L.id='c3lab';bg.appendChild(L)}return L}
function homeLabMake(){const L=homeLabLayer();if(!L)return;L.innerHTML=C3.labs.map(l=>`<span class="c3l${l.open?'':' lock'}">${l.open?'':'🔒 '}${esc(l.txt)}</span>`).join('');C3.labEls=[...L.children]}
function homeLabPos(){if(!homeOn()||!C3.cam||!C3.labs.length)return;const L=homeLabLayer();if(!L)return;if(!C3.labEls||C3.labEls.length!==C3.labs.length||!L.children.length)homeLabMake();
 const [top,bot]=homeBand(),W=innerWidth,H=innerHeight,show=C3.dist>14,V=new C3.T.Vector3(),bx=L.getBoundingClientRect().left;
 C3.labs.forEach((l,i)=>{const el=C3.labEls[i];if(!el)return;V.set(l.x,l.y,l.z).project(C3.cam);const sx=(V.x+1)/2*W-bx,sy=(1-V.y)/2*H,ok=show&&V.z<1&&sy>top+14&&sy<bot-10;
  el.style.display=ok?'':'none';if(ok)el.style.transform=`translate(${Math.round(sx)}px,${Math.round(sy)}px) translate(-50%,-50%)`})}
const _c3drawHm2=c3draw;c3draw=function(){const r=_c3drawHm2();if(homeOn()&&C3.root){C3.root.traverse(o=>{if(o.isSprite)o.visible=false});homeLabPos()}return r};
