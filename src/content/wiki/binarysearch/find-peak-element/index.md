---
title: "Find Peak Element"
description: "Climbing toward a local mountaintop using halves."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["binarysearch"]
isPinned: false
growthStage: "growing"
chapter: "10.4"
---

### Overview

Cold open, rooftops at dusk, from the storeroom window. Maya has swept the target jar off the shelf entirely and is pointing at the skyline across the street instead, seven rooftops rising and falling like a held breath. "New job," she says. "No target. No number in my head. Find me one rooftop taller than both its neighbours, any rooftop, before the light goes. The tallest rooftop in the city is not the assignment and never was." She sets down a lantern. "Walk uphill, agent. The slope knows things."

Last room of the storeroom tour, and Maya throws away the target jar entirely. No height is being searched for. Instead she climbs onto a crate and looks along the top of the sorted shelves from [[binarysearch]] in the late light: jar heights rising and falling like a skyline, `1, 2, 1, 3, 5, 6, 4`. Her question is a hiker's question. Point at any jar taller than both of its neighbours, with the shelf ends counting as having nothing beyond them, a cliff edge, so an end jar only needs to beat its one real neighbour. Such a jar is a peak. The global tallest jar is always a peak, but Maya does not need the global anything. Any peak will do for the new cafe sign she wants to mount. Find one peak, guaranteed, in logarithmic guesses, without walking the whole skyline.

The skyline walk is binary search with the target replaced by a slope. Stand at the middle jar and look at its right neighbour. If the middle jar is shorter than its right neighbour, the ground is rising to the right, and a peak is guaranteed somewhere uphill in that direction, eventually the shelf edge itself, by the simple fact that rising ground cannot fall forever without topping out. Throw away the left half, climb right. If the middle jar is taller than its right neighbour, the ground is falling to the right, so a peak lives at or to the left of where you stand, the middle jar itself might be it. Throw away the right half, stay at or left of the middle. Every step, the room you keep is guaranteed to contain a peak, and the room halves, exactly the promise-keeping room from [[binarysearch]], except the promise now is not "target inside" but "peak inside", and the comparison that shrinks the room is between neighbours, not against a target. Walking uphill can never miss a peak, because the slope itself testifies that higher ground, and therefore a top, lies ahead of you.

The lantern light climbs the skyline jar by jar, and at every rooftop Maya asks the same quiet question of the slope: up, or down? The buildings answer in heights.

```js
// find any local peak by walking uphill - O(log n) guesses, neighbours distinct
function findPeak(a) {
  lo = 0
  hi = a.length - 1 // the room always contains a peak, edges count as cliffs
  while lo < hi:
    mid = lo + (hi - lo) / 2 // middle of the room, floor so mid + 1 stays in bounds
    if a[mid] < a[mid + 1]:
      lo = mid + 1 // rising to the right, a peak is guaranteed uphill, climb right
    else:
      hi = mid // falling to the right, a peak is at or left of here, stay
  }
  return lo // the two fences met on a peak
}
```

Walk the skyline `1, 2, 1, 3, 5, 6, 4`. Middle of the room is index `3`, height `3`, right neighbour `5`, rising, throw the left half away, room becomes indices `4..6`. Middle is index `5`, height `6`, right neighbour `4`, falling, keep at or left of the middle, room becomes `4..5`. Middle is index `4`, height `5`, right neighbour `6`, rising, climb right, room is just index `5`. Return `5`, height `6`, taller than both neighbours, peak found in three neighbour comparisons, and the jars at indices `0` to `2`, including a perfectly good local peak at index `1`, were discarded without ever being visited. That is the point Maya cares about: the promise only guarantees some peak survives in the kept room, never that the first peak on the shelf survives, and any peak mounts the sign just as well.

Three details keep the climb from slipping. First, the room is half-open in spirit, `lo <= hi` at the edges with the loop running while `lo < hi`, because the answer is a position the fences converge on, not a jar compared against a target. Second, `mid` rounds down, deliberately. Rounding up could put `mid` on the rightmost jar, where `mid + 1` walks off the shelf end and the neighbour question becomes meaningless. Floor of the middle plus one always exists while at least two jars remain in the room. Third, the standard problem promises neighbouring jars differ in height, so uphill and downhill are the only two answers at any step. That promise is load-bearing, not decoration: on a plateau like `1, 1` the walk stops at the first jar, which is not strictly taller than its equal neighbour and so is no peak at all under the strict definition. If a problem allows equal neighbours, it needs its peak definition and tie handling adjusted deliberately, not assumed away.

Notice how little of the skyline the walk needs. No global maximum hunt, no sorted anything, the jars could arrive in any order at all and the slope argument still works, because it never assumed the whole shelf was sorted. It assumed only that rising ground must top out somewhere, a promise about terrain, not about shelves. That is why the same uphill idea returns wherever a sequence rises and falls and a top is wanted, from skylines to slopes in [[binarysearch/binary-search-on-answer]] style feasibility hills: find where the direction changes, and the change point is your answer. Sometimes the direction is a neighbour comparison. Sometimes it is a yes-or-no test. The walk is the same walk either way.

## Closing Time

Maya climbs down from the crate with the sign location settled, and the storeroom tour closes its loop. The shelf gave you the guessing game, half the room discarded per guess, promise intact. The duplicate heights gave you boundaries, recorded matches kept walking until the flags sat at both ends of the run. The van gave you search on the answer itself, feasibility as the sorted shelf and its first true as the prize. The spliced shelf gave you the honest-half question, one fence interrogated per guess until the cut stopped mattering. And the skyline gave you the uphill walk, the slope testifying about where a peak must hide.

Five rooms, one shrinking room underneath them all. Remember the promise more than any single code block: keep the answer inside the current room, halve the room with every question, and make sure the question you ask is strong enough to condemn half the world. Sorted heights condemn by comparison. Boundaries condemn by direction. Feasibility condemns by monotonicity. A splice condemns by honesty. A slope condemns by direction of climb. Change the question, keep the room.

Maya chalk-writes the last line under the shelf instructions and reaches for tomorrow's delivery list. "Sorted shelf, honest halves, uphill walks," she reads back. "Tomorrow we leave the storeroom and walk the city map." And somewhere in a drawer, a grid is already unfolding.

Post-credit scene: the sign is bolted to the chosen rooftop at dusk, perfectly level, hugely tall, and Maya reads the whole skyline one last time from the crate. "Sorted shelves, honest halves, uphill walks," she recites, and rolls a city map across the counter. "Tomorrow, agent, we walk the blocks instead of climbing them."
