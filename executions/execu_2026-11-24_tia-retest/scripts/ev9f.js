// 9 Dec Tia retest evidence: node ev9.js [ticket] -> card (apicard.js) + annotated image (annotate.js)
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');const S=path.join(__dirname,'specs9');
const T=require('./ev9f-data.js');const PL=require('../out/tia-plane-all.json');const only=process.argv[2];
for(const [t,c] of Object.entries(T)){if(only&&only!==t)continue;const tk=PL.tia.find(x=>x.sequence_id===+t);
 const host=/desk/.test(c.env)&&!/crm/.test(c.env)?'staging-desk.taviportal.com':'staging-crm.taviportal.com';
 const cs={out:'card9f-'+t+'.png',title:c.cardTitle||('NDC-'+t+' · what was sent and what came back (tokens omitted)'),host,date:'9 Dec 2026',who:c.env.split(' · ').pop(),rows:c.card};
 fs.writeFileSync(path.join(S,'card-'+t+'.json'),JSON.stringify(cs));const o=execFileSync('node',[path.join(__dirname,'apicard.js'),path.join(S,'card-'+t+'.json')]).toString();const boxes=JSON.parse(o.slice(o.indexOf('[')));
 const bottom=Math.min(900,boxes[boxes.length-1][3]+20);
 const panels=[{img:'card9f-'+t+'.png',caption:'Requests and responses',crop:[0,0,1600,bottom],full:true,boxes:boxes.map((b,i)=>({b,n:i+1,kind:c.card[i][3]==='bad'?'FAIL':c.card[i][3]==='info'?'INFO':'PASS'}))},...(c.ui||[])];
 const spec={out:'NDC-'+t+'-retest-'+c.verdict+'.png',ticket:'NDC-'+t,priority:tk.priority,title:tk.name,verdict:c.verdict,date:'9 Dec 2026',env:c.env,panels,rows:c.rows};
 fs.writeFileSync(path.join(S,'NDC-'+t+'.json'),JSON.stringify(spec));console.log(execFileSync('node',[path.join(__dirname,'annotate.js'),path.join(S,'NDC-'+t+'.json')]).toString().trim());}
