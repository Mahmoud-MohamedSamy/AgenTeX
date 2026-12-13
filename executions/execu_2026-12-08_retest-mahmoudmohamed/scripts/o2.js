// opens the signed-in staging Omnichannel console, borrows its auth headers, runs a step file with (p,api,log,L,SS,sleep). node o2.js <file>
const {open,SS,red}=require('./uihelp');const fs=require('fs'),path=require('path'),os=require('os');
const L=s=>fs.appendFileSync(path.resolve(__dirname,'../ledger.md'),`- ${new Date().toISOString().slice(0,19)} ${s}\n`);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const em=s=>String(s).replace(/[\w.+-]+@[\w.-]+\.\w+/g,'<email>');
const log=(...a)=>console.log(em(red(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '))));
(async()=>{const {b,ctx,p,errs}=await open(process.env.ACCT||'ndc-staging-owner',{headless:!process.env.HEADED});let H=null;
p.on('request',r=>{const u=r.url();if(/taviportal\.com\/api\/v1\//.test(u)&&!/\/iam\/auth/.test(u)){const h=r.headers();if(h.authorization)H={authorization:h.authorization,'x-tenant-id':h['x-tenant-id'],'x-app-key':h['x-app-key']||'omnichannel'}}});
await p.goto('https://staging-omnichannel.taviportal.com/'+(process.env.PAGE||'chats'),{waitUntil:'domcontentloaded',timeout:90000});
for(let i=0;i<30&&!H;i++)await sleep(1000);if(!H){await p.screenshot({path:SS+'o2-noauth.png'});throw new Error('no auth header (signed out?) url='+p.url())}
const api=async(m,pp,body)=>{const r=await fetch('https://staging-omnichannel.taviportal.com/api/v1'+pp,{method:m,headers:{...H,'content-type':'application/json'},body:body!==undefined?JSON.stringify(body):undefined});const t=await r.text();let j=null;try{j=JSON.parse(t)}catch{}return{s:r.status,j,t:t.slice(0,4000)}};
await sleep(5000);
const AF=Object.getPrototypeOf(async function(){}).constructor;const out=await new AF('p','api','log','L','SS','sleep','ctx','fs','path','em','require','__dirname',fs.readFileSync(process.argv[2],'utf8'))(p,api,log,L,SS,sleep,ctx,fs,path,em,require,__dirname);
if(out!==undefined)log(out);await ctx.storageState({path:path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-'+(process.env.ACCT||'ndc-staging-owner')+'.json')});await b.close()})().catch(e=>{console.error('ERR',red(e.message.split('\n')[0]));process.exit(1)});
