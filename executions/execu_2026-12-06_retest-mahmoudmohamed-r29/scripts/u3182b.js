await page.goto(H+'/settings');await sleep(5000);
const links=await page.$$eval('a[href*="/settings/"]',as=>as.map(a=>a.getAttribute('href')).filter(h=>/approv|review|workflow|assign|action/i.test(h)));log([...new Set(links)]);
