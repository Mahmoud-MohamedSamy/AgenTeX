const out={};const M='9f189148-feb5-4d70-b1e8-5bd8de533d04',LID='231ec35f-875c-4380-83f2-46d4d630d1df';
await page.goto(H+`/settings/modules-and-fields/${M}/layouts/${LID}`,{waitUntil:'domcontentloaded'});for(let i=0;i<40;i++){await sleep(2000);if(/Lookup B/.test(await text()))break;}await sleep(2500);
await page.addStyleTag({content:'[class*="fixed"][class*="bottom"]{pointer-events:none!important;opacity:.3!important}'}).catch(()=>{});
const t0=await text();out.pageWarn=(t0.match(/.{0,120}(already filled|overlap|conflict|more than one lookup|filled by).{0,160}/gi)||[]).slice(0,5);
await shot('3383-builder',{fullPage:true});
// open Lookup B properties via its ⋯ in main
const lab=page.locator('main').getByText('Lookup B',{exact:true}).first();out.onLayout=await lab.count();
if(out.onLayout){const row=lab.locator('xpath=ancestor::div[.//button][1]');await lab.hover();await sleep(500);const bb=await lab.boundingBox();out.bb=bb;
 const btns=row.locator('button');out.nbtn=await btns.count();
 // the ⋯ button sits right of the field input; click by coordinates relative to label row
 await page.mouse.click(bb.x+535,bb.y+bb.height/2);await sleep(1200);out.menu=await page.locator('[role=menuitem]').allInnerTexts().catch(()=>[]);
 const ep=page.getByText('Edit Properties',{exact:true});if(await ep.count()){await ep.click();await sleep(1800);await page.getByRole('tab',{name:'ADVANCED'}).click().catch(()=>page.getByText('ADVANCED',{exact:true}).click());await sleep(2000);
  const t=await text();const i=t.indexOf('Field Properties');out.panel=t.slice(i,i+1600).replace(/\n+/g,' | ');await shot('3383-lookupB-advanced');}}
return out;
