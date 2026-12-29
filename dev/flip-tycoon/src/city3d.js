/* ===== v3.1 Living 3D City =====
   Self-contained: remove this file + c3assets.js + the three-src block from build.sh to undo.
   Players can also switch back to the flat map in the City tab (saved in localStorage 'flip3d'). */
const C3={on:null,ok:null,T:null,r:null,sc:null,cam:null,root:null,sig:'',geo:{},mat:{},pick:[],lots:{},cv:null,
 az:.78,pol:.92,dist:30,tgt:[11.5,0,11.5],chip:null,hemi:null,sun:null,win:[],last:0};
const C3NB={hill:[0,0],lake:[2,0],maple:[0,1],old:[1,1],rust:[0,2],ocean:[2,2]};
const C3PARK=[[1,0],[1,2]],C3LAKE=[2,1];
const C3SUB=['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u'].map(x=>'sub/building-type-'+x);
const C3COM=['a','b','c','d','e','f','g','h','i','k','l','m'].map(x=>'com/building-'+x);
const C3SKY=['a','b','c','d','e'].map(x=>'com/building-skyscraper-'+x);
const C3MIX={rust:{sub:.8,com:.2,sky:0,d:.4},maple:{sub:.92,com:.08,sky:0,d:.48},old:{sub:.25,com:.55,sky:.2,d:.58},lake:{sub:.85,com:.15,sky:0,d:.38},hill:{sub:1,com:0,sky:0,d:.28},ocean:{sub:.8,com:.2,sky:0,d:.32}};
const C3DEV={home:'sub/building-type-n',villa:'sub/building-type-m',apt:'com/building-l',mall:'com/building-n',hotel:'com/building-i',office:'com/building-skyscraper-c',tower:'com/building-skyscraper-d',community:'sub/building-type-f',stadium:'com/building-k',sky:'com/building-skyscraper-d'};
const C3H={sky:1.7,tower:1.25,office:1.1};
function c3want(){if(C3.on===null){let v=null;try{v=localStorage.getItem('flip3d')}catch(_){}C3.on=v!=='0'}return C3.on&&c3gl()}
function c3gl(){if(C3.ok===null){if(!document.getElementById('three-src')&&document.readyState==='loading')return false;try{const c=document.createElement('canvas');C3.ok=!!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))&&!!document.getElementById('three-src')}catch(_){C3.ok=false}}return C3.ok}
function c3set(v){C3.on=v;try{localStorage.setItem('flip3d',v?'1':'0')}catch(_){}render()}
/* ---------- district growth stage ---------- */
function c3dens(nb){const m=C3MIX[nb],g=(S.gent||{})[nb]||0,rv=typeof revLv==='function'?revLv(nb):0,mk=(S.mkt&&S.mkt[nb])||1,il=typeof inflLv==='function'?inflLv(nb):0;
 return clamp(m.d+Math.min(.25,S.wk/2400)+g*2+rv*.07+(mk-1)*.4+il*.03,.25,.97)}
function c3stage(d){return d<.45?['Quiet','Lots of empty land. Cheap, sleepy streets.']:d<.6?['Settled','Families moving in. Most lots are taken.']:d<.75?['Growing','New shops and cafés. Prices are climbing.']:d<.88?['Booming','Builders everywhere. Taller buildings are arriving.']:['Prime','Fully built. The best address in town.']}
/* ---------- assets ---------- */
function c3b64(s,T){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)}
function c3geo(k){if(C3.geo[k])return C3.geo[k];const T=C3.T,m=C3A.m[k];if(!m)return null;
 const q=c3b64(m.p,Int16Array),n=c3b64(m.n,Int8Array),u=c3b64(m.u,Uint16Array),ix=c3b64(m.i,m.i32?Uint32Array:Uint16Array),N=q.length/3;
 const P=new Float32Array(N*3),Nn=new Float32Array(N*3),U=new Float32Array(N*2);
 for(let i=0;i<N;i++){for(let a=0;a<3;a++){P[i*3+a]=m.mn[a]+(q[i*3+a]+32768)/65535*m.sz[a];Nn[i*3+a]=n[i*3+a]/127}U[i*2]=m.umn[0]+u[i*2]/65535*m.usz[0];U[i*2+1]=m.umn[1]+u[i*2+1]/65535*m.usz[1]}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(ix,1));
 if(m.c){const cc=c3b64(m.c,Uint8Array),CO=new Float32Array(N*3);for(let i=0;i<N*3;i++)CO[i]=cc[i]/255;g.setAttribute('color',new T.BufferAttribute(CO,3))}g.computeBoundingSphere();g.userData={w:m.sz[0],h:m.sz[1],d:m.sz[2],kit:m.k};return C3.geo[k]=g}
function c3winMap(img){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);const d=x.getImageData(0,0,c.width,c.height),p=d.data;
 for(let i=0;i<p.length;i+=4){const r=p[i],g=p[i+1],b=p[i+2],w=(b-r>=40&&g-r>=18&&b>g+10)?1:(b-r>=28&&r<100&&g-r<12&&b>100)?.8:0;p[i]=255*w;p[i+1]=196*w;p[i+2]=120*w;p[i+3]=255}x.putImageData(d,0,0);const t=new C3.T.CanvasTexture(c);t.colorSpace=C3.T.SRGBColorSpace;t.flipY=false;return t}
function c3mats(){const T=C3.T;C3.mat.lmk=new T.MeshLambertMaterial({vertexColors:true});return Promise.all(Object.entries(C3A.tex).map(([k,src])=>new Promise(res=>{const img=new Image();img.onload=()=>{const t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.magFilter=T.NearestFilter;t.needsUpdate=true;
 const m=new T.MeshLambertMaterial({map:t});if(k!=='road'){m.emissiveMap=c3winMap(img);m.emissive=new T.Color(0xffffff);m.emissiveIntensity=0;C3.win.push(m)}C3.mat[k]=m;res()};img.onerror=()=>res();img.src=src})))}
/* ---------- engine boot ---------- */
function c3boot(){if(C3.boot)return C3.boot;C3.boot=new Promise((res,rej)=>{try{if(!window.THREE){const s=document.createElement('script');s.textContent=document.getElementById('three-src').textContent;document.head.appendChild(s)}
 const T=C3.T=window.THREE;if(!T)throw new Error('3D engine missing');
 const cv=C3.cv=document.createElement('canvas');cv.className='c3cv';cv.setAttribute('role','img');cv.setAttribute('aria-label','3D view of the city with your properties');
 const r=C3.r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:true});r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.outputColorSpace=T.SRGBColorSpace;
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();C3.lost=1});cv.addEventListener('webglcontextrestored',()=>{C3.lost=0;C3.sig=null;try{c3build();c3req()}catch(_){}});
 const sc=C3.sc=new T.Scene();sc.fog=new T.Fog(0xa9cdea,38,80);
 C3.cam=new T.PerspectiveCamera(34,1,.1,300);
 C3.hemi=new T.HemisphereLight(0xffffff,0x6a7a50,1.3);sc.add(C3.hemi);
 const sun=C3.sun=new T.DirectionalLight(0xfff0d8,2.4);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:80});sun.shadow.bias=-.0006;sc.add(sun);sc.add(sun.target);
 const g=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshLambertMaterial({color:0x7fae5a}));g.rotation.x=-Math.PI/2;g.position.set(11.5,-.03,11.5);g.receiveShadow=true;g.userData.ground=1;sc.add(g);C3.ground=g;
 const sea=new T.Mesh(new T.PlaneGeometry(40,90),new T.MeshLambertMaterial({color:0x5aa7c8}));sea.rotation.x=-Math.PI/2;sea.position.set(44,-.02,11.5);sc.add(sea);
 c3ctl(cv);c3mats().then(()=>res()).catch(rej)}catch(e){rej(e)}});return C3.boot}
/* ---------- build the city from game state ---------- */
function c3items(){const it=[];const ns=unlockedNB().map(n=>n.id);
 S.owned.forEach(h=>{const sd=h.seed||7,pool=h.unveiled&&(h.sq||0)>=1700?C3COM:C3SUB,off=h.unveiled&&pool===C3SUB?5:0;it.push({t:'mine',id:h.id,nb:h.nb,seed:h.seed||h.id,st:h.state,rv:h.reveal&&!h.unveiled?1:0,m:pool[(sd+off)%pool.length]})});
 S.dev.forEach(d=>it.push({t:'dev',id:d.id,nb:d.nb,seed:d.seed,st:d.state,bt:d.t,pr:d.state==='build'?clamp(d.prog/d.wk,.08,1):1,m:C3DEV[d.t]||'com/building-l'}));
 (S.lmk||[]).forEach((x,i)=>{const L=gLM(x.k);if(L)it.push({t:'lmk',id:x.k,nb:L.nb,seed:x.k.length*131+i*17,m:'lmk/'+x.k})});
 if(typeof SIG!=='undefined')SIG.forEach(g=>{const s=sgS(g.k);if(s)it.push({t:'sig',id:g.k,nb:g.nb,seed:g.k.length*77+5,st:s.st,pr:s.st==='done'?1:clamp(1-(s.end-Date.now())/((s.end-(s.start||s.end-3600e3))||1),.1,.95),m:'com/building-n'})});
 S.rv.forEach(x=>(x.pins||[]).forEach(p=>{if(!p.mine)it.push({t:'rv',id:x.id,nb:p.nb,seed:p.s,m:p.b?C3COM[p.s%C3COM.length]:C3SUB[p.s%C3SUB.length],col:(gRV(x.id)||{}).col})}));
 return it.filter(x=>C3NB[x.nb]&&ns.includes(x.nb))}
function c3sigOf(it){const d=Object.keys(C3NB).map(k=>Math.round(c3dens(k)*40)).join(',');return d+'|'+unlockedNB().length+'|'+it.map(x=>x.t+x.id+(x.st||'')+(x.rv?'R':'')+(x.m||'')+(x.pr?Math.round(x.pr*12):'')).join(';')}
function c3build(){const T=C3.T;if(!T)return;const it=c3items(),sig=c3sigOf(it);if(sig===C3.sig&&C3.root)return;C3.sig=sig;
 if(C3.root){C3.sc.remove(C3.root);C3.root.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.own){if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()}})}
 const root=C3.root=new T.Group();C3.sc.add(root);C3.pick=[];C3.lots={};C3.pos={};C3.tarps={};
 const inst={},add=(k,x,z,rot,sx,sy,ref)=>{(inst[k]=inst[k]||[]).push({x,z,rot,sx,sy,ref})};
 const ns=unlockedNB().map(n=>n.id);
 const road=(lx,ly)=>lx===3||lx===7||ly===3||ly===7;
 for(let gx=-1;gx<24;gx++)for(let gy=-1;gy<24;gy++){const lx=(gx+8)%8,ly=(gy+8)%8,cx=Math.floor(gx/8),cy=Math.floor(gy/8);
  const inLake=cx===C3LAKE[0]&&cy===C3LAKE[1]&&lx<7&&ly<7;if(inLake)continue;
  if(gx===-1||gy===-1||road(lx,ly)){const rx=gx===-1||lx===3||lx===7,ry=gy===-1||ly===3||ly===7;add(rx&&ry?'road/road-crossroad':'road/road-straight',gx,gy,rx&&!ry?Math.PI/2:0,1,1,null);continue}
  const park=C3PARK.some(p=>p[0]===cx&&p[1]===cy);const r=srand(gx*97+gy*131+7);
  if(park){if(r()<.55)add(r()<.5?'sub/tree-large':'sub/tree-small',gx+(r()-.5)*.5,gy+(r()-.5)*.5,0,1.6,1.6,null);continue}}
 /* lakes */
 const lk=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshLambertMaterial({color:0x5aa7c8}));lk.rotation.x=-Math.PI/2;lk.position.set(C3LAKE[0]*8+3,-.01,C3LAKE[1]*8+3);root.add(lk);
 /* districts */
 Object.entries(C3NB).forEach(([nb,[cx,cy]])=>{const lots=[];for(let ly=0;ly<7;ly++)for(let lx=0;lx<7;lx++)if(lx!==3&&ly!==3)lots.push([cx*8+lx,cy*8+ly,lx,ly]);
  const open=ns.includes(nb),d=open?c3dens(nb):.15,mx=C3MIX[nb],used={};
  const pad=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshLambertMaterial({color:open?({rust:0x8fa36b,maple:0x7fb35c,old:0x9aa58a,lake:0x7db27a,hill:0x86b866,ocean:0xc9c08f})[nb]:0x9a9d95}));pad.rotation.x=-Math.PI/2;pad.position.set(cx*8+3,-.015,cy*8+3);pad.receiveShadow=true;pad.userData={nb};root.add(pad);C3.pick.push(pad);
  /* place the tycoons' properties first */
  it.filter(x=>x.nb===nb).sort((a,b)=>String(a.t+a.id).localeCompare(String(b.t+b.id))).forEach(x=>{let i=Math.abs(Math.round(x.seed||1))%lots.length,n=0;while(used[i]&&n<lots.length){i=(i+1)%lots.length;n++}if(n>=lots.length)return;used[i]=x;const [gx,gy]=lots[i];
   const g=c3geo(x.m);if(!g)return;const s=.86/Math.max(g.userData.w,g.userData.d),hs=x.t==='dev'?(C3H[x.bt]||1):x.tall?1.7:1,pr=x.pr||1;
   if(x.t==='dev'&&x.st==='plot'){add('road/construction-cone',gx-.3,gy-.3,0,3,3,x);add('road/construction-cone',gx+.3,gy+.3,0,3,3,x);add('road/construction-barrier',gx,gy+.38,Math.PI/2,3,3,x)}
   else{add(x.m,gx,gy,((x.seed||0)%4)*Math.PI/2,s,s*hs*pr,x);
    if(x.st==='build'||x.st==='reno'||(x.t==='sig'&&x.st!=='done')){add('road/construction-cone',gx-.42,gy+.42,0,3,3,x);add('road/construction-cone',gx+.42,gy+.42,0,3,3,x);add('road/construction-barrier',gx+.42,gy,0,3,3,x)}
    if(x.st==='build'||(x.t==='sig'&&x.st!=='done'))c3crane(root,gx,gy,g.userData.h*s*hs+.4)}
   if(x.t==='mine'){C3.pos[x.id]=[gx,gy];if(x.st==='reno'||x.rv)c3tarp(root,x,gx,gy,g,s,s*hs*pr)}
   c3plate(root,gx,gy,x.t==='mine'||x.t==='dev'?0x2E7D4F:x.t==='lmk'||x.t==='sig'||x.t==='hq'?0xE0A800:(x.col||'#888'),x);
   if(x.t!=='rv')c3pin(root,gx,gy,(g.userData.h*s*hs*pr)+.35,x.t==='lmk'||x.t==='sig'||x.t==='hq'?0xF2B705:0x2E7D4F,x)});
  /* everything else grows with the district */
  if(open)lots.forEach(([gx,gy,lx,ly],i)=>{if(used[i])return;const r=srand(gx*7919+gy*104729+13),v=r();if(v>d){if(r()<.35)add('sub/tree-large',gx+(r()-.5)*.4,gy+(r()-.5)*.4,0,1.6,1.6,{t:'area',nb});return}
   const core=Math.max(Math.abs(lx-3),Math.abs(ly-3))<=2,tall=nb==='old'&&core&&d>.72,pk=r(),boost=d>.8?.15:0;
   const pool=tall&&pk<mx.sky+boost+.3?C3SKY:pk<mx.com+(d>.7&&core?.15:0)?C3COM:C3SUB;const k=pool[Math.floor(r()*pool.length)],g=c3geo(k);if(!g)return;
   const s=.86/Math.max(g.userData.w,g.userData.d);add(k,gx,gy,Math.floor(r()*4)*Math.PI/2,s,s*(pool===C3SKY?.85+d*.35:1),{t:'area',nb})});
  c3label(root,cx*8+3,cy*8+3,gNB(nb).n,open)});
 /* turn lists into instanced meshes */
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),SC=new T.Vector3();
 Object.entries(inst).forEach(([k,L])=>{const g=c3geo(k);if(!g)return;const mat=C3.mat[g.userData.kit];const im=new T.InstancedMesh(g,mat,L.length);im.castShadow=k.indexOf('road-')<0;im.receiveShadow=true;im.userData.refs=[];im.userData.k=k;
  L.forEach((o,i)=>{E.set(0,o.rot,0);Q.setFromEuler(E);const rs=k.startsWith('road/road')?1:o.sx;SC.set(rs,o.sy,rs);V.set(o.x,0,o.y===undefined?o.z:o.z);M.compose(V,Q,SC);im.setMatrixAt(i,M);im.userData.refs.push(o.ref)});
  im.instanceMatrix.needsUpdate=true;im.computeBoundingSphere();root.add(im);C3.pick.push(im)})}
function c3plate(root,x,z,col,ref){const T=C3.T,m=new T.Mesh(new T.PlaneGeometry(.96,.96),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.85}));m.rotation.x=-Math.PI/2;m.position.set(x,.006,z);m.userData={own:1,ref};root.add(m)}
function c3pin(root,x,z,y,col,ref){const T=C3.T,m=new T.Mesh(new T.OctahedronGeometry(.2),new T.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.35}));m.scale.y=1.6;m.position.set(x,y,z);m.userData={own:1,ref};root.add(m);C3.pick.push(m)}
function c3crane(root,x,z,h){const T=C3.T,mt=new T.MeshLambertMaterial({color:0xF2B705}),g=new T.Group();g.userData.own=1;
 const mast=new T.Mesh(new T.BoxGeometry(.06,h,.06),mt);mast.position.set(.45,h/2,-.45);const jib=new T.Mesh(new T.BoxGeometry(1.1,.05,.05),mt);jib.position.set(.15,h,-.45);const cab=new T.Mesh(new T.BoxGeometry(.12,.1,.12),new T.MeshLambertMaterial({color:0x2a2a2a}));cab.position.set(.45,h-.08,-.45);
 [mast,jib,cab].forEach(o=>{o.castShadow=true;g.add(o)});g.position.set(x,0,z);root.add(g)}
function c3label(root,x,z,txt,open){const T=C3.T,c=document.createElement('canvas'),w=512,h=128;c.width=w;c.height=h;const g=c.getContext('2d');g.font='700 54px Figtree, system-ui, sans-serif';const t=(open?'':'🔒 ')+txt,tw=Math.min(w-20,g.measureText(t).width+56);
 g.fillStyle=open?'rgba(255,255,255,.94)':'rgba(60,64,60,.85)';const x0=(w-tw)/2;g.beginPath();g.roundRect(x0,20,tw,88,44);g.fill();g.fillStyle=open?'#1C2321':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,66);
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false,transparent:true}));s.scale.set(3,.75,1);s.position.set(x,open?3.4:1.4,z);s.renderOrder=10;s.userData={own:1};root.add(s)}
/* ---------- light: follows the player's real clock ---------- */
/* day and night follow GAME time: one full day every 2 game weeks (40 s at Play). Frozen while paused. */
function c3phase(){const acc=(typeof CLK!=='undefined'&&CLK.on)?CLK.acc/SPD[CLK.on]:0;return (((S.wk||1)+Math.min(1,acc))/2)%1}
function c3night(){const p=c3phase();return p<.62?0:p<.7?(p-.62)/.08:p<.92?1:1-(p-.92)/.08}
function c3light(){const T=C3.T,n=C3.forceN!=null?C3.forceN:c3night(),mix=(a,b)=>new T.Color(a).lerp(new T.Color(b),n);
 const sky=mix(0xa9cdea,0x16244c);if(n>.2&&n<.8)sky.lerp(new T.Color(0xf0a070),.35*(1-Math.abs(n-.5)*2));C3.sc.background=sky;C3.sc.fog.color.copy(sky);
 C3.hemi.color=mix(0xffffff,0x7088d0);C3.hemi.groundColor=mix(0x6a7a50,0x1a2030);C3.hemi.intensity=1.3-n*.6;C3.sun.color=mix(0xfff0d8,0x8fa0ff);C3.sun.intensity=2.4-n*1.9;
 C3.ground.material.color=mix(0x7fae5a,0x2c4229);C3.win.forEach(m=>m.emissiveIntensity=n*2.4);C3.nn=n}
/* ---------- camera + touch controls ---------- */
function c3cam(){const [tx,,tz]=C3.tgt,d=C3.dist,c=C3.cam;c.position.set(tx+d*Math.sin(C3.pol)*Math.sin(C3.az),d*Math.cos(C3.pol),tz+d*Math.sin(C3.pol)*Math.cos(C3.az));c.lookAt(tx,0,tz);
 C3.sun.position.set(tx-14,26,tz+10);C3.sun.target.position.set(tx,0,tz)}
function c3draw(){if(!C3.r||!C3.cv.isConnected||C3.lost)return;const w=C3.cv.clientWidth,h=C3.cv.clientHeight;if(!w||!h)return;const pw=Math.round(w*C3.r.getPixelRatio());if(C3.cv.width!==pw)C3.r.setSize(w,h,false);C3.cam.aspect=w/h;C3.cam.updateProjectionMatrix();c3cam();C3.r.render(C3.sc,C3.cam);C3.last=Date.now()}
let c3raf=0;function c3req(){if(!c3raf)c3raf=requestAnimationFrame(()=>{c3raf=0;c3draw()})}
function c3ctl(cv){const P=new Map();let st=null,moved=0,t0=0,vx=0;cv.style.touchAction='none';
 const pan=(dx,dy)=>{const k=C3.dist/420,s=Math.sin(C3.az),c=Math.cos(C3.az);C3.tgt[0]=clamp(C3.tgt[0]-(dx*c+dy*s)*k,-2,25);C3.tgt[2]=clamp(C3.tgt[2]-(-dx*s+dy*c)*k,-2,25)};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;t0=Date.now();vx=0;st=null});
 cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const [ox,oy]=P.get(e.pointerId),dx=e.clientX-ox,dy=e.clientY-oy;P.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(P.size===1){if(e.shiftKey||e.button===2||e.buttons===2)pan(dx,dy);else{C3.az-=dx*.008;vx=-dx*.008;C3.pol=clamp(C3.pol-dy*.005,.35,1.22)}}
  else if(P.size===2){const [a,b]=[...P.values()],dd=Math.hypot(a[0]-b[0],a[1]-b[1]),mxp=(a[0]+b[0])/2,myp=(a[1]+b[1])/2;if(st){C3.dist=clamp(C3.dist*st.d/dd,7,52);pan(mxp-st.x,myp-st.y)}st={d:dd,x:mxp,y:myp}}c3req()});
 const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);st=null;if(P.size)return;if(moved<8&&Date.now()-t0<450)c3tap(e);else if(Math.abs(vx)>.004){let v=vx;const go=()=>{v*=.9;C3.az+=v;c3draw();if(Math.abs(v)>.0005)requestAnimationFrame(go)};requestAnimationFrame(go)}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{P.delete(e.pointerId);st=null});
 cv.addEventListener('wheel',e=>{e.preventDefault();C3.dist=clamp(C3.dist*(1+Math.sign(e.deltaY)*.1),7,52);c3req()},{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault())}
function c3tap(e){const T=C3.T,rc=C3.cv.getBoundingClientRect(),v=new T.Vector2((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1),ray=new T.Raycaster();ray.setFromCamera(v,C3.cam);
 const hits=ray.intersectObjects(C3.pick,false);for(const h of hits){let ref=null;if(h.object.isInstancedMesh)ref=h.object.userData.refs[h.instanceId];else ref=h.object.userData.ref||(h.object.userData.nb?{t:'area',nb:h.object.userData.nb}:null);if(!ref)continue;return c3act(ref)}c3chip(null)}
/* v4.1.4: red tarp over a house while it is renovated, and until it is unveiled */
function c3tarp(root,x,gx,gy,g,s,vs){const T=C3.T,H=g.userData.h*vs,S2=Math.max(g.userData.w,g.userData.d)*s*1.12;
 const m=new T.Mesh(new T.BoxGeometry(S2,H*1.04,S2),new T.MeshLambertMaterial({color:0xB8322A,transparent:true,opacity:1}));
 m.position.set(gx,H*1.04/2,gy);m.userData={own:1,ref:x,tarp:x.id};root.add(m);C3.pick.push(m);C3.tarps[x.id]=m}
/* smooth camera move to a house (ease in and out) */
function c3flyTo(id,dist,dur){const p=C3.pos&&C3.pos[id];if(!p||!C3.cam)return;const T0=[C3.tgt[0],C3.tgt[2]],D0=C3.dist,t0=performance.now(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(still){C3.tgt[0]=p[0];C3.tgt[2]=p[1];C3.dist=dist;c3req();return}
 const step=t=>{const k=Math.min(1,(t-t0)/dur),e=k*k*(3-2*k);C3.tgt[0]=T0[0]+(p[0]-T0[0])*e;C3.tgt[2]=T0[1]+(p[1]-T0[1])*e;C3.dist=D0+(dist-D0)*e;c3req();if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
/* unveil: camera goes to the house, the cloth lifts off, then the new building stays */
function c3unveil(id,w0){const h=S.owned.find(x=>x.id===id);if(!h||!h.reveal)return;w0=w0||performance.now();
 if(UI.tab!=='city'){UI.sheet=null;renderSheet();UI.tab='city';render()}
 if(C3.T&&!(C3.tarps&&C3.tarps[id])&&performance.now()-w0<4000){setTimeout(()=>c3unveil(id,w0),120);return}
 const bv=h.before?value({...h,c:h.before.c,q:h.before.q},1):0,av=trueValue(h);if(UI.sheet)closeSheet();
 const finish=()=>{h.reveal=0;h.unveiled=1;let sc='';if(h.before&&!h.mks){const a=mkScore(h),b=mkScore(h,h.before.c,h.before.q),st=starOf(a);h.mks=a;h.mkb=b;sc=' Score '+a+': '+st[2]+'.';if(st[1]===5){S.stat.master=(S.stat.master||0)+1;addInf(h.nb,2)}}save();c3build();c3req();try{sfx('fanfare')}catch(_){}toast('✨ '+h.addr+' is unveiled.'+sc+(bv?' Value went from '+money(bv)+' to '+money(av)+'.':''))};
 const tarp=C3.tarps&&C3.tarps[id];if(!tarp||!C3.cam||!homeOn()){finish();return}
 c3flyTo(id,40,900);const t0=performance.now(),dur=1100,H=tarp.geometry.parameters.height,y0=tarp.position.y;tarp.material.transparent=true;
 const step=t=>{const k=Math.min(1,(t-t0)/dur),e=k*k*(3-2*k);tarp.position.y=y0+e*H*1.3;tarp.rotation.z=e*.4;tarp.material.opacity=1-e*.9;c3req();if(k<1)requestAnimationFrame(step);else finish()};requestAnimationFrame(step)}
function c3act(x){try{sfx('tick')}catch(_){}if(x.t==='mine'){const h=S.owned.find(q=>q.id===x.id);if(h&&h.reveal)return c3unveil(x.id);return openSheet({k:'mine',id:x.id})}if(x.t==='dev')return openSheet({k:'dev',id:x.id});if(x.t==='rv')return openSheet({k:'rival',id:x.id});if(x.t==='lmk')return openSheet({k:'lmk',lk:x.id});if(x.t==='sig')return openSheet({k:'sig',sk:x.id});if(x.t==='hq'){UI.tab='co';render();scrollTo(0,0);return}if(x.t==='area')c3chip(x.nb)}
function c3chip(nb){const el=document.getElementById('c3chip');if(!el)return;if(!nb){el.hidden=true;return}const n=gNB(nb),open=unlockedNB().some(z=>z.id===nb);
 if(!open){el.innerHTML=`<b>🔒 ${esc(n.n)}</b><small>Unlocks at ${LV[Math.max(0,n.lv-1)].n}.</small>`;el.hidden=false;return}
 const d=c3dens(nb),[sn,sd]=c3stage(d),mine=S.owned.filter(h=>h.nb===nb).length+S.dev.filter(x=>x.nb===nb).length;
 el.innerHTML=`<div style="flex:1"><b>${esc(n.n)} · ${sn}</b><small>${sd}${mine?' You own '+mine+' here.':''}</small></div><button class="btn go" data-a="area" data-v="${nb}">Houses for sale</button>`;el.hidden=false}
/* ---------- City tab ---------- */
function c3card(){const tog=`<div class="c3tog" role="group" aria-label="City view"><button class="${c3want()?'on':''}" data-a="c3mode" data-v="1" aria-pressed="${c3want()}">3D</button><button class="${c3want()?'':'on'}" data-a="c3mode" data-v="0" aria-pressed="${!c3want()}">Map</button></div>`;
 const leg=`<div class="legend"><span><i style="background:#2E7D4F"></i>You</span>${RIVALS.map(r=>`<span><i style="background:${r.col}"></i>${esc(r.n.split(' ').slice(-1)[0])}</span>`).join('')}</div>`;
 if(!c3want())return `<div class="card"><div class="row"><h3 style="flex:1">🗺️ The city</h3>${c3gl()?tog:''}</div><div class="map">${mapSVG()}</div>${leg}<p class="sub">Tap an area to see its houses for sale.</p></div>`;
 return `<div class="card"><div class="row"><h3 style="flex:1">🏙️ The city</h3>${tog}</div><div class="c3w" id="c3d"><div class="c3load">Building your city…</div><div class="c3chip" id="c3chip" hidden></div><button class="c3rs" data-a="c3reset" aria-label="Reset the view">⟲</button></div>${leg}<p class="sub">Drag to turn, pinch to zoom, tap a building. Neighbourhoods grow as the city gets richer. Day and night pass as the game plays.</p></div>`}
function c3mount(){const w=document.getElementById('c3d');if(!w)return;c3boot().then(()=>{if(!w.isConnected)return;const ld=w.querySelector('.c3load');if(ld)ld.remove();if(C3.cv.parentNode!==w)w.insertBefore(C3.cv,w.firstChild);c3build();c3light();c3draw()}).catch(e=>{reportErr(e);C3.ok=false;C3.on=false;render()})}
function c3click(a,v){if(a==='c3mode'){c3set(v==='1');return 1}if(a==='c3reset'){Object.assign(C3,{az:.78,pol:.92,dist:30,tgt:[11.5,0,11.5]});c3draw();return 1}return 0}
const _vCity=vCity;vCity=function(){const h=_vCity();const i=h.indexOf('<div class="card"><h3>🗺️ The city</h3>');if(i<0)return h;const j=h.indexOf('</p></div>',i);return j<0?h:h.slice(0,i)+c3card()+h.slice(j+10)};
const _renderC3=render;render=function(){_renderC3();if(UI.tab==='city'&&!(typeof homeOn==='function'&&homeOn()))setTimeout(c3mount,0)};
window.addEventListener('resize',()=>{if(C3.r)c3req()});
setInterval(()=>{if(C3.r&&C3.cv&&C3.cv.isConnected&&(UI.tab==='city'||document.body.classList.contains('c3home'))&&!document.hidden&&C3.forceN==null){const n=c3night();if(Math.abs(n-(C3.nn||0))>.01){c3light();c3draw()}}},400);
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(el&&c3click(el.dataset.a,el.dataset.v)){e.stopImmediatePropagation();e.preventDefault()}},true);
