eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));await sleep(+(process.env.W||0));return await opState();
