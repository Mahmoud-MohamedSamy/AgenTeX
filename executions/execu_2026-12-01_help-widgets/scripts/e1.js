eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};
const s=await wtSignIn(WT);o.E1=s.st;o.account=JSON.stringify(s.account);o.modules=JSON.stringify(s.cfg?.modules||s.cfg?.config?.modules);
const kb=await hcApi(s,'GET','kb',undefined,s.origin);o.F1_categories=(kb.j?.data?.categories||[]).map(c=>c.name).join(', ');
const se=await hcApi(s,'GET','kb/search?q=password',undefined,s.origin);o.F2_password=arr(se.j?.data?.articles).map(a=>a.title).slice(0,6);
const se2=await hcApi(s,'GET','kb/search?q=vault',undefined,s.origin);o.F2_vault=arr(se2.j?.data?.articles).map(a=>a.title).slice(0,4);
const f=await hcApi(s,'GET','forms',undefined,s.origin);o.forms=JSON.stringify(f.j?.data).slice(0,300);
const tl=await hcApi(s,'GET','tickets?tab=mine&status=all',undefined,s.origin);o.myTickets=tl.s+' total='+tl.j?.data?.total+' counts='+JSON.stringify(tl.j?.data?.counts);
for(const og of ['https://staging-crm.taviportal.com','https://staging-omnichannel.taviportal.com','https://staging-analytics.taviportal.com','https://staging-archive.taviportal.com','https://evil.example.com']){const x=await wtSignIn(WT,og);o['E2_'+og.split('//')[1].split('.')[0]]=x.st}
return o;
