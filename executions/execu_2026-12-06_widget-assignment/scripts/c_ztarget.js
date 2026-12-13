const fr=page.frames().find(f=>/ShowHomePage/.test(f.url()));const o={};
await fr.locator('#ruleName').fill(RNAME);await sleep(800);await fr.locator('input[type=button][value="Add target"]').click({timeout:15000});await sleep(7000);
