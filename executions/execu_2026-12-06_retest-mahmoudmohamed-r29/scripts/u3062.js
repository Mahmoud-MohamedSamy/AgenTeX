const out={};const TK='88e8ea44-1658-4df3-9930-d0902b91073d',LID='913b2c84-f235-404d-b563-c2cfa9566b6a';
page.on('request',r=>{if(r.method()==='POST'&&/\/records$/.test(r.url()))out.posted=(out.posted||0)+1;});
await page.goto(H+`/modules/${TK}/records/new?layout=${LID}`,{waitUntil:'domcontentloaded'});
for(let i=0;i<30;i++){if(await page.getByPlaceholder(/subject/i).count())break;await sleep(2000);}await sleep(2000);
await page.getByPlaceholder(/subject/i).first().fill('QA RT29 LR ui');await sleep(800);await page.keyboard.press('Enter');await sleep(500);await page.keyboard.press('Escape');await sleep(500);
const pick=async(label,val)=>{const id=await page.evaluate(lb=>{const l=[...document.querySelectorAll('label')].find(e=>e.textContent.replace(/[^A-Za-z ]/g,'').trim()===lb);return l&&l.htmlFor;},label);
 if(!id)throw new Error('label not found '+label);const p=await page.evaluate(id=>{let e=document.getElementById(id);if(!e){const l=document.querySelector('label[for="'+id+'"]');e=l.parentElement.parentElement;}let k=e;while(k&&(!k.offsetParent||k.getBoundingClientRect().width<60))k=k.parentElement;k.scrollIntoView({block:'center'});const r=k.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,tag:k.tagName};},id);await sleep(500);await page.mouse.click(p.x,p.y);await sleep(1200);
 const re=new RegExp('^'+val+'$','i');const o=page.getByRole('option',{name:re}).first();if(await o.count())await o.click();else await page.getByText(re).filter({visible:true}).last().click();await sleep(1500);};
await pick('Status','Open');await pick('Category','technical');
out.reqMsg1=/This field is required/.test(await text());
const cbl=page.getByText('Checkbox Mandatory by Technical',{exact:false}).filter({visible:true}).first();await cbl.evaluate(e=>e.scrollIntoView({block:'center'}));await sleep(500);await shot('3062-ui-required');
const lb=await cbl.boundingBox();const boxes=page.locator('input[type=checkbox], button[role=checkbox]').filter({visible:true});const n=await boxes.count();let best=null,bd=1e9;
for(let i=0;i<n;i++){const bb=await boxes.nth(i).boundingBox();if(!bb)continue;const d=Math.abs(bb.y-lb.y);if(d<bd){bd=d;best=boxes.nth(i);}}
await best.click();await sleep(700);out.afterTick=/This field is required/.test(await text());await best.click();await sleep(900);
out.checkedAfter=await best.evaluate(e=>e.checked??e.getAttribute('aria-checked'));out.reqMsg2=/This field is required/.test(await text());await shot('3062-ui-untick');
await page.getByRole('button',{name:'Save',exact:true}).click();await sleep(5000);out.urlAfter=page.url().replace(H,'');out.reqMsg3=/This field is required/.test(await text());await shot('3062-ui-after-save');
return out;
