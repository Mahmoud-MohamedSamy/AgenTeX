await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records/new?layout=40c084f2-f062-45d5-ac70-132a7597fac0'); await sleep(5000);
const h = await page.evaluate(() => { const lab = [...document.querySelectorAll('label, span, div')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'Country');
  let p = lab; for (let i = 0; i < 3; i++) p = p.parentElement; return p.outerHTML.replace(/class="[^"]{60,}"/g, 'class="…"').slice(0, 2500); });
const s = await page.evaluate(() => { const lab = [...document.querySelectorAll('label, span, div')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'Subject');
  let p = lab; for (let i = 0; i < 3; i++) p = p.parentElement; return p.outerHTML.replace(/class="[^"]{60,}"/g, 'class="…"').slice(0, 1800); });
return h + '\n\n----\n' + s;
