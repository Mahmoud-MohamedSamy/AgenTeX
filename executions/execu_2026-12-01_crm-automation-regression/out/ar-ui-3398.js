const o = {};
for (const [tag, id, name] of [['inactive-rule-no-owner', 'e304c768-d1d0-4b13-9fe0-105c01131711', 'QA REG AR rr1032 P3 off'], ['leave-unassigned-no-owner', '096f6281-ecfe-453c-a2c2-d10de392d770', 'QA REG AR P7 rr1032 miss'], ['deleted-rule-no-owner', '2f6248e8-0146-4222-a433-dfb6d13cb2ba', 'QA REG AR rr1032 deleted'], ['webform-owner-set', '98793ea8-120c-4a22-8862-647e3c0165e6', 'QA REG AR UI01b web rr1032']]) {
  await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + id);
  await page.getByText(name).first().waitFor({ timeout: 60000 }).catch(() => {}); await sleep(3000);
  const t = await text(); const k = t.indexOf('Lead Owner'); o[tag] = t.slice(k, k + 40).replace(/\n+/g, ' | ');
  await page.screenshot({ path: require('path').join(process.cwd(), 'evidence', 'plane', 'retest-NDC-3398-' + tag + '.png') });
}
return o;
