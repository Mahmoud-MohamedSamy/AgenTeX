eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
return await setActive(AR.UI01b, process.env.AR_ON === '1');
