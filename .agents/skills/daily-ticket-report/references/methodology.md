# Methodology: movement, retested, and validation

This is the reasoning behind the numbers. The counts are trivial; the movement is
where care is needed.

## The three exact numbers
1. **Counts per state** — direct from the counts query.
2. **Bugs raised today** — from `createdAt >= startOfDay()`. Count by **creation**,
   not current state. In this project all new tickets are bugs, so bugs-raised =
   total-created-today. A bug raised at 9am and moved to In Progress by noon is
   still a bug raised today; measuring "created today AND currently Bug" wrongly
   drops it.
3. **Total touched today** — from `updatedAt >= startOfDay()`.

## Movement (derived)
For each state X: `moved_in_today(X) = touched_today(X) − created_today_in(X)`.

But `moved_in` is a magnitude only — the **source** state needs
`list_work_item_activities`. The workflow here is **bug-centric**: verified examples
show Bug → In Progress, Bug → Ready for Deployment (direct), Bug → Ready For Test
(direct), Ready for Deployment → Ready For Test, Ready For Test → Done,
Ready For Test → Bug. There is essentially **no** In Progress → Ready for
Deployment. So map arrivals to sources by sampling, not by assuming a pipeline.

The six flow rows:
| Row | Value |
|---|---|
| New Bugs raised | bugs raised today |
| Bug → In Progress | In Progress arrivals today |
| Bug → Ready for Deployment | Ready for Deployment arrivals today |
| Bug & Ready for Deployment → Ready For Test | Ready For Test arrivals today |
| Ready For Test → Done (passed) | Done arrivals today |
| Ready For Test → Bug (failed) | Bug arrivals from Ready For Test today |

`Bug arrivals from Ready For Test = touched_today(Bug) − created_today_in(Bug)`.

## Retested
`retested = (Ready For Test → Done) + (Ready For Test → Bug)` today — i.e. the
Ready-For-Test outflow. Passes = Done arrivals today (verify via a sample that they
came from Ready For Test). Fails = Bug arrivals from Ready For Test. Include a
same-day ticket that was raised, fixed, moved to Ready For Test, and passed to Done
— it counts as a retest. If the user says "no retests today", use 0.

## Sampling on high-volume days
When many tickets are touched (roughly >60), fetching every history is impractical.
Today's updates cluster by timestamp (batch actions). Sample **one item per cluster**
to classify the whole batch (e.g. "the 08:07 cluster is Bug → Ready for Deployment"),
then apply. Confirm with 4–5 samples spanning the clusters. On a light day, verify
each moved ticket. In the chat summary, state which figures were sampled — never in
the HTML.

## Conservation check (uses the totals)
The board is closed: the project's total ticket count is constant across a day
(barring genuine new creations). Sanity checks:
- `touched_today` per state = `created_today_in` + `moved_in` (+ any edited-in-place,
  usually ~0 for the transient states).
- Internal moves balance: every ticket that moved into one reported state left
  another, so total moved-in ≈ total moved-out across the five states.
- A state with **0 touched today** has **0 movement** — e.g. In Progress may show 0
  even while its count differs from a prior day, because that change happened on an
  earlier day.
- If you keep yesterday's end-of-day totals, `today − yesterday = created + in − out`
  per state pins the flows down further. Consider logging daily totals to make the
  next day's diff exact.

## What NOT to do
- Don't compute movement as a delta from the *previous run* — always use
  `updatedAt >= startOfDay()` (the whole of today).
- Don't assume a linear state pipeline.
- Don't count bugs-raised by current state.
- Don't rely on `updated_at` in list results to equal a state change — it bumps on
  any edit (comment, assignee, attachment). Only `list_work_item_activities`
  confirms an actual state move.
