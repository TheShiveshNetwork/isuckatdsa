---
title: "Two Heaps"
description: 'Splitting data into a "small half" and "big half" to track the median.'
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: false
growthStage: "growing"
chapter: "14.4"
---

### Overview

Cold open, the stream never stops. Orders keep arriving at the pass from [[heap/kth-largest-smallest]], and Maya's new demand is unreasonable in the specific way of hers: after every single arrival, name the median urgency of everything so far, instantly, while the night is still arriving. Sorting the board after each ticket would take longer than the ticket's own cooking time. Nisha draws a line down the middle of the pass with her ruler. "Two heaps," she says. "Left side holds the small half, biggest of the small at the border. Right side holds the big half, smallest of the big at the border. The median lives on that border, agent. It never has to visit the whole room."

The two heaps are the champion boards from [[heap/min-heap-vs-max-heap]] deployed as a pair with a treaty between them. The low heap is a max-heap holding the smaller half of all values seen, so its root, the biggest of the small, sits exactly at the border. The high heap is a min-heap holding the larger half, its root the smallest of the big, also at the border. Two invariants make the treaty work and both are checked after every insertion. Order: every value in the low heap is at most every value in the high heap, enforced by routing each newcomer to the correct side and moving border champions across when a routing mistake happens. Balance: the low heap holds one extra item when the count is odd, and the halves are equal when the count is even, so the median is always the low root alone for odd counts, and the average of the two roots for even counts. Insertion costs two heap operations at worst, O(log n), and the median query costs two peeks, O(1), forever, while the stream runs.

```js
// running median: max-heap low half, min-heap high half, treaty enforced per insert
function makeMedianTracker() {
  low = empty max-heap // small half, biggest of them at the root
  high = empty min-heap // big half, smallest of them at the root
  function add(x) {
    if low is empty or x <= low.peek():
      low.push(x) // belongs to the small half
    else:
      high.push(x) // belongs to the big half
    if low.size > high.size + 1:
      high.push(low.pop()) // low grew too fat, its champion emigrates right
    else if high.size > low.size:
      low.push(high.pop()) // high grew too fat, its champion emigrates left
  }
  function median() {
    if low.size > high.size:
      return low.peek() // odd count, the border champion is the median
    return (low.peek() + high.peek()) / 2 // even count, average the two border champions
  }
  return { add: add, median: median }
}
```

Feed tonight's stream `5, 15, 1, 3` through the treaty. Add `5`: low holds `5`, median `5`. Add `15`: routed high, sizes one and one, median `(5 + 15) / 2 = 10`. Add `1`: routed low, low would hold `1, 5` against high `15`, sizes legal, median is low's root `5`, correct for sorted `1, 5, 15`. Add `3`: routed low, low now holds `1, 3, 5` with champion `5` against high's single `15`, sizes two apart, treaty violated, low's champion `5` emigrates right, low holds `1, 3`, high holds `5, 15`, median `(3 + 5) / 2 = 4`, correct for sorted `1, 3, 5, 15`. Notice the newcomer `3` never sorted anything, and the migration of `5` across the border was the entire repair, one pop and one push. The halves stay halves because every insertion ends with the treaty enforced, never with intentions.

The common breakage is skipping the rebalance and letting one side quietly hoard the stream, after which the border champions stop being medians while still looking official. The second breakage is routing by habit instead of by the order invariant: a value routed to the wrong side is repaired only if a border champion migrates, and migrations only happen when sizes demand them, so a misrouted value can sit illegally in the low heap forever while sizes look legal. Route by comparison with the low champion first, always, then rebalance. Order first, balance second, median third. Nisha's ruler does not negotiate.

Maya reads the running medians off the board like train departures. "Stream answered, border held," she says, and taps three route envelopes taped under the counter. "Next problem has no stream at all. Three sorted routes, one destination, and a heap small enough to hold in one hand. Join them, agent."
