eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const IF=RUN+'/out/t16o-ids.json';const X=JSON.parse(fs.readFileSync(IF,'utf8'));const o={};
if(X.tree){const r=await O('DELETE','/desk/help-center/guided/trees/'+X.tree);o.del=r.s;if(r.s<300){ledger('T16: guided tree '+X.tree+' DELETED (AI ai_inactive, tree not needed now)');delete X.tree;fs.writeFileSync(IF,JSON.stringify(X,null,1))}}
o.trees=arr((await O('GET',`/desk/help-center/guided/trees?help_center_id=${HCW}`)).j?.data).map(t=>t.id.slice(0,8)+' w='+(t.widget_id||'null').slice(0,8));
const g=await guest();o.assistant=(await V(g,'GET','guided/assistant?fresh=1')).t.slice(0,200);return o;
