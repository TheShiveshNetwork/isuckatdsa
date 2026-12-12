---
title: "Kth Largest / Smallest"
description: "Finding a specific rank without fully sorting."
createdAt: 2026-09-07
updatedAt: 2026-09-07
tags: ["heap"]
isPinned: false
growthStage: "growing"
chapter: "14.3"
---

### Overview

Cold open, one ticket only. The bouncer from [[heap/top-k-elements]] has clocked off at dawn, and Maya is holding a single order chit with a rank written on it in red: the third biggest urgency of the night, wanted by name, nobody else invited. "We popped the top k last night and read the board," she says, turning the chit over. "Tonight I need the k-th name only. Same door, agent. Smaller ceremony." Nisha, already laying out the heap, adds the handler's footnote: "And if somebody claims sorting the whole night is just as easy, remind them the night had ten thousand tickets and our shift had a clock."

K-th largest is top-k with the answer read off the bouncer itself. Keep a min-heap of size `k` exactly as [[heap/top-k-elements]] taught: admit the first `k`, then replace the root whenever a bigger newcomer arrives. When the stream ends, the heap holds the k largest values, and its root, the smallest among them, is precisely the k-th largest overall. One peek, no final sort, no ceremony. The mirror problem, k-th smallest, keeps a max-heap of size `k` instead, strongest admitted at the root, and reads the answer off that root when the stream ends. Both run in O(n log k) time and O(k) space, and both beat the O(n log n) of sorting everything whenever k is small, which is most of the time anyone actually asks for a specific rank.

```js
// k-th largest: size-k min-heap, the root at the end is the answer
function kthLargest(nums, k) {
  board = empty min-heap // same bouncer as top-k, smaller guest list
  for x in nums:
    if board.size < k:
      board.push(x)
    else if x > board.peek():
      board.pop() // weakest admitted ticket loses its seat
      board.push(x)
  return board.peek() // smallest of the k largest, which is the k-th largest
}

// k-th smallest is the mirror: size-k max-heap, strongest admitted at the root
// pushing negated keys into a min-heap library builds the max-heap
```

Run it on tonight's numbers `5, 1, 9, 3, 7` asking for the third largest. The bouncer admits `5, 1, 9` as k grows to `3`, root `1`. The `3` beats `1`, replaces it, board `5, 9, 3`, root `3`. The `7` beats `3`, replaces it, board `5, 9, 7`, root `5`. Stream ends, peek reads `5`, and indeed the sorted night reads `9, 7, 5, 3, 1`, third largest `5`. The board never held `1` and `3` at the end, never sorted the five numbers, and never knew that `9` was first or `1` was last. One rank was requested, one rank was answered, and the rest of the night stayed somebody else's problem.

This room has a famous rival method from [[sorting/quickselect]], and Maya makes you name the trade before choosing, because interviewers ask exactly this. Quickselect partitions around pivots and discards a whole side per step, expected O(n) time regardless of k, worst case O(n²) on adversarial pivots, constant extra space, and it rearranges the input doing it. The heap method is O(n log k), guaranteed, never worse, streams happily one item at a time without storing the night, and pays O(k) memory for the board. Small k, streaming data, guarantee wanted: heap. Huge k, array in hand, average speed wanted: quickselect. Same answer, different insurance policies, and naming the policy is the impressive part.

Nisha pins the red chit to the board above tonight's winner. "Rank named, room unsorted," she says, with the satisfaction of a woman whose system just refused a much bigger job. Maya is already splitting the board in two with a ruler. "Next," she says, "we stop asking for one rank and ask for the middle of everything, forever, as the night keeps arriving. Two heaps, agent. One border."
