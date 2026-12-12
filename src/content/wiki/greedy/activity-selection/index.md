---
title: "Activity Selection"
description: "Scheduling the most non-overlapping events possible."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["greedy"]
isPinned: false
growthStage: "blooming"
chapter: "17.2"
---

### Overview

Cold open, Nisha's calendar from [[intervals]] returns with a vengeance. The function room wall is plastered with booking strips, Dev, Kabir, Sana all fighting for the same room, and Maya's question has been sharpened since the triage room in [[intervals/non-overlapping-intervals]]: not the fewest removals this time, but the most bookings that can actually happen, one room, no overlaps, maximise the count. "Same wall, new question," Maya says. "And the answer sorts by a different end of the strip than your instincts want. Watch."

The instinct to resist is sorting by start, Nisha's first law from [[intervals]], because calendars are naturally read left to right. Watch it fail once, permanently: bookings `[1, 10]`, `[2, 3]`, `[4, 5]`, `[6, 7]`. Earliest-start greed grabs `[1, 10]`, the all-day monster Kabir would pin if encouraged, and the room hosts exactly one booking all day. Sorting by end instead walks `[2, 3]`, `[4, 5]`, `[6, 7]` in finishing order, keeps all three short ones, and the monster is torn off the wall unmourned. Maximum count, `3`, and the sorting key was the whole difference. This is the same earliest-finish protection [[intervals/non-overlapping-intervals]] used to minimise removals, now asked in maximise language, survivors counted instead of casualties.

The walk itself is the greedy rule from [[greedy/when-local-best-global-best]] with its exchange argument attached. Sort by finish time, then by start time for determinism among equal finishes. Keep a strip exactly when it starts at or after the last kept strip ends, touching allowed as ever in this wall's politics, and update the last kept end. Why is keeping the earliest finisher always safe? Take any optimal schedule. Replace its first booking with the earliest-finishing booking overall. The replacement ends no later than the original first booking, so every later booking in the optimal schedule still fits after it, the count is unchanged, and induction does the rest. That one swap, earliest finish in for whatever was first, is the entire proof, and it is why the greedy choice survives the counter-test in [[greedy/when-local-best-global-best]] while coin greed did not.

```js
// most non-overlapping bookings in one room: earliest finishers first, always safe
function maxActivities(intervals) {
  sorted = intervals sorted by end, then by start // finish order, not start order
  count = 0
  lastKeptEnd = minus infinity // room free since the beginning of time
  for booking in sorted:
    if booking.start >= lastKeptEnd:
      count = count + 1 // fits after the last keeper, take it
      lastKeptEnd = booking.end // room busy until this booking finishes
    // otherwise it collides with a keeper that finishes no later, tear it off
  return count
}
```

Walk the monster wall. Sorted by end: `[2, 3]`, `[4, 5]`, `[6, 7]`, `[1, 10]`. Keep `[2, 3]`, room busy to `3`. `[4, 5]` starts after, keep, busy to `5`. `[6, 7]` keep, busy to `7`. The monster starts at `1`, long before `7`, torn off, count `3`. The same walk on ordinary bookings `[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]` keeps `[1, 2]`, `[3, 4]`, `[5, 7]`, `[8, 9]`, four bookings, and no arrangement of six strips beats four because every booking touches at least one kept strip's territory... the greedy count is the ceiling, by the swap argument, not by exhaustion.

Nisha initials the surviving wall with the air of a triage officer clearing a ward. "Earliest finish, maximum room," she recites. "Same rule as the removals room, opposite accounting. Calendar law holds." Maya is already eyeing the flooded storeroom doorway, where stepping stones have appeared in the mop water. "Next," she says, "greedy stops scheduling people and starts hopping."
