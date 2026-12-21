# Turns three.js ES modules (MIT) into one classic script that sets window.THREE.
import re,sys
B=sys.argv[1];OUT=sys.argv[2]
core=open(B+'/three.core.js').read();mod=open(B+'/three.module.js').read()
def cut_export(src):
  m=list(re.finditer(r'^export \{([^}]*)\};?\s*$',src,re.M));assert len(m)==1,len(m)
  m=m[0];names=[]
  for p in m.group(1).split(','):
    p=p.strip()
    if not p:continue
    if ' as ' in p:a,b=[x.strip() for x in p.split(' as ')];names.append(f'{b}:{a}')
    else:names.append(p)
  return src[:m.start()]+src[m.end():],names
core,cn=cut_export(core)
mod=re.sub(r"^export \{[^}]*\} from './three\.core\.js';\s*$",'',mod,flags=re.M)
mod,mn=cut_export(mod)
im=re.search(r"^import \{([^}]*)\} from '\./three\.core\.js';\s*$",mod,re.M);assert im
imp=[p.strip() for p in im.group(1).split(',') if p.strip()];assert not any(' as ' in p for p in imp)
mod=mod[:im.start()]+mod[im.end():]
assert 'import ' not in re.sub(r'//.*','',mod).split('\n')[0]
js=("/* three.js r"+re.search(r"REVISION = '([^']*)'",core).group(1)+" | MIT License | Copyright 2010-2026 Three.js Authors */\n"
 "window.THREE=(function(){'use strict';\nconst C=(function(){\n"+core+"\nreturn {"+','.join(cn)+"};})();\n"
 "const M=(function(C){const {"+','.join(imp)+"}=C;\n"+mod+"\nreturn {"+','.join(mn)+"};})(C);\nreturn Object.assign({},C,M);})();\n")
open(OUT,'w').write(js);print(len(js)//1024,'KB',len(cn),len(mn))
