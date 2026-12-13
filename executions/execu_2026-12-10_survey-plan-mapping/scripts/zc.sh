# usage: zc.sh <name> <js-actions>  -> runs actions in session zsv, then saves screenshot + text
cd "D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-10_survey-plan-mapping"
playwright-cli -s=zsv run-code "async page => { const T=async(t,n=0)=>{const b=await page.getByText(t,{exact:true}).nth(n).boundingBox(); if(b) await page.mouse.click(b.x+b.width/2,b.y+b.height/2); else throw new Error('nobox '+t); await page.waitForTimeout(5000)}; const XY=async(x,y)=>{await page.mouse.click(x,y);await page.waitForTimeout(4000)}; $2 }" 2>&1 | grep -E '^### Error' -A2 | head -3
playwright-cli -s=zsv screenshot --filename=shots/$1.png >/dev/null 2>&1
playwright-cli -s=zsv eval "location.hash+'\n'+document.body.innerText.replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n')" --raw > shots/$1.txt 2>&1
echo "== $1"
