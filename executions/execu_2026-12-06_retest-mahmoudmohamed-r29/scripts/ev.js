// r29 evidence: node ev.js [ticket]  -> card (apicard.js) + annotated image (annotate.js) per ticket
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');const S=path.join(__dirname,'specs');fs.mkdirSync(S,{recursive:true});
const CRM='staging-crm.taviportal.com · NDC-Staging · owner · Edge + API',DESK='staging-desk.taviportal.com · NDC-Staging · owner · Edge + API',BOTH='staging-crm + staging-desk.taviportal.com · NDC-Staging · owner · Edge + API';
const T=require('./ev-data.js');
const only=process.argv[2];
for(const [t,c] of Object.entries(T)){if(only&&only!==t)continue;
 const panels=[];
 if(c.card){const cs={out:'card-'+t+'.png',title:'NDC-'+t+' · '+c.cardTitle,host:c.host||'staging-crm.taviportal.com',date:'6 Dec 2026',rows:c.card};
  fs.writeFileSync(path.join(S,'card-'+t+'.json'),JSON.stringify(cs,null,1));const o=execFileSync('node',[path.join(__dirname,'apicard.js'),path.join(S,'card-'+t+'.json')]).toString();const boxes=JSON.parse(o.slice(o.indexOf('[')));
  const bottom=Math.min(900,boxes[boxes.length-1][3]+20);
  panels.push({img:'card-'+t+'.png',caption:'Requests and responses (tokens omitted)',crop:[0,0,1600,bottom],full:true,boxes:boxes.map((b,i)=>({b,n:i+1,kind:c.card[i][3]==='bad'?'FAIL':c.card[i][3]==='info'?'INFO':undefined}))});}
 for(const u of (c.ui||[]))panels.push(u);
 const spec={out:'NDC-'+t+'-retest-'+c.verdict+'.png',ticket:'NDC-'+t,title:c.title,verdict:c.verdict,date:'6 Dec 2026',env:c.env,panels,rows:c.rows};
 fs.writeFileSync(path.join(S,'NDC-'+t+'.json'),JSON.stringify(spec,null,1));
 console.log(execFileSync('node',[path.join(__dirname,'annotate.js'),path.join(S,'NDC-'+t+'.json')]).toString().trim());}
