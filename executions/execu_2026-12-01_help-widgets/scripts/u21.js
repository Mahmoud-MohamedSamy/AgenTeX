const r={};await signIn();await go('/settings/self-service/help-widgets/8f4f83dc-9753-4c92-99ad-0c513987ccdd');await sleep(6000);
await page.locator('[role=tab]',{hasText:'Access'}).first().click();await sleep(3000);
const add=page.getByRole('button',{name:/Add workspace/i}).first();await add.scrollIntoViewIfNeeded();await sleep(500);await add.click();await sleep(1500);
const dlg=page.locator('[role=dialog]').first();r.dialog=(await dlg.innerText().catch(()=>'')).slice(0,400);const b=await dlg.boundingBox();r.box=b&&{x:Math.round(b.x),y:Math.round(b.y),w:Math.round(b.width),h:Math.round(b.height)};
const inp=dlg.locator('input').first();const ib=await inp.boundingBox();r.inputBox=ib&&{x:Math.round(ib.x),y:Math.round(ib.y),w:Math.round(ib.width),h:Math.round(ib.height)};
await page.screenshot({path:RUN+'/evidence/ann/raw-b11-add-workspace.png'});await page.keyboard.press('Escape');await sleep(800);r.closed=!(await page.locator('[role=dialog]').count());return r;
