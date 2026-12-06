# Guided help tree in the Help widget: results, 6 Dec 2026

Run on desk.anyware.software (tenant "Test", Help Center "Ministry"). User approved toggling Help Center guided help and using a separate QA tree.
Setup: new widget "QA Guided Widget" with its own QA tree (3 levels: a question with an articles choice, a choice whose only article is a draft, and a dead end; an articles choice; a Vault-only choice; a dead end). Test page on http://localhost:8790.

Note: the earlier A8 "no questions on Home" result was a test artefact. The public guided/tree call answers 204 to a browser whose user agent says "HeadlessChrome", so headless runs never show guided help. All UI checks below ran in a normal (headed) browser.

| # | Check | Result | Evidence |
|---|---|---|---|
| GT-1 | A new widget tree starts as a published copy of the Help Center default tree | Pass | API |
| GT-2 | Draft changes are not shown to visitors until published; publish with an old revision → 409 "Someone else changed this tree"; Discard restores the published version | Pass | API |
| GT-3 | Save limits: label > 80 chars, duplicate node id, > 15 choices, > 6 levels are refused with the node and field named | Pass | API |
| GT-4 | Publish blocks an empty label, empty root prompt, question with no choices, choice with no articles, unknown article (422 GUIDED_TREE_NOT_READY, node and field named) | Pass | API |
| GT-5 | A choice whose only article is a draft can be published and is silently hidden from visitors | Note | API |
| GT-6 | Home shows the tree for guests and signed-in visitors (questions with hints, then Ask our assistant, then recent articles) | Pass | h1, h2 |
| GT-7 | Question → sub-question → articles (title + summary); open article; Back returns to the list | Pass | p1, p2 |
| GT-8 | "I still need help" and dead ends show assistant / talk to a person / submit a ticket | Pass | p3, p4 |
| GT-9 | Submit a ticket from a path: form subject prefilled "QA Tickets › QA Something else"; ticket created (#96, #97) | Pass | p5–p7 |
| GT-10 | The ticket keeps no guided path once the subject is edited (no field, note or activity) | Note | API |
| GT-11 | setContext({app}) filters choices by app (Vault-only hidden on Desk, shown and first on Vault) | Pass | q1 |
| GT-12 | Arabic: prompt and labels in Arabic, English used where no Arabic text | Pass | q2 |
| GT-13 | HTML in a label is shown as text, not run | Pass | q1 |
| GT-14 | startGuided(): refused bad_params without app; mode person opens "Talk to a person" (team offline → submit a ticket) | Pass | h3 |
| GT-15 | startGuided() needs the Chat module (module_off when Chat is off), although the Home questions still show without Chat; dead ends then offer only Submit a ticket | Pass (by design) | r1 |
| GT-16 | Widget guided help off → tree 404 for everyone | Pass | API |
| GT-17 | Workspace capability "guided" off → that workspace's signed-in visitors get 403 capability_off; guests still see the tree | Pass | API |
| GT-18 | Help Center "Guided help page" switch off does not affect the widget (the switch only changes the Help Center's ticket buttons, as its text says) | Pass | API + UI text |
| GT-19 | Deleting the widget's own tree falls back to the Help Center default tree | Pass | API |
| GT-20 | Department trees: create with department_id returns the existing tree (department ignored), widget and Help Center level | Note (not supported, no UI for it) | API |
| GT-21 | KB › Dashboard › Help Center and guided help report shows the widget visits, paths and "Ended in a ticket"; origin filter lists each widget | Pass | s2, s3 |

Cleanup (ledger.md, 6 Dec): QA widget, QA tree, draft article, tickets #96/#97, 5 HC accounts + contacts deleted and purged from the Recycle Bin; Help Center guided help back on, settings diff vs baseline empty; the other trees untouched (the default tree's unpublished draft is someone else's).
