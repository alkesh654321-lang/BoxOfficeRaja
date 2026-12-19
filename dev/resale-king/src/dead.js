const acorn=require('/opt/node-tools/node_modules/acorn');const fs=require('fs');
const src=fs.readFileSync(process.argv[2],'utf8');const html=fs.readFileSync(process.argv[3],'utf8');
const ast=acorn.parse(src,{ecmaVersion:2022});
const decl=[];for(const n of ast.body){if(n.type==='FunctionDeclaration')decl.push(n.id.name);else if(n.type==='VariableDeclaration')for(const d of n.declarations)if(d.id.type==='Identifier')decl.push(d.id.name)}
const cnt={};(function walk(n){if(!n||typeof n.type!=='string')return;if(n.type==='Identifier')cnt[n.name]=(cnt[n.name]||0)+1;for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type==='string')walk(v)}})(ast);
const strHits=w=>(src.match(new RegExp("['\"`]"+w+"['\"`]",'g'))||[]).length+(html.match(new RegExp('\\b'+w+'\\b','g'))||[]).length;
console.log('decls',decl.length);console.log('unused:',decl.filter(d=>cnt[d]===1&&!strHits(d)).join(' '));
const dup=decl.filter((d,i)=>decl.indexOf(d)!==i);console.log('dup',dup.join(' '));
