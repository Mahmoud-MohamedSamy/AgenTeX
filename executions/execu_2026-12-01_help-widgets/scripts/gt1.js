const O=P('owner');const o={};
const l=await O('GET',`/desk/help-center/guided/trees?help_center_id=${HC}`);o.trees=arr(l.j?.data).map(t=>({id:t.id,widget:t.widget_id,dept:t.department_id,rev:t.revision,pub:t.published_version,chg:t.has_changes}));
const h=(await O('GET',`/help-centers/${HC}`)).j?.data;fs.writeFileSync(RUN+'/out/hc-before-guided.json',JSON.stringify(h,null,1));
const find=(x,p='')=>{const r=[];if(x&&typeof x==='object')for(const k of Object.keys(x)){const q=p+'.'+k;if(/guid|assist|ai/i.test(k))r.push(q+'='+JSON.stringify(x[k]).slice(0,300));r.push(...find(x[k],q))}return r};
o.hcGuided=find(h);
const w=await O('GET',`/help-centers/${HC}/widgets`);o.widgets=arr(w.j?.data).map(x=>({id:x.id,name:x.name,dept:x.department_id,enabled:x.enabled??x.is_enabled,guided:x.config?.guided,mods:x.config?.modules&&Object.keys(x.config.modules)}));
return o;
