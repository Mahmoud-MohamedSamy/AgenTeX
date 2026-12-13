// node c_zrun.js <script.js>  — headed Edge with scratchpad zhwa/zadmin.json state; script gets page, ctx, shot, sleep, fs, RUN, save state after
const fs=require('fs'),path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const RUN=path.resolve(__dirname,'..');
const ST=process.env.ZST||'C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhwa/zadmin.json';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({headless:false,channel:'msedge'});const ctx=await b.newContext({storageState:ST,viewport:{width:1440,height:900}});const page=await ctx.newPage();
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));const shot=async n=>{const f=path.join(RUN,'evidence/Z',n+'.png');fs.mkdirSync(path.dirname(f),{recursive:true});await page.screenshot({path:f});return f};
 const mask=s=>String(s).replace(/[\w.+-]+@[\w.-]+/g,'<e>');const ledger=l=>fs.appendFileSync(path.join(RUN,'ledger.md'),`- ${new Date().toISOString().slice(0,19)} LANE C ZOHO: ${l}\n`);
 try{const AF=Object.getPrototypeOf(async()=>{}).constructor;const out=await new AF('page','ctx','shot','sleep','fs','RUN','mask','ledger',fs.readFileSync(process.argv[2],'utf8'))(page,ctx,shot,sleep,fs,RUN,mask,ledger);console.log(mask(JSON.stringify(out,null,1)))}
 catch(e){console.error('ERR',mask(e.message.split('\n')[0]));await shot('_err-'+Date.now()).catch(()=>{})}finally{if(!process.env.NOSAVE)await ctx.storageState({path:ST}).catch(()=>{});await b.close()}})();
