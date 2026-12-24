# Packs Kenney CC0 GLB models into a compact JS asset file for the 3D city.
import json,struct,base64,glob,os,sys
import numpy as np
SRC=sys.argv[1];OUT=sys.argv[2]
CT={5126:np.float32,5123:np.uint16,5125:np.uint32,5121:np.uint8}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(j,bin_,i):
  a=j['accessors'][i];bv=j['bufferViews'][a['bufferView']];dt=CT[a['componentType']];n=NC[a['type']]
  off=bv.get('byteOffset',0)+a.get('byteOffset',0);st=bv.get('byteStride')
  if st and st!=n*np.dtype(dt).itemsize:
    raw=np.frombuffer(bin_,np.uint8,a['count']*st,off).reshape(a['count'],st)[:,:n*np.dtype(dt).itemsize].copy()
    return raw.view(dt).reshape(a['count'],n)
  return np.frombuffer(bin_,dt,a['count']*n,off).reshape(a['count'],n)
b64=lambda a:base64.b64encode(a.tobytes()).decode()
out={'tex':{},'m':{}}
for kit,folder in [('com','com'),('sub','sub'),('road','road'),('car','car')]:
  out['tex'][kit]='data:image/png;base64,'+base64.b64encode(open(f'{SRC}/tex_{ {"com":"commercial","sub":"suburban","road":"roads","car":"cars"}[kit]}/colormap.png','rb').read()).decode()
  for f in sorted(glob.glob(f'{SRC}/{folder}/*.glb')):
    b=open(f,'rb').read();l=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+l]);o=20+l
    bl=struct.unpack('<I',b[o:o+4])[0];bin_=b[o+8:o+8+bl]
    Ps,Ns,Us,Is,off=[],[],[],[],0
    for nd in j['nodes']:
      if 'mesh' not in nd: continue
      for pr in j['meshes'][nd['mesh']]['primitives']:
        at=pr['attributes'];p_=acc(j,bin_,at['POSITION']).astype(np.float64).copy();n_=acc(j,bin_,at['NORMAL']).astype(np.float64).copy();u_=acc(j,bin_,at['TEXCOORD_0']).astype(np.float64);i_=acc(j,bin_,pr['indices']).ravel().astype(np.int64)
        if 'rotation' in nd:
          x,y,z,w=nd['rotation'];R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]);p_=p_@R.T;n_=n_@R.T
        if 'scale' in nd: p_*=nd['scale']
        if 'translation' in nd: p_+=nd['translation']
        Ps.append(p_);Ns.append(n_);Us.append(u_);Is.append(i_+off);off+=len(p_)
    P=np.concatenate(Ps);N=np.concatenate(Ns);U=np.concatenate(Us);I=np.concatenate(Is)
    mn,mx=P.min(0),P.max(0);sz=np.maximum(mx-mn,1e-6)
    q=np.round((P-mn)/sz*65535-32768).astype(np.int16)
    nq=np.clip(np.round(N*127),-127,127).astype(np.int8)
    umn,umx=U.min(0),U.max(0);usz=np.maximum(umx-umn,1e-6)
    uq=np.round((U-umn)/usz*65535).astype(np.uint16)
    Iq=I.astype(np.uint16 if len(P)<65536 else np.uint32)
    name=os.path.basename(f)[:-4]
    out['m'][kit+'/'+name]={'k':kit,'mn':[round(x,5) for x in mn],'sz':[round(x,5) for x in sz],'umn':[float(x) for x in umn],'usz':[float(x) for x in usz],'p':b64(q),'n':b64(nq),'u':b64(uq),'i':b64(Iq),'i32':int(Iq.dtype==np.uint32)}
js='/* 3D city art: Kenney City Kits (www.kenney.nl), CC0 1.0 public domain. */\nconst C3A='+json.dumps(out,separators=(',',':'))+';\n'
open(OUT,'w').write(js);print(len(out['m']),'models',len(js)//1024,'KB')
for k,v in list(out['m'].items())[:3]:print(k,v['sz'])
