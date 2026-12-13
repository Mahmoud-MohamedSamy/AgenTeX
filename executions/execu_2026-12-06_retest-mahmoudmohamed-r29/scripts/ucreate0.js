await page.goto(H+'/');await sleep(6000);const hrefs=await page.$$eval('a[href]',as=>as.map(a=>a.getAttribute('href')).filter(h=>/module|record|leads|qa_rt29|tasks/i.test(h)).slice(0,15));log(hrefs);
