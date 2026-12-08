module.exports = [
  { file: 'ios-3074-default-layout.png',
    title: 'NDC-3074 retest (iOS, 7 Dec 2026): Leads opens on the Standard layout',
    sub: 'Modules › Leads. Before the fix the app opened the newest layout with "No records yet".',
    panels: [
      { img: 'ios3074/frames/f0000.png', cap: '1. Modules › Leads', boxes: [[62, 680, 180, 100, 'ok']] },
      { img: 'ios3074/frames/f0020.png', cap: '2. Leads opens with Layout: Standard and its records', boxes: [[62, 240, 160, 50, 'ok'], [62, 300, 380, 85, 'ok']] },
      { img: 'ios3074/frames/f0032.png', cap: '3. Layout picker: Standard selected (Copy of Standard also listed)', boxes: [[52, 782, 400, 62, "ok"]] },
    ] },
];
