---
title: "Binary Search on Answer"
description: "Guessing the answer itself, not just its position in an array."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["binarysearch"]
isPinned: false
growthStage: "growing"
chapter: "10.2"
---

### Overview

Cold open, no shelf at all. Maya unrolls the delivery manifest across the sorted jars like a second crime scene: ten crates, weights `1` through `10`, one van, five days, and a rival agency van idling outside with its capacity painted on the side in smug gold letters. "Their van does it in fifteen," she says, reading your face. "Ours is smaller, agent, and it leaves at dawn. Find the smallest van that still makes every day. And no, you may not sort the crates. The order is the manifest. The guess is the answer."

The sorted shelf from [[binarysearch]] solved looking up jars. Now Maya faces a delivery problem with no shelf at all. Ten crates must leave the cafe on a van, in order, weights `1, 2, 3, 4, 5, 6, 7, 8, 9, 10`, total `55`. The van makes trips on `5` days, one trip per day, loading crates in order, never splitting a crate, never reordering them. Crates that do not fit today's load wait for tomorrow's van. Maya's question: what is the smallest van capacity that ships everything within the `5` days? Nothing in this problem is stored in a sorted array. The capacity is a number you have to guess. That guessing, done by binary search, is this note, and the title is the whole hint: binary search on the answer, not on positions in an array.

The reason guessing works at all is a property so plain it hides in plain sight. Call a capacity feasible if the crates ship within the days at that capacity. Feasibility is monotone: if capacity `15` works, capacity `16` certainly works, because a bigger van fits everything a smaller van fit, trip by trip, never needing an extra day. If capacity `14` fails, every smaller capacity fails too, because less room can only strand more crates per day. So the feasible capacities form a clean shelf of answers, false, false, false up to some point, then true all the way to `55`. Maya does not need to find a jar in that shelf. She needs its left edge, the first true, which is the boundary search from [[binarysearch/boundary-search]] wearing overalls: guess a capacity in the middle, test it, shrink the room toward the edge. Too small and infeasible, every smaller capacity is a dead end too, guess bigger. Feasible, record it as the best so far, guess smaller, because a smaller feasible capacity might still exist. The walk ends on the smallest feasible capacity, here `15`: feasibility is the sorted shelf now, and the shelf is made of yes-or-no answers instead of jars.

The rival van's gold letters glint through the window. Maya chalks a capacity in the middle of the answer room, loads the first imaginary trip to the brim, and the manifest starts answering back.

```js
// smallest capacity that ships everything in time - search the answer, not a shelf
function minCapacity(weights, days) {
  function canShip(capacity) {
    // one greedy loading pass: fill today until the next crate would overflow
    trip = 1
    load = 0
    for w in weights:
      if load + w > capacity:
        trip = trip + 1 // today's van leaves, this crate waits for tomorrow
        load = 0
      load = load + w
    return trip <= days
  }
  lo = largest single crate weight // a van smaller than one crate can never move it
  hi = sum of all weights // a van this big ships everything in one trip
  ans = hi
  while lo <= hi:
    mid = lo + (hi - lo) / 2 // guess a capacity, the middle of the answer room
    if canShip(mid) == true:
      ans = mid // feasible, record it, then hunt smaller
      hi = mid - 1
    else:
      lo = mid + 1 // infeasible, every smaller capacity is infeasible too
  }
  return ans
}
```

Feel the shape of that walk. The room is not shelves, it is capacities from the biggest single crate, `10`, to the whole delivery, `55`, halving each guess: try `32`, feasible, record, room shrinks left. Try `20`, feasible, record. Try `14`, infeasible, crates strand past day five, room shrinks right past it. Try `17`, feasible, record. Try `15`, feasible, record, and the room closes. Five guesses, five greedy passes, answer `15`, where trying every capacity from `10` upward would have tested forty-six vans. At `15` the greedy pass packs each trip as full as order allows: `1+2+3+4+5` on day one, `6+7` on day two, then `8`, `9`, and `10` each filling a day alone, exactly the five days available, and no smaller van manages it. Each guess costs one linear loading pass, so the total is O(n log sum), the log here riding on the size of the answer room, which is the price of searching numbers instead of positions.

The recipe generalises word for word, and checking its two ingredients before writing code is the whole skill. First, a monotone yes-or-no test: a candidate answer `x` either works, and everything beyond it in the same direction works, or fails, and everything before it fails. Minimum capacity, minimum speed, minimum days, maximum stuff-that-fits are all this shape, some searching for the first true from the left, some for the last true from the right, the boundary walks from [[binarysearch/boundary-search]] with a predicate in place of an array. Second, honest room edges: a `lo` that is definitely too small or the smallest possible, and a `hi` that is definitely feasible or the largest possible, because the walk can only shrink a room whose edges it trusts. Maya's edges here, biggest single crate below, whole delivery above, are the two sentences to say out loud before coding any of these. If either ingredient is missing, if feasibility flickers true-false-true as the guess grows, binary search on the answer is the wrong tool and no amount of halving will save it.

Maya chalk-talks the van problem onto the storeroom wall under one line: "Feasible? Guess smaller. Not feasible? Guess bigger." Whenever a problem asks for the smallest capacity, the minimum speed, the fewest days, or the largest amount that still holds, and testing a guess is easy while listing answers is not, stop searching the shelf. Search the answer. The shelf was never the point. The monotone edge was.

Post-credit scene: capacity `15` is chalked, circled, and underlined twice, the rival van pulls away unsmiling, and Maya is staring at the sorted shelf, which someone has clearly spliced overnight. "Find the `5` in that," she says. "I will watch."
