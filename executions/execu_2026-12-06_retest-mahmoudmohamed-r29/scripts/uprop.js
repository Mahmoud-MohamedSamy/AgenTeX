// env: MOD, LAY, FIELD (label), TAG. Opens Field Properties > ADVANCED for FIELD (drags from Unused Fields if needed). No save.
const out={};const MOD=process.env.MOD,LAY=process.env.LAY,FL=process.env.FIELD,TAG=process.env.TAG;
await page.goto(H+`/settings/modules-and-fields/${MOD}/layouts/${LAY}`,{waitUntil:'domcontentloaded'});for(let i=0;i<40;i++){await sleep(2000);if(/Basic Information|Ticket Information|Information/.test(await text()))break;}await sleep(2500);
await page.addStyleTag({content:'[class*="fixed"][class*="bottom"]{pointer-events:none!important;opacity:.3!important}'}).catch(()=>{});
let lab=page.locator('main').getByText(FL,{exact:true}).first();out.onLayout=await lab.count();
if(!out.onLayout){await page.getByText('Unused Fields',{exact:false}).first().click();await sleep(1500);const src=page.getByText(FL,{exact:true}).first();await src.scrollIntoViewIfNeeded();const sb=await src.boundingBox();const tb=await page.locator('main').getByText('Modified By',{exact:true}).first().boundingBox();
 await page.mouse.move(sb.x+20,sb.y+8);await page.mouse.down();for(let i=1;i<=25;i++){await page.mouse.move(sb.x+(tb.x+200-sb.x)*i/25,sb.y+(tb.y+10-sb.y)*i/25);await sleep(40);}await sleep(400);await page.mouse.up();await sleep(2500);
 lab=page.locator('main').getByText(FL,{exact:true}).first();out.dragged=await lab.count();}
await lab.evaluate(e=>e.scrollIntoView({block:'center'}));await sleep(800);await lab.hover();await sleep(600);const bb=await lab.boundingBox();
const tryOpen=async(dx)=>{await page.mouse.click(bb.x+dx,bb.y+bb.height/2);await sleep(1200);const ep=page.getByText('Edit Properties',{exact:true});if(await ep.count()){await ep.first().click();await sleep(1800);return true;}await page.keyboard.press('Escape');return false;};
let ok=false;for(const dx of [535,540,525,550,515])if(!ok)ok=await tryOpen(dx);out.opened=ok;
if(ok){await page.getByRole('tab',{name:'ADVANCED'}).click().catch(()=>page.getByText('ADVANCED',{exact:true}).click());await sleep(2000);
 const t=await text();const i=t.indexOf('Field Properties');out.panel=t.slice(i,i+900).replace(/\n+/g,' | ');
 out.stars=await page.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog], aside, [class*=drawer], [class*=panel]')].pop()||document;return [...d.querySelectorAll('button')].filter(b=>/default/i.test((b.getAttribute('aria-label')||'')+(b.title||''))).map(b=>(b.getAttribute('aria-label')||b.title)).slice(0,20);});
 await shot(TAG+'-advanced');
if(process.env.VAL){if(process.env.XY){const [x,y]=process.env.XY.split(',').map(Number);await page.mouse.click(x,y);}else{const vb=await page.getByText(process.env.VAL,{exact:true}).filter({visible:true}).last().boundingBox();await page.mouse.click(1553,vb.y+vb.height/2);}await sleep(800);await shot(TAG+'-starred');
 await page.getByRole('button',{name:'Apply'}).evaluate(b=>b.click());await sleep(1200);const seen=new Set();await page.getByRole('button',{name:'Save',exact:true}).evaluate(b=>b.click());for(let i=0;i<20;i++){await sleep(300);for(const x of await page.locator('[data-sonner-toast],[role=alert],[role=status]').allInnerTexts().catch(()=>[]))if(x.trim())seen.add(x.trim().slice(0,200));}out.saveMsgs=[...seen];await sleep(2000);await shot(TAG+'-saved');}}
else await shot(TAG+'-notopened');
return out;
