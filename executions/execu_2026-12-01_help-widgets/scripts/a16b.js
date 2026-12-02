eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const O=P('owner');const o={};const S2=JSON.parse(fs.readFileSync(RUN+'/out/r2-setup.json','utf8'));const base=`/help-centers/${HC}/widgets`;
o.enable=(await O('POST',`${base}/${S2.W}/enable`)).s;const w=(await O('GET',`${base}/${S2.W}`)).j.data;o.kept={dept:w.department?.name,ns:w.identity_namespace,origins:w.allowed_origins,launcher:w.config.launcher_visible,ar:w.config.greetings.ar.welcome};
const s=await wsession(QA2.key,O2);o.sessionAfterEnable=s.s;return o;
