await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records/new?layout=40c084f2-f062-45d5-ac70-132a7597fac0'); await sleep(5000);
const h = await page.locator('[data-rule-field="related_to"]').first().evaluate(e => e.outerHTML.replace(/class="[^"]{40,}"/g, 'class="…"').replace(/<svg.*?<\/svg>/g, '<svg/>'));
const b = await page.getByRole('button', { name: 'Save', exact: true }).count();
return h.slice(0, 2500) + '\nsave buttons ' + b;
