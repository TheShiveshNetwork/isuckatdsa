---
title: "Daily Temperatures"
description: "How many days until it gets warmer than today."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["stack"]
isPinned: false
growthStage: "sprouting"
chapter: "5.3"
---

### Overview

Interlude, 9:41 p.m. The grey-coated man finally orders a coffee, which Maya later describes as "the most suspicious beverage in recorded history," and while your hands are in the sink she slides the cafe guest book across the counter. Regulars have been logging the day's temperature between orders for a month. "Every waiting plate on that pile is a day in this book," she says. "Somebody warmer always shows up eventually. Your job is to say how long each cold day waited." She says it like a debrief. It is a debrief.

The plates are stacked neat, tickets are cleared, and Maya brings out the cafe guest book. Regulars have been scribbling the day's temperature in it between coffee orders: `73, 74, 75, 71, 69, 72, 76, 73`. One regular, forever optimistic, asks Maya the only question that matters in this book: for my day, how many days do I wait until it is warmer than my day?

That is the decreasing pile from [[stack/monotonic-stack]] wearing a sweater. Each day written in the book waits on the pile until the first warmer day arrives to answer it. The only change from the last note is the answer being stored: not the warmer value, but the distance to it, today minus the waiting day's position. Warmer means strictly warmer, so an equal day does not end the wait. A day that never sees a warmer day keeps the preset answer `0`, which here means "no warmer day coming", not "wait zero days". It is worth saying out loud, because `0` doing double duty as both a real distance and the not-found marker is exactly how people misread this answer.

The guest book turns a page with a sigh of steam and the smell of old coffee. Somewhere in those scribbled temperatures, a warm day is about to walk in and clear four cold days off the pile in a single visit, and Maya is enjoying this far too much.

```js
// days still waiting on the pile until a strictly warmer day - O(n) time, O(n) space
function dailyTemperatures(temps) {
  ans = []
  for t in temps:
    ans.push(0) // preset: no warmer day found yet
  pile = [] // positions of days still waiting, decreasing temperature
  for i in 0 .. temps.length - 1:
    while pile.length > 0 and temps[pile[pile.length - 1]] < temps[i]:
      waitingDay = pile.pop() // a warmer day just walked in for this one
      ans[waitingDay] = i - waitingDay // distance between the two days
    pile.push(i) // today joins the pile and waits for its own warmer day
  return ans
}
```

Walk the guest book once with Maya. `73` waits. `74` arrives, pops `73`, answer `1`, then waits itself. `75` pops `74`, answer `1`. The cold spell `71, 69` piles up on top, both waiting. `72` arrives and pops `69` (wait `1`) and then `71` (wait `2`), because both were colder and both have now met their first warmer day, same day, different waits. Then `76` arrives, the warmest day in the book, and it clears the whole pile in one go: `75` waited `1`, `72` waited `4`, all answered by the same arrival. `76` itself waits to the end, and the final `73` after it never gets an answer either. Both keep `0`. Full answer: `[1, 1, 4, 2, 1, 1, 0, 0]`.

Notice what did not happen. Nobody rescanned the book from their day forward looking for warmth. The `75` day never had to check `71` and `69` at all; the pile remembered only the days still waiting, and the first warmer arrival answered exactly the ones it was warmer than. That is the monotonic pile doing the remembering for every day at once, which is why this is one walk and not a double loop.

More cousins queue up behind this one in the guest book:

- Next greater element, the value version from [[stack/monotonic-stack]]: store the warmer value instead of the distance.
- Previous warmer day: walk the book backwards, or flip the pile logic, same waiting idea from the other end.
- How many days until a colder day, or a price until it drops below a level: same waiting pile, just flip which arrival ends the wait.

Whenever a day or a price is waiting for the first bigger or smaller thing after it, and the answer is a distance, keep the waiting positions on the pile and let the arrival that ends the wait subtract its own position.

Post-credit scene: the guest book closes on the warmest day in a month, a day that waited for nobody and outlasted everyone. Maya looks out at the skyline across the street, where the buildings are about to become a geometry problem, and grins like the night is not nearly over.
