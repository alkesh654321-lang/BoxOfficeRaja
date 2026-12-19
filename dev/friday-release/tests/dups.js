const acorn=require('/opt/node-tools/node_modules/acorn');const fs=require('fs');
const parts=['part2.js','part3.js','part5.js','part6.js','part7.js','part8.js','part9.js','part10.js','part11.js','part12.js','part13.js','part14.js','part15.js','part16.js','part17.js','part18.js','part19.js','part20.js','part4.js'];
const decl={};
for(const p of parts){const src=fs.readFileSync(p,'utf8');let ast;try{ast=acorn.parse(src,{ecmaVersion:2022,sourceType:'script',allowReturnOutsideFunction:true})}catch(e){console.log('PARSE FAIL',p,e.message);continue}
 for(const n of ast.body){if(n.type==='FunctionDeclaration'){(decl[n.id.name]=decl[n.id.name]||[]).push([p,n.start,n.end])}}}
const d=Object.entries(decl).filter(([k,v])=>v.length>1);
console.log(d.length,'duplicated functions');d.forEach(([k,v])=>console.log(k,v.map(x=>x[0]).join(' -> ')));
fs.writeFileSync('/tmp/dups.json',JSON.stringify(d));
