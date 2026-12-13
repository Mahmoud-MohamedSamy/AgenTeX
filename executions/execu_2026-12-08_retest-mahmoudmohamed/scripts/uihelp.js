// shared helpers for in-app Help menu tests
const path=require('path'),fs=require('fs'),os=require('os');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));const RUN=path.resolve(__dirname,'..');const SS=RUN+'/screenshots/raw/';
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0';
const red=s=>String(s).replace(/eyJ[\w.-]{20,}/g,m=>'<jwt '+m.length+'>').replace(/("?(token|secret|password)"?\s*[:=]\s*"?)[^",&\s]+/gi,'$1<redacted>');
async function open(label,{width=1440,height=900,scheme='light',headless=true}={}){const b=await chromium.launch({channel:'msedge',headless});
 const ctx=await b.newContext({viewport:{width,height},colorScheme:scheme,userAgent:UA,storageState:path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-'+label+'.json')});
 const p=await ctx.newPage();const net=[];p.on('request',r=>{const u=r.url();if(/widget-token|help|embed|support/i.test(u)&&!/\.(png|svg|woff2?|css)(\?|$)/.test(u))net.push({m:r.method(),u:red(u).slice(0,160),t:Date.now()})});
 p.on('response',r=>{const u=r.url();if(/widget-token|sessions\/jwt|\/session$|submissions|uploads/.test(u)){const n=net.find(x=>x.u===red(u).slice(0,160)&&!x.s);if(n)n.s=r.status()}});
 const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(red(m.text()).slice(0,160))});p.on('pageerror',e=>errs.push('pageerror '+red(e.message).slice(0,160)));
 return {b,ctx,p,net,errs}}
async function helpButton(p){const c=[p.getByRole('button',{name:/^help$/i}),p.locator('button[aria-label*="Help" i]'),p.getByRole('button',{name:/help/i})];for(const l of c){if(await l.count())return l.first()}return null}
function widgetFrame(p){return p.frames().find(f=>/\/embed\/help\/app|help-widget|\/embed\//.test(f.url()))}
module.exports={open,helpButton,widgetFrame,SS,RUN,red,fs,path};
async function openHelp(p,host,{path='/'}={}){await p.goto(host+path,{waitUntil:'domcontentloaded',timeout:90000});for(let i=0;i<45;i++){await p.waitForTimeout(1000);if(await p.locator('button[aria-label="Help"],button[aria-label="Get help"]').count())break}await p.waitForTimeout(2000);
 for(let k=0;k<3;k++){const t=p.locator('[data-product-tour] button').filter({hasText:/skip|close|later|got it|not now/i});if(await t.count()){await t.first().click().catch(()=>{});await p.waitForTimeout(800)}else break}
 const h=p.locator('button[aria-label="Help"][aria-haspopup="menu"]').first();if(await h.count()){await h.click({timeout:10000});await p.waitForTimeout(700);const g=p.getByRole('menuitem',{name:/get help|مساعدة|help/i}).first();await g.click({timeout:10000})}
 else await p.locator('button[aria-label="Get help"]').first().click({timeout:10000});
 for(let i=0;i<30;i++){await p.waitForTimeout(500);const f=p.frames().find(x=>x.url().includes('/embed/help/app'));if(f){await p.waitForTimeout(4000);return f}}return null}
module.exports.openHelp=openHelp;

module.exports.saveState=async ctx=>{await ctx.storageState({path:path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-ndc-staging-owner.json')})};
