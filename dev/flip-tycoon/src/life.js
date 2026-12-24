/* ===== v4.1 Street life =====
   Cars drive along the roads (and turn at junctions); people walk the footpaths, and some go into
   shops, offices and your buildings, stay a while, and come back out. Runs about 30 frames a second
   only while the city is on screen; stops when the app is hidden. */
const LIFE={on:false,cars:[],ppl:[],doors:{},raf:0,last:0,lt:0};
const LX=[-1,3,7,11,15,23],LZ=[-1,3,7,15,19,23];           // roads cars can use end to end (x=19 and z=11 cross the lake)
const CARK=['car/sedan','car/sedan','car/suv','car/taxi','car/van','car/sedan-sports','car/delivery','car/police','car/suv','car/sedan','car/taxi','car/van'];
const PCOL=[0x2E5E8C,0xC0392B,0xE3B04B,0x3E9A62,0x6C4F9C,0xE67E22,0x2C3E50,0xD35D8F,0x16A085,0xF4F1E8,0x8E6E53,0x34495E];
function lifeReduce(){return matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function lifeDoors(){const D={};C3.root.children.forEach(o=>{if(!o.isInstancedMesh||!o.userData.k)return;const k=o.userData.k;if(!/^(com|sub)\//.test(k))return;const m=new C3.T.Matrix4(),p=new C3.T.Vector3();
 for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);p.setFromMatrixPosition(m);const gx=Math.round(p.x),gz=Math.round(p.z),ref=o.userData.refs[i]||{};D[gx+','+gz]={com:k.startsWith('com/'),mine:ref.t==='mine'||ref.t==='dev'||ref.t==='hq'}}});LIFE.doors=D}
function lifeBuild(){const T=C3.T;if(LIFE.grp){C3.sc.remove(LIFE.grp)}const g=LIFE.grp=new T.Group();C3.sc.add(g);
 /* cars */
 const N=22;LIFE.cars=[];const byK={};for(let i=0;i<N;i++){const k=CARK[i%CARK.length];(byK[k]=byK[k]||[]).push(i);LIFE.cars.push(lifeCar(k))}
 LIFE.carMesh=Object.entries(byK).map(([k,ids])=>{const geo=c3geo(k);if(!geo)return null;const im=new T.InstancedMesh(geo,C3.mat.car,ids.length);im.castShadow=false;im.frustumCulled=false;g.add(im);ids.forEach((id,j)=>{LIFE.cars[id].im=im;LIFE.cars[id].j=j});return im}).filter(Boolean);
 /* people */
 const P=70;LIFE.ppl=[];for(let i=0;i<P;i++)LIFE.ppl.push(lifePerson());
 const body=new T.CylinderGeometry(.028,.034,.1,6);body.translate(0,.06,0);const head=new T.SphereGeometry(.024,8,6);head.translate(0,.135,0);
 const mb=new T.MeshLambertMaterial({color:0xffffff}),mh=new T.MeshLambertMaterial({color:0xE8C1A0});
 LIFE.pb=new T.InstancedMesh(body,mb,P);LIFE.ph=new T.InstancedMesh(head,mh,P);[LIFE.pb,LIFE.ph].forEach(m=>{m.castShadow=false;m.frustumCulled=false;g.add(m)});
 const c=new T.Color();LIFE.ppl.forEach((p,i)=>{LIFE.pb.setColorAt(i,c.setHex(PCOL[i%PCOL.length]));LIFE.ph.setColorAt(i,c.setHex([0xF1C9A5,0xD9A27A,0xA86B44,0x7A4A2B,0xE8C1A0][i%5]))});
 LIFE.pb.instanceColor.needsUpdate=true;LIFE.ph.instanceColor.needsUpdate=true;lifeDoors();lifeStep(0)}
function lifeCar(k){const ax=R()<.5?'x':'z',L=ax==='x'?LZ[Math.floor(R()*LZ.length)]:LX[Math.floor(R()*LX.length)];return {k,ax,L,pos:-1+R()*24,dir:R()<.5?1:-1,sp:.9+R()*.6,cur:0}}
function lifePerson(){const ax=R()<.5?'x':'z',L=(ax==='x'?LZ:LX)[Math.floor(R()*6)];return {ax,L,side:R()<.5?-1:1,pos:-1+R()*24,dir:R()<.5?1:-1,sp:.16+R()*.08,mode:'walk',t:0,ph:R()*6,k:0}}
function lifeStep(dt){const T=C3.T,M=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),SC=new T.Vector3(),E=new T.Euler();
 /* cars: drive, keep a gap, sometimes turn at junctions */
 LIFE.cars.forEach(c=>{const ahead=LIFE.cars.some(o=>o!==c&&o.ax===c.ax&&o.L===c.L&&o.dir===c.dir&&(o.pos-c.pos)*c.dir>0&&(o.pos-c.pos)*c.dir<.55);
  c.cur+=((ahead?0:c.sp)-c.cur)*Math.min(1,dt*3);const np=c.pos+c.cur*dt*c.dir,cross=(c.ax==='x'?LX:LZ).find(v=>(c.pos-v)*(np-v)<0);c.pos=np;
  if(cross!==undefined&&R()<.3){const nl=cross,nax=c.ax==='x'?'z':'x';const old=c.L;c.ax=nax;c.L=nl;c.pos=old;c.dir=R()<.5?1:-1}
  if(c.pos>23.4||c.pos<-1.4){c.dir*=-1;c.pos=clamp(c.pos,-1.4,23.4)}
  const lane=.2*(c.dir>0?1:-1),x=c.ax==='x'?c.pos:c.L+(c.ax==='z'?-lane:0),z=c.ax==='z'?c.pos:c.L+lane;
  const rot=c.ax==='z'?(c.dir>0?0:Math.PI):(c.dir>0?Math.PI/2:-Math.PI/2);E.set(0,rot,0);Q.setFromEuler(E);V.set(x,.01,z);SC.setScalar(.12);M.compose(V,Q,SC);c.im.setMatrixAt(c.j,M)});
 LIFE.carMesh.forEach(m=>m.instanceMatrix.needsUpdate=true);
 /* people: walk the footpaths, step into buildings, come back out */
 LIFE.ppl.forEach((p,i)=>{p.ph+=dt*9;
  if(p.mode==='walk'){const np=p.pos+p.sp*dt*p.dir,gi=Math.round(np);
   if(Math.round(p.pos)!==gi&&gi>=0&&gi<=22){const lx=p.ax==='z'?p.L+p.side:gi,lz=p.ax==='z'?gi:p.L+p.side,d=LIFE.doors[lx+','+lz];if(d&&R()<(d.mine?.45:d.com?.3:.07)){p.mode='in';p.t=0;p.pos=gi}}
   if(p.mode==='walk'){const cross=(p.ax==='x'?LX:LZ).find(v=>(p.pos-v)*(np-v)<0);p.pos=np;
    if(cross!==undefined&&R()<.25){const old=p.L;p.ax=p.ax==='x'?'z':'x';p.L=cross;p.pos=old+p.side*.42;p.side=R()<.5?-1:1;p.dir=R()<.5?1:-1}
    if(p.pos>23.2||p.pos<-1.2)p.dir*=-1}}
  else if(p.mode==='in'){p.t+=dt*1.2;p.k=Math.min(1,p.t);if(p.t>=1){p.mode='inside';p.t=2+R()*6}}
  else if(p.mode==='inside'){p.t-=dt;if(p.t<=0){p.mode='out';p.t=1}}
  else if(p.mode==='out'){p.t-=dt*1.2;p.k=Math.max(0,p.t);if(p.t<=0){p.mode='walk';p.k=0;p.dir=R()<.5?1:-1}}
  const off=p.side*(.42+p.k*.36),x=p.ax==='z'?p.L+off:p.pos,z=p.ax==='z'?p.pos:p.L+off,hid=p.mode==='inside';
  const face=p.mode==='walk'?(p.ax==='z'?(p.dir>0?0:Math.PI):(p.dir>0?Math.PI/2:-Math.PI/2)):(p.ax==='z'?(p.side>0?Math.PI/2:-Math.PI/2):(p.side>0?0:Math.PI))*(p.mode==='out'?-1:1);
  E.set(0,face,0);Q.setFromEuler(E);V.set(x,Math.abs(Math.sin(p.ph))*.012,z);SC.setScalar(hid?0:1.35);M.compose(V,Q,SC);LIFE.pb.setMatrixAt(i,M);LIFE.ph.setMatrixAt(i,M)});
 LIFE.pb.instanceMatrix.needsUpdate=true;LIFE.ph.instanceMatrix.needsUpdate=true}
function lifeLoop(now){LIFE.raf=0;if(!LIFE.on)return;if(document.hidden||!C3.cv||!C3.cv.isConnected){LIFE.on=false;return}
 LIFE.raf=requestAnimationFrame(lifeLoop);if(now-LIFE.last<33)return;const dt=Math.min(.1,(now-(LIFE.last||now))/1000);LIFE.last=now;
 if(now-LIFE.lt>2000){LIFE.lt=now;const n=c3night();if(Math.abs(n-(C3.nn||0))>.01){c3light();if(C3.r.shadowMap)C3.r.shadowMap.needsUpdate=true}}
 lifeStep(dt);c3draw()}
function lifeStart(){if(!C3.r||!C3.mat.car)return;if(C3.r.shadowMap&&C3.r.shadowMap.autoUpdate){C3.r.shadowMap.autoUpdate=false;C3.r.shadowMap.needsUpdate=true}
 if(!LIFE.grp||LIFE.sig!==C3.sig){LIFE.sig=C3.sig;if(!LIFE.grp)lifeBuild();else lifeDoors()}
 if(lifeReduce()){c3draw();return}if(!LIFE.on){LIFE.on=true;LIFE.last=0;LIFE.raf=requestAnimationFrame(lifeLoop)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&typeof homeOn==='function'&&homeOn()&&C3.r)lifeStart()});
