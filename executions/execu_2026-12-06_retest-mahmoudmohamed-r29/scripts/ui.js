// node ui.js <script.js> [crm|desk]  Headless Edge on the owner API session (cookies from the scratchpad token store, written back after). Never prints tokens.
const path=require('path'),fs=require('fs');
const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const RUN=P+'/executions/execu_2026-12-06_retest-mahmoudmohamed-r29';
const STORE='C:/Users/Dell/AppData/Local/Temp/claude/s/529325897430/scratchpad/tok-'+(process.env.WHO||'ndc-staging-owner').replace(/[^a-z0-9]/gi,'_')+'.json';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const [file,app]=process.argv.slice(2);const H='https://staging-'+(app||'crm')+'.taviportal.com';
const made=JSON.parse(fs.readFileSync(RUN+'/scripts/made.json','utf8'));
const red=s=>String(s).replace(/eyJ[A-Za-z0-9._-]{20,}/g,'<jwt>');
(async()=>{const tok=JSON.parse(fs.readFileSync(STORE,'utf8'));
 const b=await chromium.launch({headless:true,channel:'msedge'});
 const ck=(n,v)=>({name:n,value:v,domain:'.taviportal.com',path:'/api',httpOnly:true,secure:true,sameSite:'Lax',expires:Math.floor(Date.now()/1000)+86400});
 const ctx=await b.newContext({viewport:{width:1600,height:900}});await ctx.addCookies([ck('aw_staging_s_access',tok.a),ck('aw_staging_s_refresh',tok.r)]);
 await ctx.addInitScript(([a,r,t])=>{try{if(!sessionStorage.getItem('aw_tab_access_token')){sessionStorage.setItem('aw_tab_access_token',a);sessionStorage.setItem('aw_tab_refresh_token',r);sessionStorage.setItem('aw_tab_tenant_id',t);}localStorage.setItem('aw_auth_tenant_id',t);}catch(e){}},[tok.a,tok.r,'a7a7a7a7-0000-0000-0000-000000000004']);
 const page=await ctx.newPage();page.setDefaultNavigationTimeout(150000);page.setDefaultTimeout(30000);
 const log=(...a)=>console.log(red(a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')));
 const sleep=ms=>page.waitForTimeout(ms);
 const shot=async(n,o={})=>{const p=path.join(RUN,'screenshots/raw',n+'.png');await page.screenshot({path:p,...o});log('shot',n);return p;};
 const text=async(sel='body')=>(await page.innerText(sel).catch(()=>'')).replace(/[ \t]+/g,' ');
 const sync=async()=>{const c=await ctx.cookies();const a=c.find(x=>x.name==='aw_staging_s_access'),r=c.find(x=>x.name==='aw_staging_s_refresh');if(a&&r&&(a.value!==tok.a||r.value!==tok.r)){fs.writeFileSync(STORE,JSON.stringify({...tok,a:a.value,r:r.value,at:Date.now()}));log('session rotated, store updated');}};
 setTimeout(async()=>{log('WATCHDOG 300 s');await shot('_watchdog').catch(()=>{});await sync().catch(()=>{});await b.close().catch(()=>{});process.exit(3);},300000).unref();
 try{const AF=Object.getPrototypeOf(async function(){}).constructor;
  const _r=await new AF('page','ctx','H','sleep','shot','text','log','made','fs','RUN',fs.readFileSync(file,'utf8'))(page,ctx,H,sleep,shot,text,log,made,fs,RUN);if(_r!==undefined)log(JSON.stringify(_r,null,1));
 }catch(e){log('ERR',e.message.split('\n')[0]);await shot('_error').catch(()=>{});process.exitCode=1;}
 await sync();await b.close();})();
