# Jam 05330b9b (10 Dec 2026): drafts. FILED 10 Dec: B = NDC-3615, C = NDC-3616, A = comment on NDC-3259.
Source: https://jam.dev/c/05330b9b-efcf-47a6-bf55-9fac0c49a96f + Tia chat 45a284d9 read on NDC-Staging as the Owner (read-only).
Duplicate check: all 1,672 NDC work items searched (out/plane-all-items-10dec.json) for expired / raw IDs / editing a proposal.

## A. Internal IDs in draft cards: DUPLICATE of NDC-3259 (Bug), so comment, no new ticket
Related: NDC-3250 (Bug) already notes raw JSON on workflow-rule setup cards.

Comment on NDC-3259:
New case, 10 Dec 2026 (Jam https://jam.dev/c/05330b9b-efcf-47a6-bf55-9fac0c49a96f), NDC-Staging, CRM, Tia panel.
Setup-change card: "create an assignment rule that assigns leads coming from import, webform, and API with no criteria, to <two users>" gave a "New in Assignment rules" card whose lines are raw stored data: labels module, name, priority, channels, entries, fallback; entries = [{"condition":{"kind":"AlwaysTrue"},"target":{"kind":"Category","members":[{"userId":"7e5e7c27-…","kind":"User","order":0},{"userId":"d23fb4e0-…","kind":"User","order":1}]}}]; fallback = {"kind":"LeaveUnassigned"}; values "leads", "Api".
Expected: Module Leads · Rule name · Priority · Channels Import, Web form, API · Criteria: none (all records) · Assign to: the two users by name, in order · If no one is available: leave unassigned.
Replies: asked to change the name and fallback, Tia answered "I need the unique target_id of the assignment rule … and the user ID (not email) for the fallback user", so it asks the user for internal IDs.
Evidence: annotated image of the card and replies (built when filed).

## B. NEW: Tia | An expired card still shows Confirm while the chat stays open
Closest: NDC-3370 (Done) fixed this only for a chat reopened from Past chats; an open chat is not covered.
Suggested: Bug, Low, label Tia, relates to NDC-3370.

Summary: A Tia card expires 15 minutes after it is made. If the chat stays open, the card keeps its Confirm button after it expires, and Confirm then fails with "This request has expired. Ask Tia again."
Steps to reproduce: Sign in to CRM and open Tia. Ask for a change that gives a card, e.g. "Create an assignment rule for leads from import, web form and API with no criteria that assigns new leads to <user>." Leave the chat open and do not press Confirm or Cancel for more than 15 minutes. Press Confirm.
Expected result: When the card expires it is marked expired, with no Confirm button and the note "This request has expired. Ask Tia again." (same as a reopened chat after NDC-3370).
Actual result: The card still shows Confirm 23 minutes after it expired (made 08:44, expires_at 08:59:12 UTC, Confirm 09:22 UTC). Confirm → POST /agents/tia/actions/02e0627f-…/confirm → 409 "This request has expired. Ask Tia again." Nothing was created, which is correct.
Evidence: Jam https://jam.dev/c/05330b9b-efcf-47a6-bf55-9fac0c49a96f (Confirm at 4:03) + annotated image (built when filed). Not checked: the recording has no readable frames, so whether the panel had been reopened before 09:20 could not be seen.
Account: the Jam reporter, CRM.
Environment: NDC-Staging (staging-crm.taviportal.com), Tia v37, Edge 152 on Windows, 10 Dec 2026.

## C. NEW: Tia | Tia cannot change a card it proposed; it asks for internal IDs instead of making a new card
Closest: NDC-3318 (Bug) is about updating or deleting items after they are created; NDC-3342 (Bug) is about building an assignment rule with no criteria. Neither covers changing an unconfirmed proposal.
Suggested: Bug, Medium, label Tia, relates to NDC-3318 and NDC-3342.

Summary: After Tia proposes a card, asking it to change the proposal (a new name, a fallback user given by email) gives no new card. Tia says fields are missing or asks for internal IDs.
Steps to reproduce: Sign in to CRM and open Tia. Ask: "create an assignment rule that assigns leads coming from import, webform, and API with no criteria, that assigns the new records to <user 1> and <user 2>". A card is shown. In the same chat send: change the name to "Tia-Created Assignment Rule 01" and Fallback to <user 3 email>. Then send: "update the name and fallback in the draft you suggested earlier".
Expected result: A new card with the new name and the fallback user (found from the email), replacing the old card.
Actual result: First reply: "I couldn't build this. Here's what is missing: fallback, object. You can finish it yourself on this page: /settings/automation/assignment-rules". Second reply: "I could not update the draft assignment rule because I need the unique target_id of the assignment rule you want to update and the user ID (not email) for the fallback user." No new card either time, so the only card left was the first one, which had expired.
Evidence: Jam https://jam.dev/c/05330b9b-efcf-47a6-bf55-9fac0c49a96f (2:44–4:03) + annotated image (built when filed).
Account: the Jam reporter, CRM.
Environment: NDC-Staging (staging-crm.taviportal.com), Tia v37, Edge 152 on Windows, 10 Dec 2026.
