module.exports = [
 {
  "file": "android-3139-titles.png",
  "title": "NDC-3139 retest (Android, 8 Dec 2026): list cards and headers use the record name",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3139-call-saved",
    "cap": "1. Calls list: \"QA Android call\" (Duration 05:00 no longer used as title)",
    "boxes": [
     [
      44,
      473,
      992,
      265,
      "ok"
     ]
    ]
   },
   {
    "img": "a3139-call-header",
    "cap": "2. Call record header: \"QA Android call\"",
    "boxes": [
     [
      190,
      96,
      400,
      94,
      "ok"
     ]
    ]
   },
   {
    "img": "a3139-service-list",
    "cap": "3. Services list: \"QA Android Service\" (Type Visa shown as a field)",
    "boxes": [
     [
      44,
      473,
      992,
      211,
      "ok"
     ]
    ]
   },
   {
    "img": "a3139-service-header",
    "cap": "4. Service record header: \"QA Android Service\"",
    "boxes": [
     [
      190,
      96,
      494,
      94,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3140-logout.png",
  "title": "NDC-3140 retest (Android, 8 Dec 2026): Log out asks first, no \"session revoked\" message",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3140-settings",
    "cap": "1. Settings › Log out",
    "boxes": [
     [
      44,
      1200,
      992,
      130,
      "ok"
     ]
    ]
   },
   {
    "img": "a3140-logout-tap",
    "cap": "2. Confirmation: \"Log out? You will need to sign in again to use the app.\""
   },
   {
    "img": "a3140-signin-after-logout2",
    "cap": "3. Sign-in screen after logout: no error (2 of 2 logouts)",
    "boxes": [
     [
      44,
      1080,
      992,
      100,
      "ok"
     ]
    ]
   },
   {
    "img": "a3140-after-31min",
    "cap": "4. App in the background 12:14 to 12:46, reopened: still signed in, no \"revoked\" message",
    "boxes": [
     [
      30,
      100,
      300,
      120,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3141-validation.png",
  "title": "NDC-3141 retest (Android, 8 Dec 2026): field messages clear when fixed; top banner stays",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Create Lead.",
  "panels": [
   {
    "img": "a3141-save-empty",
    "cap": "1. Branch now has the * marker; Save on empty form shows the message",
    "boxes": [
     [
      70,
      500,
      940,
      270,
      "ok"
     ]
    ]
   },
   {
    "img": "a3141-branch-picked",
    "cap": "2. Branch picked: the message goes away at once",
    "boxes": [
     [
      70,
      500,
      940,
      230,
      "ok"
     ]
    ]
   },
   {
    "img": "a3141-bad-email",
    "cap": "3. Invalid Email + Save: \"Enter a valid email address\"",
    "boxes": [
     [
      70,
      370,
      940,
      265,
      "ok"
     ]
    ]
   },
   {
    "img": "a3141-email-cleared",
    "cap": "4. Email cleared: the message goes away at once",
    "boxes": [
     [
      70,
      370,
      940,
      220,
      "ok"
     ]
    ]
   },
   {
    "img": "a3141-banner-after-fix",
    "cap": "5. All fields valid, but the top banner still says \"Fix 1 invalid field(s)\" until Save",
    "boxes": [
     [
      44,
      330,
      992,
      104,
      "bad"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3142-font-display.png",
  "title": "NDC-3142 retest (Android, 8 Dec 2026): font size and display size changes keep the open form",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Create Lead, Last Name \"CfgTest\".",
  "panels": [
   {
    "img": "a3142-before",
    "cap": "1. Before: Last Name \"CfgTest\" typed",
    "boxes": [
     [
      85,
      1057,
      910,
      132,
      "ok"
     ]
    ]
   },
   {
    "img": "a3142-after-font",
    "cap": "2. Font size 1.3x: form still open, text kept",
    "boxes": [
     [
      85,
      1105,
      910,
      136,
      "ok"
     ]
    ]
   },
   {
    "img": "a3142-after-display",
    "cap": "3. Display size changed (440 to 520 dpi): form still open, text kept",
    "boxes": [
     [
      101,
      1303,
      878,
      161,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3143-slow-network.png",
  "title": "NDC-3143 retest (Android, 8 Dec 2026): slow network, one save reported as too slow though it was saved",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Emulator network GSM speed + GPRS delay.",
  "panels": [
   {
    "img": "a3143-saved",
    "cap": "1. Edit 1: Company \"QA Co Web2\" saved in 9 s",
    "boxes": [
     [
      70,
      900,
      520,
      130,
      "ok"
     ]
    ]
   },
   {
    "img": "a3143-saved2",
    "cap": "2. Edit 2 (Company \"QA Co Web3\"): after ~4 min \"The server is taking too long… tap Save again\"",
    "boxes": [
     [
      44,
      330,
      992,
      145,
      "bad"
     ],
     [
      85,
      1467,
      910,
      131,
      "ok"
     ]
    ]
   },
   {
    "img": "a3143-leads-list",
    "cap": "3. Leads list opened right after the network came back: \"You're offline\" until Retry",
    "boxes": []
   },
   {
    "img": "a3143-create-slow",
    "cap": "4. After Retry (11:58): \"QA Android Lead\" already has Company \"QA Co Web3\", so the \"too long\" save had gone through. \"QA Slow Create\" (created on the same slow network) saved in 8 s, once",
    "boxes": [
     [
      44,
      473,
      992,
      211,
      "ok"
     ],
     [
      44,
      711,
      992,
      260,
      "bad"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3144-offline-edit.png",
  "title": "NDC-3144 retest (Android, 8 Dec 2026): an unsaved edit is kept when offline",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Edit Task, Subject \"QA Android task v2\".",
  "panels": [
   {
    "img": "a3144-airplane-save",
    "cap": "1. Airplane mode + Save: at once \"No connection. Your changes are kept here…\"",
    "boxes": [
     [
      44,
      330,
      992,
      145,
      "ok"
     ],
     [
      85,
      760,
      910,
      130,
      "ok"
     ]
    ]
   },
   {
    "img": "a3144-after-90s",
    "cap": "2. Airplane mode off, 2 minutes later: the form and the change are still there",
    "boxes": [
     [
      85,
      760,
      910,
      130,
      "ok"
     ]
    ]
   },
   {
    "img": "a3144-saved",
    "cap": "3. Save again: task saved as \"QA Android task v2\"",
    "boxes": [
     [
      190,
      96,
      560,
      94,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3146-file-limits.png",
  "title": "NDC-3146 retest (Android, 8 Dec 2026): too-large and blocked files get a clear message",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Edit Lead › Documents.",
  "panels": [
   {
    "img": "a3146-after-pick",
    "cap": "1. 25 MB PDF in File: \"File is too large (max 16 MB).\" at once, no endless Uploading",
    "boxes": [
     [
      80,
      1560,
      920,
      260,
      "ok"
     ]
    ]
   },
   {
    "img": "a3146-exe",
    "cap": "2. .exe in PCR: \"This file type can't be uploaded (.exe).\"",
    "boxes": [
     [
      80,
      1300,
      920,
      280,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3147-arabic.png",
  "title": "NDC-3147 retest (Android, 8 Dec 2026): Arabic is translated and fully right to left",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. App language set to Arabic. Field and module names come from the CRM setup and stay English.",
  "panels": [
   {
    "img": "a3147-modules-ar",
    "cap": "1. Modules: Arabic title, search and tabs, mirrored layout",
    "boxes": [
     [
      800,
      110,
      236,
      110,
      "ok"
     ],
     [
      0,
      2080,
      1080,
      134,
      "ok"
     ]
    ]
   },
   {
    "img": "a3147-leads-ar",
    "cap": "2. Leads list in Arabic"
   },
   {
    "img": "a3147-edit-ar",
    "cap": "3. Edit Lead: top bar mirrored too (back arrow right), Save/Cancel in Arabic",
    "boxes": [
     [
      600,
      90,
      460,
      110,
      "ok"
     ],
     [
      44,
      1914,
      992,
      132,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3148-keyboard-next.png",
  "title": "NDC-3148 retest (Android, 8 Dec 2026): keyboard shows Next between fields and Done on the last",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3148-kbd-duration",
    "cap": "1. Create Call, Call Duration: Next key; pressing it moves to Subject",
    "boxes": [
     [
      920,
      2018,
      148,
      112,
      "ok"
     ]
    ]
   },
   {
    "img": "a3148-customer-kbd",
    "cap": "2. Create Customer, Account name: Next key; pressing it moves to Agency Name",
    "boxes": [
     [
      920,
      2018,
      148,
      112,
      "ok"
     ]
    ]
   },
   {
    "img": "a3148-last-field",
    "cap": "3. Last field (Other Country): Done key",
    "boxes": [
     [
      920,
      2018,
      148,
      112,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3149-recents.png",
  "title": "NDC-3149 retest (Android, 8 Dec 2026): customer data still visible in Recent apps",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3149-record",
    "cap": "1. Customer record ASTERO TRAVEL open"
   },
   {
    "img": "a3149-recents",
    "cap": "2. Recent apps: the preview shows the record with its email and owner (not hidden)",
    "boxes": [
     [
      182,
      340,
      716,
      1512,
      "bad"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3074-leads.png",
  "title": "NDC-3074 retest (Android, 8 Dec 2026): Leads opens with its records",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a-leads-list",
    "cap": "Modules › Leads: records listed at once (this account has one layout, no picker)",
    "boxes": [
     [
      44,
      473,
      992,
      211,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3075-related-to.png",
  "title": "NDC-3075 retest (Android, 8 Dec 2026): names shown, but the Related To link does not open the record",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3075-picker",
    "cap": "1. Edit Call › Related To (Lead) picker: records listed by name",
    "boxes": [
     [
      55,
      2005,
      970,
      132,
      "ok"
     ]
    ]
   },
   {
    "img": "a3075-call-related",
    "cap": "2. Saved call: Related To shows \"QA Android Lead\"",
    "boxes": [
     [
      85,
      600,
      420,
      135,
      "ok"
     ]
    ]
   },
   {
    "img": "a3075-call-link-tap",
    "cap": "3. Tap \"QA Android Lead\": nothing happens, the lead does not open",
    "boxes": [
     [
      85,
      600,
      420,
      135,
      "bad"
     ]
    ]
   },
   {
    "img": "a3075-related-before-tap",
    "cap": "4. Task created from the lead: Related To shows \"3885a01f\" (an ID) and tapping it does nothing",
    "boxes": [
     [
      80,
      1500,
      210,
      85,
      "bad"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3078-attachments.png",
  "title": "NDC-3078 retest (Android, 8 Dec 2026): attachments and File/Image fields can be opened",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Lead \"QA Android Lead\".",
  "panels": [
   {
    "img": "a3078-pdf-added",
    "cap": "1. Attachments: file with icon and size; tap opens it in Chrome (correct 397 B file)",
    "boxes": [
     [
      85,
      1799,
      910,
      149,
      "ok"
     ]
    ]
   },
   {
    "img": "a3078-record-docs",
    "cap": "2. File field: link with size. Image field: thumbnail",
    "boxes": [
     [
      85,
      439,
      910,
      148,
      "ok"
     ],
     [
      85,
      964,
      198,
      198,
      "ok"
     ]
    ]
   },
   {
    "img": "a3078-image-open",
    "cap": "3. Tap the thumbnail: full-screen photo preview"
   }
  ]
 },
 {
  "file": "android-3079-buttons.png",
  "title": "NDC-3079 retest (Android, 8 Dec 2026): Edit and ⋮ are separate buttons",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a-lead-record-bottom",
    "cap": "Lead record header: Edit and ⋮ are two round buttons with a gap",
    "boxes": [
     [
      700,
      66,
      346,
      154,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3092-name.png",
  "title": "NDC-3092 retest (Android, 8 Dec 2026): lead title matches Full Name",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. NDC lead layout has no First Name field.",
  "panels": [
   {
    "img": "a-leads-list",
    "cap": "1. Leads list: \"Ahmed Hegazy\"",
    "boxes": [
     [
      44,
      473,
      992,
      211,
      "ok"
     ]
    ]
   },
   {
    "img": "a3092-fullname",
    "cap": "2. Record: Full Name = \"Ahmed Hegazy\", same order"
   }
  ]
 },
 {
  "file": "android-3094-owner-picker.png",
  "title": "NDC-3094 retest (Android, 8 Dec 2026): Lead Owner picker shows name and email",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Emails blurred here on purpose.",
  "panels": [
   {
    "img": "a3094-owner-picker",
    "cap": "Edit Lead › Lead Owner: each user has the name with the email under it",
    "boxes": [
     [
      55,
      1092,
      970,
      1045,
      "ok"
     ],
     [
      88,
      1186,
      600,
      50,
      "blur"
     ],
     [
      88,
      1362,
      600,
      50,
      "blur"
     ],
     [
      88,
      1538,
      600,
      50,
      "blur"
     ],
     [
      88,
      1714,
      600,
      50,
      "blur"
     ],
     [
      88,
      1890,
      600,
      50,
      "blur"
     ],
     [
      88,
      2066,
      600,
      50,
      "blur"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3125-layout-rules.png",
  "title": "NDC-3125 retest (Android, 8 Dec 2026): Branch = Bani Suef runs no rule actions",
  "sub": "Create Lead, same Standard field order on both apps. Left: iOS 7 Dec. Right: Android 8 Dec.",
  "panels": [
   {
    "img": "ios:ios3125/fine/f0285.png",
    "src": [
     500,
     900
    ],
    "cap": "1. iOS: Bani Suef shows the info message, sets Salutation \"mr\" and fills Mobile (required)",
    "boxes": [
     [
      70,
      245,
      360,
      105,
      "ok"
     ],
     [
      70,
      385,
      360,
      55,
      "ok"
     ],
     [
      70,
      640,
      360,
      80,
      "ok"
     ]
    ]
   },
   {
    "img": "a3125-android-create",
    "cap": "2. Android: Bani Suef picked, no message, Salutation empty, Mobile empty and not required",
    "boxes": [
     [
      85,
      586,
      910,
      132,
      "ok"
     ],
     [
      85,
      822,
      910,
      132,
      "bad"
     ],
     [
      85,
      1464,
      910,
      197,
      "bad"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3127-record-sections.png",
  "title": "NDC-3127 retest (Android, 8 Dec 2026): notes, activities and attachments on the record",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Lead \"QA Android Lead\".",
  "panels": [
   {
    "img": "a3127-note-added",
    "cap": "1. Note added; New task / call / meeting; Attachments with Add file",
    "boxes": [
     [
      85,
      915,
      910,
      140,
      "ok"
     ],
     [
      85,
      1263,
      870,
      88,
      "ok"
     ],
     [
      45,
      1765,
      990,
      240,
      "ok"
     ]
    ]
   },
   {
    "img": "a3127-lead-activities",
    "cap": "2. Call linked from the Calls picker shows under Activities (1)",
    "boxes": [
     [
      85,
      945,
      910,
      365,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-new-task-related-to-id.png",
  "title": "New finding (Android, 8 Dec 2026): New task from a lead fills Related To with an ID and does not link",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026. Lead \"QA Android Lead\".",
  "panels": [
   {
    "img": "a3127-new-task-form",
    "cap": "1. Lead › New task: Related To is pre-filled with \"3885a01f\", not the lead name",
    "boxes": [
     [
      85,
      822,
      910,
      132,
      "bad"
     ]
    ]
   },
   {
    "img": "a3075-related-before-tap",
    "cap": "2. Saved task: Related To \"3885a01f\"",
    "boxes": [
     [
      80,
      1500,
      210,
      85,
      "bad"
     ]
    ]
   },
   {
    "img": "a3127-activity-reopen",
    "cap": "3. Lead reopened: Activities (0), the task is not listed",
    "boxes": [
     [
      85,
      1040,
      910,
      280,
      "bad"
     ]
    ]
   },
   {
    "img": "a3127-new-call-prefill",
    "cap": "4. Same lead › New call: Related To pre-filled correctly (Lead / QA Android Lead)",
    "boxes": [
     [
      85,
      822,
      910,
      286,
      "ok"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3128-notifications.png",
  "title": "NDC-3128 retest (Android, 8 Dec 2026): still no notifications",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3128-reminders",
    "cap": "Tabs: Home, Reminders, Settings only (no notifications). Reminders has a badge, but the overdue call reminder gave no phone notification; the app has no notification permission",
    "boxes": [
     [
      44,
      335,
      992,
      204,
      "ok"
     ],
     [
      0,
      2080,
      1080,
      134,
      "bad"
     ]
    ]
   }
  ]
 },
 {
  "file": "android-3377-notes.png",
  "title": "NDC-3377 retest (Android, 8 Dec 2026): Notes on Task and Agency records",
  "sub": "Tavi CRM Android 1.0.1 (Play), Android 14 emulator, NDC, 8 Dec 2026.",
  "panels": [
   {
    "img": "a3377-task-note-added",
    "cap": "1. Task \"QA Android task\": Notes section, note added and listed with author and time"
   },
   {
    "img": "a3377-agency-notes",
    "cap": "2. Agency record: Notes section with Add note",
    "boxes": [
     [
      45,
      345,
      990,
      630,
      "ok"
     ]
    ]
   }
  ]
 }
];
