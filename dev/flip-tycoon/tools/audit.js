// Static audit of Curb Appeal sources: unused top-level names, duplicates, patch chains, unused CSS classes.
const fs=require('fs'),path=require('path'),acorn=require('/opt/node-tools/node_modules/acorn'),walk=require('/opt/node-tools/node_modules/acorn-walk');
const dir=process.argv[2];const order=fs.readFileSync(path.join(dir,'build.sh'),'utf8').match(/files=\[([^\]]*)\]/)[1].match(/'[^']+'/g).map(s=>s.slice(1,-1));
const extra=['c3assets.js','city3d.js','home.js','life.js','city.js'];const files=[...order,...extra.filter(f=>!order.includes(f))].filter(f=>!/c3assets/.test(f));
const decl={},refs={},dupes=[],patches={},where={};let allSrc='';
for(const f of files){const src=fs.readFileSync(path.join(dir,'src',f),'utf8');allSrc+=src;const ast=acorn.parse(src,{ecmaVersion:2023,locations:true});
 for(const n of ast.body){const add=(id,kind)=>{if(decl[id]&&kind==='function')dupes.push(id+' ('+where[id]+' and '+f+')');decl[id]=decl[id]||kind;where[id]=where[id]||f};
  if(n.type==='FunctionDeclaration')add(n.id.name,'function');
  if(n.type==='VariableDeclaration')n.declarations.forEach(d=>{if(d.id.type==='Identifier'){add(d.id.name,n.kind);if(d.init&&d.init.type==='Identifier'&&/^_/.test(d.id.name))(patches[d.init.name]=patches[d.init.name]||[]).push(f)}else if(d.id.type==='ObjectPattern')d.id.properties.forEach(p=>add(p.value.name,n.kind))})}
 walk.full(ast,(node,st,type)=>{if(type==='Identifier')refs[node.name]=(refs[node.name]||0)+1})}
const unused=[],strOnly=[];
for(const [k,kind] of Object.entries(decl)){const c=refs[k]||0;if(c===0){const inStr=new RegExp("['\"`.]"+k+"\\b").test(allSrc);(inStr?strOnly:unused).push(k+' ['+kind+', '+where[k]+']')}}
// CSS classes
const head=fs.readFileSync(path.join(dir,'src','head.html'),'utf8'),css=(head.match(/<style>([\s\S]*?)<\/style>/)||['',''])[1];
const classes=[...new Set([...css.replace(/\{[^}]*\}/g,' ').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m=>m[1]))];
const htmlBody=head.replace(/<style>[\s\S]*?<\/style>/,'')+allSrc+fs.readFileSync('/home/claude/boxofficeraja/studio/splash-template.html','utf8');
const unusedCss=classes.filter(c=>!new RegExp('[\\s"\'`.(]'+c.replace(/-/g,'\\-')+'(?![\\w-])').test(htmlBody));
console.log(JSON.stringify({files:files.length,topLevel:Object.keys(decl).length,dupes,unused,strOnly,patches:Object.fromEntries(Object.entries(patches).filter(([k,v])=>v.length>=2).map(([k,v])=>[k,v])),cssClasses:classes.length,unusedCss},null,1));
