const s=S('ndc-staging-owner');const d=(await s('GET','/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/1414bb75-7bc6-41dc-93f4-ec0824cf7c21')).j.data;
fs.writeFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/212491373539/scratchpad/stgembed/snippet.txt',d.snippet);return {len:d.snippet.length,csp:JSON.stringify(d.csp).slice(0,300)};
