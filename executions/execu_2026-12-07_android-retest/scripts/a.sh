#!/usr/bin/env bash
# adb helpers for the Android retest. Source it: . a.sh
# shot NAME      -> shots/NAME.png (full res) ; small copy shots/NAME.s.png is made by shrink.js when needed
# ui             -> dumps the UI tree to shots/ui.xml and prints "text|desc|bounds" lines
# tapt TEXT [n]  -> taps the n-th (default 1) node whose text or content-desc equals TEXT
# tapc TEXT [n]  -> same, but "contains"
# tap X Y, swipe X1 Y1 X2 Y2 [ms], type TEXT (4 chars at a time), key CODE, back
export MSYS_NO_PATHCONV=1
ADB=/c/Users/Dell/AppData/Local/Android/Sdk/platform-tools/adb.exe
RUN="D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-07_android-retest"
PKG=software.anyware.zivo.crm
shot() { $ADB exec-out screencap -p > "$RUN/shots/$1.png"; echo "shot $1"; }
ui() { $ADB shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; $ADB pull /sdcard/ui.xml "$RUN/shots/ui.xml" >/dev/null 2>&1;
  node -e '
    const x=require("fs").readFileSync(process.argv[1],"utf8");
    for (const m of x.matchAll(/<node [^>]*>/g)) { const n=m[0];
      const g=k=>{const r=n.match(new RegExp(" "+k+"=\"([^\"]*)\""));return r?r[1]:""};
      const isEdit=/EditText/.test(g("class"));
      const t=isEdit&&g("text")?"<typed text, "+g("text").length+" chars>":g("text"),d=g("content-desc"),r=g("resource-id"),c=g("clickable"),e=g("password");
      if(t||d) console.log((t||"")+" | "+(d||"")+" | "+g("bounds")+(c==="true"?" | click":"")+(r?" | "+r:""));
    }' "$RUN/shots/ui.xml"; }
_find() { node -e '
    const [f,want,mode,nth]=process.argv.slice(1); const x=require("fs").readFileSync(f,"utf8"); let k=0;
    for (const m of x.matchAll(/<node [^>]*>/g)) { const n=m[0];
      const g=a=>{const r=n.match(new RegExp(" "+a+"=\"([^\"]*)\""));return r?r[1]:""};
      const hit=s=>mode==="eq"?s===want:s.includes(want);
      if (hit(g("text"))||hit(g("content-desc"))) { if(++k==Number(nth||1)){ const b=g("bounds").match(/\d+/g).map(Number);
        console.log(Math.round((b[0]+b[2])/2)+" "+Math.round((b[1]+b[3])/2)); process.exit(0);} } }
    process.exit(1);' "$RUN/shots/ui.xml" "$1" "$2" "$3"; }
tapt() { ui >/dev/null; local p; p=$(_find "$1" eq "$2") || { echo "NOT FOUND: $1"; return 1; }; $ADB shell input tap $p; echo "tap '$1' @ $p"; }
tapc() { ui >/dev/null; local p; p=$(_find "$1" has "$2") || { echo "NOT FOUND: $1"; return 1; }; $ADB shell input tap $p; echo "tap ~'$1' @ $p"; }
tap() { $ADB shell input tap $1 $2; }
swipe() { $ADB shell input swipe $1 $2 $3 $4 ${5:-400}; }
up() { swipe 540 1700 540 700 500; }      # scroll content up (see lower)
down() { swipe 540 700 540 1700 500; }    # scroll content down (see upper)
key() { $ADB shell input keyevent $1; }
back() { key 4; }
type() { local s="$1" i; for ((i=0;i<${#s};i+=4)); do local c="${s:i:4}"; c="${c// /%s}"; $ADB shell input text "'$c'"; done; }
clearfield() { $ADB shell input keyevent KEYCODE_MOVE_END; for i in $(seq 1 ${1:-40}); do $ADB shell input keyevent 67; done; }
app() { $ADB shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; }
# delrec "Record title" : record list must be on screen; deletes via More actions > Delete record > DELETE
delrec() { tapt "$1" >/dev/null || return 1; sleep 7; tapt "More actions" >/dev/null; sleep 3; tapt "Delete record" >/dev/null; sleep 3; tapt DELETE >/dev/null; sleep 7; if ui | grep -q "^$1 |"; then echo "STILL LISTED: $1"; else echo "deleted: $1"; fi; }
# gomod "Module" : from anywhere, go to Modules home and open a module tile
gomod() { tapt Home >/dev/null 2>&1; sleep 3; for i in 1 2 3 4 5; do ui | grep -q "^ | $1 |" && break; tapt "Navigate up" >/dev/null 2>&1; sleep 3; done; for i in 1 2 3 4 5 6; do tapt "$1" >/dev/null 2>&1 && break; up; sleep 2; done; sleep 6; }
