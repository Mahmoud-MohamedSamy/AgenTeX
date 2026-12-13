const out={};await go('https://omnichannel.taviportal.com/chats');await sleep(9000);
await page.getByText('mahmoud.mahamed1515').first().click();await sleep(7000);await shot('X/x1-13-omni-chat');
out.t=(await text()).slice(0,1800).replace(/[\w.+-]+@[\w.-]+/g,'<email>');return out;
