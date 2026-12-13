(async()=>{const {client,sleep,arr,err,fs}=require('./lib.js');const E=process.env.E;const A=client('ndc-staging-owner');
const rec=(id,v,f)=>{console.log([id,v,f].join(' | '));fs.appendFileSync(E+'/results.tsv',[id,v,f].join('\t')+'\n');};const led=t=>fs.appendFileSync(E+'/ledger.md',t+'\n');
const X=s=>String(s).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>');const ids=JSON.parse(fs.readFileSync(E+'/out/ids.json'));
// unavailable workflow + delete
const g=await A('POST','/iam/groups',{name:'QA SR G Unav',members:[{kind:'user',id:ids.m1515}]});const gid=g.j.data.group_id;led('- group QA SR G Unav '+gid);
const u=await A('GET','/iam/groups/'+gid+'/usages');const d=await A('DELETE','/iam/groups/'+gid);if(d.s<300)led('  deleted');
const un=u.j&&u.j.data&&u.j.data.unavailable||[];
rec('D6 delete while workflow usage check unavailable',un.length&&d.s<300?'Fail':'Pass','usages unavailable='+JSON.stringify(un)+' delete '+d.s+' '+err(d));
// audit events
const since=new Date(Date.now()-4*3600e3).toISOString();
for(const q of ['?entity_type=user_group&per_page=100','?per_page=200','?entity_types=user_group&page_size=100']){const au=await A('GET','/audit/events'+q);if(au.s!==200){rec('A10 audit '+q,'info',au.s+' '+X(au.t.slice(0,150)));continue;}
 const it=arr(au.j.data&&(au.j.data.items||au.j.data.events)||au.j.data);rec('A10 audit keys','info',Object.keys(it[0]||{}).join(','));
 const qa=it.filter(x=>/QA SR/.test(JSON.stringify(x)));rec('A10 audit QA SR events '+q,'info','total='+it.length+' qa='+qa.length+' '+X(JSON.stringify(qa.slice(0,12).map(x=>[x.entity_type||x.entityType,x.action||x.event_type||x.operation,(x.entity_name||x.entityName||x.summary||'').slice(0,40)].join('/')))));
 const sh=it.filter(x=>/shar|visib/i.test((x.entity_type||'')+(x.action||'')+(x.event_type||'')));rec('A10 audit sharing events '+q,'info','n='+sh.length+' '+X(JSON.stringify(sh.slice(0,8).map(x=>[x.entity_type,x.action||x.event_type,(x.entity_name||'').slice(0,40)].join('/')))));break;}
const fc=await A('GET','/audit/events/facets');rec('A10 audit facets','info',fc.s+' '+X(JSON.stringify(fc.j&&fc.j.data)).slice(0,800));
console.log('DONE');})().catch(e=>{console.error('ERR',e.stack);process.exit(1)});
