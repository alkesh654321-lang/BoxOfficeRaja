// Fold full replacements: delete the original declaration, turn `NAME=function(...)` into `function NAME(...)`.
const fs=require('fs'),path=require('path'),acorn=require('/opt/node-tools/node_modules/acorn');
const dir=process.argv[2],names=process.argv.slice(3);
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/c3assets|three/.test(f));
const edits={};const ed=(f,s,e,t)=>(edits[f]=edits[f]||[]).push({s,e,t});
for(const nm of names){let orig=null,rep=null;
 for(const f of files){const src=fs.readFileSync(path.join(dir,f),'utf8'),ast=acorn.parse(src,{ecmaVersion:2023});
  for(const n of ast.body){if(n.type==='FunctionDeclaration'&&n.id.name===nm)orig={f,n,src};
   if(n.type==='ExpressionStatement'&&n.expression.type==='AssignmentExpression'&&n.expression.left.type==='Identifier'&&n.expression.left.name===nm)rep={f,n,src}}}
 if(!orig||!rep){console.log('skip',nm,!!orig,!!rep);continue}
 const r=rep.n.expression.right,ps=r.params.map(p=>rep.src.slice(p.start,p.end)).join(',');
 const body=r.body.type==='BlockStatement'?rep.src.slice(r.body.start,r.body.end):'{return '+rep.src.slice(r.body.start,r.body.end)+'}';
 ed(orig.f,orig.n.start,orig.n.end,'');ed(rep.f,rep.n.start,rep.n.end,(r.async?'async ':'')+'function '+nm+'('+ps+')'+body);
 console.log(nm,': removed',orig.n.end-orig.n.start,'chars from',orig.f,'; definition now in',rep.f)}
for(const [f,L] of Object.entries(edits)){let s=fs.readFileSync(path.join(dir,f),'utf8');L.sort((a,b)=>b.s-a.s).forEach(x=>{s=s.slice(0,x.s)+x.t+s.slice(x.e)});fs.writeFileSync(path.join(dir,f),s)}
