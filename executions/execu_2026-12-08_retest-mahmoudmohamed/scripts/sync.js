// node sync.js toUI|toAPI — keep the staging API token store and the browser cookie state on the same session
const fs=require('fs');const A='C:/Users/Dell/AppData/Local/Temp/qa-tavi-tokens/r30-S-ndc_staging_owner.json',U='C:/Users/Dell/AppData/Local/Temp/qa-tavi-tokens/r30-ui-ndc-staging-owner.json';
const a=JSON.parse(fs.readFileSync(A,'utf8')),u=JSON.parse(fs.readFileSync(U,'utf8'));const exp=Math.floor(Date.now()/1000)+14*86400;
const get=n=>{let c=u.cookies.find(c=>c.name===n);if(!c){c={name:n,value:'',domain:'.taviportal.com',path:'/',expires:exp,httpOnly:false,secure:true,sameSite:'Lax'};u.cookies.push(c)}return c};
const ca=get('aw_staging_access_token'),cr=get('aw_staging_refresh_token');
if(process.argv[2]==='toUI'){ca.value=a.a;cr.value=a.r;fs.writeFileSync(U,JSON.stringify(u))}else if(ca.value&&cr.value){a.a=ca.value;a.r=cr.value;a.at=Date.now();fs.writeFileSync(A,JSON.stringify(a))}else{console.log('UI state has no session; API store kept');process.exit(0)}console.log('synced',process.argv[2]);
