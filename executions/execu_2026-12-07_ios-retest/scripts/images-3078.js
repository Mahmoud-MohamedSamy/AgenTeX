module.exports = [
  { file: 'ios-3078-file-image-fields.png',
    title: 'NDC-3078 retest (iOS, 7 Dec 2026): File and Image fields can be opened',
    sub: 'Lead "Test Case", Documents section. Frequent Flyer = File field, Image = Image field.',
    panels: [
      { img: 'ios3078b/frames/f0220.png', cap: '1. Edit Lead: both fields show name, size and × after upload', boxes: [[62, 405, 380, 72, 'ok'], [62, 500, 380, 72, 'ok']] },
      { img: 'ios3078c/frames/f0070.png', cap: '2. Record: file is a link with icon and size; image shows a thumbnail', boxes: [[62, 570, 370, 88, 'ok'], [62, 668, 115, 105, 'ok']] },
      { img: 'ios3078c/frames/f0090.png', cap: '3. Tap the thumbnail: full-screen image preview', boxes: [] },
      { img: 'ios3078c/frames/f0130.png', cap: '4. Tap the file: it opens in the browser ("test text file")', boxes: [] },
    ] },
  { file: 'ios-3078-attachments.png',
    title: 'NDC-3078 retest (iOS, 7 Dec 2026): record Attachments list can be opened',
    sub: 'Uploads from Files, Photos and Camera on lead "Test Case".',
    panels: [
      { img: 'ios3078/frames/f0700.png', cap: '1. Three attachments shown as links with icons and sizes', boxes: [[62, 585, 375, 195, 'ok']] },
      { img: 'ios3078/frames/f0760.png', cap: '2. Tap the .txt: opens in the browser', boxes: [] },
      { img: 'ios3078/frames/f0820.png', cap: '3. Tap the .png: full-screen preview', boxes: [] },
      { img: 'ios3078/frames/f0860.png', cap: '4. Tap the camera .jpeg: full-screen preview', boxes: [] },
    ] },
];
