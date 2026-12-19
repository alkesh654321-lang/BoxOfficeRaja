const acorn=require('/opt/node-tools/node_modules/acorn');const fs=require('fs');
const parts=['part2.js','part3.js','part5.js','part6.js','part7.js','part8.js','part9.js','part10.js','part11.js','part12.js','part13.js','part14.js','part15.js','part16.js','part17.js','part18.js','part19.js','part20.js','part4.js'];
const decl={},src={};
for(const p of parts){let s=fs.readFileSync(p,'utf8');src[p]=s;const cut=s.lastIndexOf('</script>');const code=cut>0?s.slice(0,cut):s;
 const ast=acorn.parse(code,{ecmaVersion:2022,sourceType:'script'});for(const n of ast.body)if(n.type==='FunctionDeclaration')(decl[n.id.name]=decl[n.id.name]||[]).push({p,s:n.start,e:n.end})}
const rm={};let count=0;for(const [k,v] of Object.entries(decl)){if(v.length<2)continue;v.slice(0,-1).forEach(x=>{(rm[x.p]=rm[x.p]||[]).push(x);count++})}
for(const [p,list] of Object.entries(rm)){let s=src[p];list.sort((a,b)=>b.s-a.s).forEach(x=>{s=s.slice(0,x.s)+'/* (older version removed) */'+s.slice(x.e)});fs.writeFileSync(p,s)}
console.log('removed',count,'dead copies');
