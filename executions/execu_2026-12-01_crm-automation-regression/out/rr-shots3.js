const mark = async (re, label) => page.evaluate(([src, label]) => { const re = new RegExp(src); let best = null; for (const el of document.querySelectorAll('tr')) { if (!el.offsetParent) continue; const t = el.innerText || ''; if (re.test(t)) { best = el; break; } } if (best) { best.style.outline = '3px solid #16a34a'; best.style.outlineOffset = '-2px'; best.scrollIntoView({ block: 'center' }); return best.innerText.replace(/\s+/g, ' ').slice(0, 140); } return null; }, [re.source, label]);
await page.goto('https://staging-desk.taviportal.com/settings/workflow-executions', { waitUntil: 'domcontentloaded' });
await page.getByText('Loading execution history…').first().waitFor({ state: 'hidden', timeout: 120000 }).catch(() => log('still loading'));
await sleep(3000);
log('row', await mark(/QA REG DK/, null));
await shot('../plane/retest-NDC-3401-desk-execution-history-rows');
return 'ok';
