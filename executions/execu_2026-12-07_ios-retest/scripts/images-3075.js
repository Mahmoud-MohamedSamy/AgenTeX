module.exports = [
  { file: 'ios-3075-lookup-link-not-opening.png',
    title: 'NDC-3075 retest (iOS, 7 Dec 2026): record names now show, but the lookup link does not open the record',
    sub: 'Lead "Test Case", Edit Lead › Lookup field.',
    panels: [
      { img: 'ios3075/frames/f0100.png', cap: '1. Picker lists records by name (no "Untitled record")', boxes: [[52, 435, 395, 400, 'ok']] },
      { img: 'ios3075/frames/f0110.png', cap: '2. After picking, the field shows "Test" (no "not_submitted")', boxes: [[62, 435, 370, 62, 'ok']] },
      { img: 'ios3075/frames/f0250.png', cap: '3. Saved record shows Lookup "Test" as a link', boxes: [[62, 245, 110, 55, 'ok']] },
      { img: 'ios3075/frames/f0320.png', cap: '4. Tapping "Test" does nothing: the record stays open (0:23–0:33)', boxes: [[62, 240, 110, 55, 'bad']] },
    ] },
];
