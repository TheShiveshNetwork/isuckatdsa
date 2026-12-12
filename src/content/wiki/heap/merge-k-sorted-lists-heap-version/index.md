---
title: "Merge K Sorted Lists (Heap Version)"
description: "Merging many sorted lines at once using a priority queue."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: false
growthStage: "growing"
chapter: "14.5"
---

### Overview

Cold open, three route envelopes from [[heap/two-heaps]], taped under the cafe counter since the linked-list trail in [[linkedlists/merging-sorted-lists]]. Maya slides them out now with the air of a woman finally cashing a cheque she wrote chapters ago. Inside: three sorted lists, `[1, 4, 5]`, `[1, 3, 4]`, `[2, 6]`, three couriers' worth of stops each in perfect order, and one destination that needs all the stops merged into a single sorted run. "Two lists were a zipper," she says. "Three or thirty lists are a zipper factory. We do not zip pairwise like animals. We hold one finger on each list's next stop and let the smallest finger win." Nisha, already holding three envelope flaps open: "A heap of heads, agent. One finger per list."

The heap of heads is the min-heap from [[heap/min-heap-vs-max-heap]] doing courier duty. Seed it with exactly one entry per non-empty list: that list's current head value, tagged with which list it belongs to and how far into that list the finger has reached. The heap's champion is then the smallest unseen stop across every route, because every list is sorted and its next stop is its smallest future stop, so the global next stop must be somebody's head. Pop the champion, append its value to the answer, advance that one list's finger by one, and push the list's new head back into the heap. Repeat until every finger has walked off the end of its list. Each stop enters and leaves the heap once, heap never holds more than k entries for k lists, total cost O(N log k) for N stops, against the O(N k) disaster of scanning all heads per stop or the pairwise zipper chain that re-merges finished runs again and again.

```js
// merge k sorted lists: heap of heads, smallest finger wins each round
function mergeKLists(lists) {
  board = empty min-heap // entries are (value, listIndex, position), ordered by value
  for each list with index li:
    if list is not empty:
      board.push([list[0], li, 0]) // one finger per list, on its first stop
  out = []
  while board is not empty:
    [value, li, pos] = board.pop() // smallest head across all routes
    out.append(value)
    if pos + 1 < lists[li].length:
      board.push([lists[li][pos + 1], li, pos + 1]) // that courier advances one stop
  return out
}
```

Run tonight's envelopes. The board seeds with heads `1` from the first list, `1` from the second, `2` from the third, champion a `1`, tie broken by list index so the comparison never has to compare lists themselves, a programming-language trap worth naming in the code comments of real solutions. Pop it, append `1`, first list advances to `4`. Board heads now `1, 2, 4`, pop the other `1`, second list advances to `3`. Pop `2`, third list advances to `6`. Pop `3`, then `4` and `4`, then `5`, then `6`. Output `1, 1, 2, 3, 4, 4, 5, 6`, sorted, every stop placed exactly once, and the heap never held more than three entries while ten stops flowed through it. That bounded board is the whole elegance: k fingers, one champion, log k per stop.

The two-list version from [[linkedlists/merging-sorted-lists]] is this method with k equal to two and the heap replaced by a single comparison, which is why that room could afford the simple zipper. The heap earns its fee exactly when k grows past two, because pairwise zipping re-touches finished stops at every merge layer, while the heads heap touches each stop once. If a problem hands you many sorted streams and one merged output, your fingers should already be reaching for the smallest head. Nisha will be watching them do it.

Nisha lets the last envelope flap fall shut. "Heads held, routes joined, nobody's list was copied," she recites, and Maya is already laying out tomorrow's order chits in a row, same letters repeating with gaps between them. "Last board of the chapter," Maya says. "Jobs with tempers. Half of them cannot repeat back-to-back, and the clock, agent, is the only ingredient we do not control."
