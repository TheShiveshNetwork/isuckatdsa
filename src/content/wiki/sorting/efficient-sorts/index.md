---
title: "Efficient Sorts"
description: "Merge sort, quick sort, and heap sort - the clever, faster methods."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["sorting"]
isPinned: false
growthStage: "sprouting"
chapter: "9.2"
---

### Overview

Cold open, 6:05 a.m. The obvious methods have, charitably, shelved five jars, and the wagon behind you still holds ten thousand. Maya uncaps a marker and draws two nested dolls on the storeroom whiteboard, the recursion dolls from [[recursion]] promoted to management. "We stop shelving the room," she announces. "We halve the room, trust the halves, and snap the halves together. Speed is a splitting problem, agent. Watch."

The obvious sorts from [[sorting/simple-sorts]] just cost Maya an hour on a five-jar shelf. The storeroom wagon, however, holds ten thousand jars, and `n²` stares at that size means the cafe closes for the winter. So she tapes the recursion dolls from [[recursion/divide-and-conquer-mindset]] to the storeroom wall as a reminder: do not shelve the whole room, cut the room in half, shelve each half the same way, and let the halves combine. That one idea, applied two different ways, plus one champion-pile trick borrowed from the future, produces the three sorts every library actually uses. All three run in about `n log n`, the `n` shelf divided by halves about `log n` times. What differs is what you pay for the speed.

Merge sort is the honest splitter. Cut the shelf in half, recursively. Sort the left half, sort the right half, trusting the smaller dolls exactly as the recursion chapter taught. Then merge: two sorted lines, always take the smaller jar at the front of either line, the same zipper move as [[linkedlists/merging-sorted-lists]], until one line runs out and the other's tail goes on whole. The merge step is linear, the splitting is `log n` deep, total `n log n`, guaranteed, every input, no luck involved. The price is shelf space: merging an array needs a temporary shelf of size `n` to hold jars while they transfer, O(n) extra space, though on a linked list the merge only rewires arrows and asks for O(1). Merge sort is also stable, because the merge takes from the left line on ties, so equal jars keep their arrival order. Predictable, stable, space-hungry. That is its whole personality.

Maya draws the split on the whiteboard in two strokes, and the room below the drawing is suddenly, visibly, two smaller rooms wearing one trench coat. The dolls from the recursion shelf are on duty now.

```js
// merge sort - split in half, sort halves by trust, zip the lines together
function mergeSort(a) {
  if a.length <= 1:
    return a // zero or one jar, already a sorted shelf
  mid = floor of a.length / 2
  left = mergeSort(first half of a)
  right = mergeSort(second half of a)
  out = []
  i = 0
  j = 0
  while i < left.length and j < right.length:
    if left[i] <= right[j]:
      out.push(left[i]) // left on ties: this is what makes merge sort stable
      i = i + 1
    else:
      out.push(right[j])
      j = j + 1
  return out plus whatever remains of left, then of right
}
```

Quick sort is the same splitting doll with a shortcut. Instead of cutting the shelf in half by position, pick one jar as the pivot, usually the last one on the shelf, and partition around it: walk the shelf once, jars smaller than or equal to the pivot swap to its left, jars bigger stay right, then swap the pivot into the boundary slot between the two groups. That boundary slot is the pivot's final home in a fully sorted shelf, guaranteed by the partition, no matter what anything else does. Now recurse only inside the left room and the right room, never touching the pivot again. Expected cost is `n log n` with almost no extra shelf, the partition shuffles jars in place, which is why quick sort is the default in so many libraries. The trap is the pivot choice: on an already sorted shelf with the last jar as pivot, every partition peels off exactly one jar, the rooms shrink by one each time, and the sort collapses to O(n²) with a call pile `n` deep, the stack overflow shelf from [[recursion/call-stack-visualization]]. Picking a random pivot, or the middle jar, makes that bad luck rare instead of guaranteed. Quick sort is also not stable, because the partition swaps jars across the shelf without asking their arrival order.

```js
// quick sort - pivot takes its final seat, recurse only in the two side rooms
function quickSort(a) {
  function qs(lo, hi) {
    if lo >= hi:
      return // room of zero or one jar, already shelved
    pivot = a[hi] // last jar on this shelf is today's pivot
    i = lo // boundary: everything before i ends up at most the pivot
    for j in lo .. hi - 1:
      if a[j] <= pivot:
        swap a[i] and a[j]
        i = i + 1
    swap a[i] and a[hi] // pivot sits in its final seat, smaller left, bigger right
    qs(lo, i - 1) // sort the left room only
    qs(i + 1, hi) // sort the right room only
  }
  qs(0, a.length - 1)
  return a
}
```

Heap sort is the odd one out: no splitting dolls, just a champion pile. Build a max heap from the shelf, a tree-shaped pile where every parent jar is at least as tall as its children, so the tallest jar of the unsorted region always sits at the root, on top. Swap that root jar into the last slot of the shelf, its final home, exactly where bubble sort graduates its biggest jar, then shrink the heap by one: the last slot leaves the game, the heap is re-heapified by sifting the new root down until heap order is restored, and the next tallest jar surfaces at the root. Repeat until the heap is empty. Build costs O(n), each extraction costs O(log n) layers of sifting, total `n log n` guaranteed, and the extra shelf space is O(1) because the heap lives inside the array itself. The full heap machinery, building and sifting and all its relatives, gets its own chapter at [[heap]]. Here, remember only the picture: champion on top, swap it to the back wall, shrink, repeat. Heap sort is not stable, the heap reshuffles equals freely while sifting.

```js
// heap sort - champion jar on top, swap it to the back, shrink the pile
function heapSort(a) {
  function siftDown(size, root) {
    largest = root
    left = 2 * root + 1
    right = 2 * root + 2
    if left < size and a[left] > a[largest]:
      largest = left
    if right < size and a[right] > a[largest]:
      largest = right
    if largest != root:
      swap a[root] and a[largest]
      siftDown(size, largest) // the demoted jar keeps sinking until heap order holds
  }
  for i in floor of a.length / 2 - 1 down to 0:
    siftDown(a.length, i) // build the heap bottom-up, champion ends at the root
  for end in a.length - 1 down to 1:
    swap a[0] and a[end] // champion takes its final seat at the back wall
    siftDown(end, 0) // heap shrinks by one, new champion sifts to the root
  return a
}
```

Three rooms, three personalities, one speed limit. Merge sort promises `n log n` always and stability, and bills you O(n) temporary shelf. Quick sort promises nothing in the worst case, O(n²) lurking behind a bad pivot on sorted input, and in exchange asks for almost no extra shelf and is usually the fastest on friendly data. Heap sort promises `n log n` always with O(1) extra space, and gives up stability to pay for it. When an interviewer asks for a sort, they are rarely asking for code. They are asking which personality the problem can afford: guaranteed time, guaranteed space, or guaranteed order of equals. Name the trade out loud and the method picks itself.

Maya steps back from the now-sorted shelf and dusts her hands. "Impressive," she says, "but we compared every jar in the room somehow. What if the labels did the work and nobody compared anything?" That question is the next room, and it cheats beautifully.

Post-credit scene: the shelf stands split, merged, pivoted, and heap-championed into order, and Maya is staring at a row of jar labels with new suspicion. "We won by comparing," she says. "Rematch. This time nobody compares anything."
