const r={};const E=RUN+'/evidence/sec';const T=JSON.parse(fs.readFileSync(RUN+'/out/sec-temp.json','utf8')).id;const U='/settings/self-service/help-widgets/'+T+'?tab=security';
await go(U);if(/login/.test(page.url())){await signIn();await go(U)}for(let i=0;i<15;i++){if(await page.getByText('Recent refused sign-ins').count())break;await sleep(2000)}
const rows=async()=>(await text()).split('\n').filter(l=>/malformed|Malformed|Token|token|signature|expired|Expired|refused/i.test(l)).length;
r.c35_ui=(await text()).match(/Recent refused sign-ins[\s\S]{0,400}/)?.[0].replace(/\n+/g,' | ').slice(0,400);r.rowsBefore=await rows();await page.screenshot({path:E+'/c35-36-refused-list.png',fullPage:true});
fs.writeFileSync(RUN+'/out/sec-c37-ready.json','1');await sleep(25000);r.rowsAfter25s=await rows();r.firstLineAfter=(await text()).match(/Recent refused sign-ins[\s\S]{0,250}/)?.[0].replace(/\n+/g,' | ');
// c33 text on a change before generating
await page.getByText('Help Center accounts').first().click();await sleep(500);await page.getByText('Your site signs them in (JWT)').click();await sleep(800);r.c33=(await text()).match(/Save your changes before you generate[^\n]*/)?.[0];
const gen=page.getByRole('button',{name:/Generate|Rotate/}).first();r.c33_btnDisabled=await gen.isDisabled().catch(()=>'n/a');
await page.getByRole('button',{name:'Discard'}).click().catch(()=>{});return r;
