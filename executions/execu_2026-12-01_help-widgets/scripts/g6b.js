eval(fs.readFileSync(path.join(RUN,'scripts/pub.js'),'utf8').replace(/^const /gm,'var ').replace(/^(async )?function (\w+)/gm,(m,a,n)=>'var '+n+'='+(a||'')+'function '));
const WT=S('ndc-staging-owner');const o={};const s=await wtSignIn(WT);o.account=JSON.stringify(s.account);
const me=await hcApi(s,'GET','me',undefined,s.origin);o.me_company_tickets=me.j?.data?.company_tickets;
const c=await hcApi(s,'GET','tickets?tab=colleagues&status=all',undefined,s.origin);o.colleagues=c.s+' total='+c.j?.data?.total+' counts='+JSON.stringify(c.j?.data?.counts);
// QA widget control: org_admin true via own JWT
const SEC=JSON.parse(fs.readFileSync(FR+'/qa-secret.json','utf8')).cur;const q=await signIn(KEYS.qa,{sub:'qa-admin-1',email:'qa.hw.admin1@example.com',org_admin:true},SEC);o.qaAdmin=JSON.stringify(q.account);
const qc=await hcApi(q,'GET','tickets?tab=colleagues&status=all');o.qaAdminColleagues=qc.s+' total='+qc.j?.data?.total;
return o;
