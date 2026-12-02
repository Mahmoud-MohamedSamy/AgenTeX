eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const base=`/help-centers/${HC}/widgets`;
const before=(await O('GET',`${base}/${S2.W}`)).j.data;
o.disable=(await O('POST',`${base}/${S2.W}/disable`)).s;
o.inactiveList=arr((await O('GET',base+'?state=inactive')).j?.data).map(w=>w.name);
const s=await wsession(QA2.key,O2);o.sessionWhileDisabled=s.s+' '+s.t.slice(0,150);
const ld=await fetch(QA2.snippet.match(/src="([^"]+)"/)[1]);o.loaderWhileDisabled=ld.status;
fs.writeFileSync(RUN+'/out/a16-state.json',JSON.stringify({disabled:true}));
return o;
