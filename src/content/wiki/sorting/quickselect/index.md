---
title: "Quickselect"
description: "Finding the Kth largest or smallest item without sorting everything."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["sorting"]
isPinned: false
growthStage: "sprouting"
chapter: "9.4"
---

### Overview

Cold open, 6:58 a.m., two minutes to the audit. Maya stops shelving mid-reach, turns a jar over in her hand, and says the sentence that ends the chapter: "We do not need the room sorted. We need the third tallest jar, on the display shelf, before that inspector reaches the door." She sets the jar down between you like a challenge coin. "Find one rank, agent. Leave the rest of the room exactly as chaotic as it likes."

Last shelf of the storeroom, and Maya changes the job entirely. The display shelf needs exactly one jar: the third tallest in the delivery. Not a sorted room. Not a ranking of every jar. One jar, third from the top. Sorting all ten thousand jars to find it, with any method from [[sorting/simple-sorts]] through [[sorting/efficient-sorts]], is using a delivery truck to fetch a teaspoon. This room is the truck refused politely: quickselect, which finds the k-th smallest or k-th largest element without sorting everything, and usually in linear time while sorting demands `n log n`.

Quickselect is quick sort's first day on the job, from [[sorting/efficient-sorts]], and it resigns before the hard part. Pick a pivot jar, partition the shelf around it exactly as quick sort does, smaller-or-equal jars left, bigger jars right, pivot swapped into its final seat at position `i`. Here is the whole insight, the sentence this room exists to teach: the pivot's seat number is its rank in the fully sorted shelf, known the moment the partition finishes, before anything else is sorted. If Maya wanted the third tallest jar, she converts the request to sorted terms once, third tallest is position `n - 3` counting from zero in ascending order, equivalently the `(n - k + 1)`-th smallest for a request of k-th largest. If the pivot lands exactly on that seat, done, that jar is the answer, and the two side rooms are still in whatever mess the partition left them. If the seat misses to the left, the wanted jar is only in the right room, so recurse there and abandon the left room unsorted forever. If it misses right, recurse left only. One partition, one room kept, the other room thrown away unexamined. That throwing away is the entire saving.

The pivot jar takes its seat in the middle of the shelf with a click an inspector could hear through the door, and Maya's hand hovers, delighted, over the room she is about to throw away unsorted.

```js
// kth smallest, 1-indexed rank - partition, then walk into one room only
function kthSmallest(a, k) {
  function search(lo, hi) {
    pivotIndex = a random position between lo and hi
    swap a[pivotIndex] and a[hi] // chosen pivot moves to the end, where partition expects it
    pivot = a[hi]
    i = lo // boundary, everything before i is at most the pivot
    for j in lo .. hi - 1:
      if a[j] <= pivot:
        swap a[i] and a[j]
        i = i + 1
    swap a[i] and a[hi] // pivot in its final seat, its rank is now known exactly
    if i == k - 1:
      return a[i] // seat matches the wanted rank, jar found, side rooms abandoned
    if k - 1 < i:
      return search(lo, i - 1) // wanted jar is smaller, only the left room can hold it
    return search(i + 1, hi) // wanted jar is bigger, only the right room can hold it
  }
  return search(0, a.length - 1)
}
```

Walk it on the delivery `3, 6, 1, 8, 4, 2`, wanting the third tallest jar. Third tallest converts to the fourth smallest, rank `4`, target seat index `3`. Suppose the first random pivot drawn is the `2` already at the end. One partition seats it at index `1`, shelf now `1, 2, 3, 8, 4, 6`. Seat `1` is not the wanted `3`, and the wanted jar must be bigger, so the left room is discarded unsorted forever and only indices `2..5` survive. Inside that room the next pivot drawn is `6`, its partition seats it at index `4`, shelf `1, 2, 3, 4, 6, 8`. Seat `4` overshoots the wanted `3`, so the right room is discarded and only indices `2..3` survive, values `3, 4`. One last partition there seats the pivot `4` at index `3`, the wanted seat exactly, and the walk returns `4` without ever sorting the discarded sides into order. Three partitions, two rooms thrown away, one jar found. That discarding thrift is the entire method: each partition puts one pivot in its true seat and throws away everything on the wrong side of that seat in a single linear walk.

The expected linear time is a statement about the random pivot line in the code, and it deserves its plain reason. A random pivot lands somewhere in the middle on average, so each partition throws away a good fraction of the shelf, and the surviving room shrinks by a healthy factor every round: `n`, then about half, then a quarter, summing to about `2n` total work expected. Bad luck exists and has a name: pivots that keep landing at the edge of the room discard one jar per partition, the surviving room shrinks by one, and the total degrades to O(n²), the same trap as quick sort's sorted-shelf pivot in [[sorting/efficient-sorts]]. Choosing the pivot at random turns that trap from a property of the input, which an unlucky or adversarial shelf can force every time, into a property of the dice, which no shelf arrangement can force. Deterministically guaranteed linear selection exists, median-of-medians and its friends, but it is a research-grade machine for a job the dice do well enough in practice. For interview purposes, random pivot plus the discard sentence is the complete answer.

Two habits keep this room honest. First, convert the rank once, at the door, and never again inside the walk. K-th largest becomes `(n - k + 1)`-th smallest with `k` counted from `1`, or seat index `n - k` counting from `0`, your choice, written down before the first partition, because mixing the two conventions mid-walk ranks the wrong jar with total confidence. Second, the shelf gets rearranged by partitioning, jars swapped all over the room. That is fine when Maya only needs the one jar and the delivery order is hers to spend, and a real problem when the original order mattered to somebody else, which is the same in-place bargain quick sort made in [[sorting/efficient-sorts]].

## Closing Time

Maya sets the third tallest jar on the display shelf, closes the storeroom door, and surveys a chapter shelved in four rooms. The simple sorts taught patience and promises: bubble floats the biggest home, selection crowns the smallest, insertion slides jars into a sorted hand, all honest O(n²) workers, insertion secretly excellent on nearly sorted shelves. The efficient sorts taught scale: merge split and zipped with guaranteed time and a space bill, quick partitioned around a pivot with in-place speed and a worst case hiding behind bad pivots, heap kept a champion on top and swapped it to the back wall. The no-comparing room taught refusal: tally the heights, bucket the spread, radix the digits right to left with stability doing the tie-breaking, each beating comparison limits by leaning on structure the input promises. And quickselect taught restraint: find the one rank the shelf owes you, partition once, discard the room that cannot contain it, and leave without sorting the rest.

So tomorrow, when a problem arrives as a messy room, do not ask how to sort it yet. Ask what the room can afford and what it actually needs. Nearly sorted already? Insertion. Guaranteed time with memory to spare? Merge. In-place and fast on average? Quick. A heap is already lying around? Heap. Small whole numbers? Count them. Sprinkled sizes? Bucket them. Fixed digits? Radix them, stable, right to left. Only the k-th largest jar required? Partition and walk away. The messy room was never about the jars. It was about naming the trade before touching a shelf.

Maya clicks off the storeroom light. On the door, in fresh chalk under the old sign, she has written the chapter's one line: "Sort the room, or sort out what you actually need." Underneath, smaller: "Binary search tomorrow. The jars finally get looked up instead of moved."

Post-credit scene: the display jar lands third-tallest exactly as ordered, the inspector signs the audit without looking up once, and Maya chalk-writes the storeroom door: "Sort the room, or sort out what you actually need." Underneath, smaller, in the handwriting you have learned to dread and adore: "Tomorrow the shelf opens a guessing game. Codes, agent. Halving codes."
