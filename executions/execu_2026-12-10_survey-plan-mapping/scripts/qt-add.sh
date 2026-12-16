# usage: qt-add.sh "<left panel type text>" "<question text>" [nth]
# Opens the type from the left panel (only if no editor drawer is open), fills question text + empty textareas, saves.
cd "D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-10_survey-plan-mapping"
N=${3:-0}
o=$(playwright-cli -s=zsv run-code "async page => { if(await page.locator('[contenteditable=true]:visible').count()) return 'BUSY'; const l=page.locator('text=\"$1\"'); await l.nth($N).scrollIntoViewIfNeeded(); await l.nth($N).click(); await page.waitForTimeout(3500); return (await page.locator('[contenteditable=true]:visible').count()) ? 'OPENED' : 'NOTOPEN' }" 2>&1 | grep -A1 -E '### (Result|Error)' | tail -1)
echo "open: $o"
case "$o" in *OPENED*) ;; *) echo "stop: drawer not opened cleanly"; exit 1;; esac
code=$(sed "s|__Q__|$2|" scripts/qt-fill.js)
playwright-cli -s=zsv run-code "$code" 2>&1 | grep -A1 -E '### (Result|Error)' | tail -1
