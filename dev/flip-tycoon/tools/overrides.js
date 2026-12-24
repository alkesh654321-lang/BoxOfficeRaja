const fs=require('fs'),path=require('path'),acorn=require('/opt/node-tools/node_modules/acorn');
const dir=process.argv[2];const files=fs.readFileSync(path.join(dir,'build.sh'),'utf8').match(/files=\[([^\]]*)\]/)[1].match(/'[^']+'/g).map(s=>s.slice(1,-1)).concat(['city3d.js','home.js','life.js','city.js']).filter((f,i,a)=>a.indexOf(f)===i&&!/c3assets/.test(f));
const captured=new Set(),out=[];
for(const f of files){const ast=acorn.parse(fs.readFileSync(path.join(dir,'src',f),'utf8'),{ecmaVersion:2023});
 for(const n of ast.body){if(n.type==='VariableDeclaration')n.declarations.forEach(d=>{if(d.init&&d.init.type==='Identifier')captured.add(d.init.name)});
  if(n.type==='ExpressionStatement'&&n.expression.type==='AssignmentExpression'&&n.expression.left.type==='Identifier'&&/Function/.test(n.expression.right.type)){const nm=n.expression.left.name;if(!captured.has(nm))out.push(nm+' replaced in '+f)}}}
console.log(out.join('\n')||'none');
